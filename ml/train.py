"""Pre-trains the muon network of the home page and exports it for TensorFlow.js.

    node ml/make-data.ts 20000 1 /tmp/train && node ml/make-data.ts 3000 2 /tmp/val
    python3 ml/train.py /tmp public/models/muonnet.bin 300        # seconds of training

The architecture must stay identical to src/scripts/muonnet/model.ts.
"""
import math, sys, time
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F

folder, out, budget = sys.argv[1], sys.argv[2], float(sys.argv[3])
torch.manual_seed(0)
torch.set_num_threads(4)
ROWS, COLS = 26, 48


def load(name):
    x = np.fromfile(f"{folder}/{name}.x.bin", np.float16).reshape(-1, ROWS, COLS, 2)
    y = np.fromfile(f"{folder}/{name}.y.bin", np.float32).reshape(-1, 6)
    return torch.from_numpy(x).permute(0, 3, 1, 2), torch.from_numpy(y)


def pad(x, p):
    """Around the tank the image continues (circular); above and below it ends (zeros)."""
    return F.pad(F.pad(x, (p, p, 0, 0), mode="circular"), (0, 0, p, p))


class MuonNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.c1 = nn.Conv2d(2, 16, 5, stride=2)
        self.c2 = nn.Conv2d(16, 32, 3, stride=2)
        self.c3 = nn.Conv2d(32, 32, 3)
        self.c4 = nn.Conv2d(32, 48, (7, 1))
        self.c5 = nn.Conv2d(48, 6, 1)
        phi = torch.arange(12) * 2 * math.pi / 12
        self.register_buffer("cos", phi.cos())
        self.register_buffer("sin", phi.sin())

    def forward(self, x):
        x = F.relu(self.c1(pad(x, 2)))
        x = F.relu(self.c2(pad(x, 1)))
        x = F.relu(self.c3(pad(x, 1)))
        x = self.c5(F.relu(self.c4(x)))[:, :, 0]  # batch, 6, columns
        vec = lambda a, b, g: torch.stack([(a * self.cos - b * self.sin).mean(1), (a * self.sin + b * self.cos).mean(1), g.mean(1)], 1)
        return F.normalize(vec(x[:, 0], x[:, 1], x[:, 2]), dim=1), vec(x[:, 3], x[:, 4], x[:, 5])


def loss_fn(net, x, y):
    d, near = net(x)
    return (d - y[:, :3]).square().sum(1).add(1e-8).sqrt().mean() + 0.3 * (near - y[:, 3:]).square().sum(1).add(1e-8).sqrt().mean()


def evaluate(net, x, y):
    with torch.no_grad():
        d, near = net(x.float())
    ang = torch.rad2deg(torch.acos((d * y[:, :3]).sum(1).clamp(-1, 1)))
    pos = (near - y[:, 3:]).norm(dim=1) * 34
    return ang.median().item(), ang.quantile(0.9).item(), pos.median().item()


xt, yt = load("train")
xv, yv = load("val")
net = MuonNet()
print("parameters:", sum(p.numel() for p in net.parameters()))
opt = torch.optim.Adam(net.parameters(), 3e-3)
start, step = time.time(), 0
while (used := (time.time() - start) / budget) < 1:
    order = torch.randperm(len(xt))
    for i in range(0, len(xt) - 127, 128):
        used = (time.time() - start) / budget
        if used >= 1:
            break
        opt.param_groups[0]["lr"] = 3e-3 * 0.5 * (1 + math.cos(math.pi * used)) + 1e-5
        idx = order[i : i + 128]
        x, y = xt[idx].float(), yt[idx].clone()
        if step % 2:  # mirror the event: also a valid muon
            x = x.flip(3)
            y[:, [1, 4]] *= -1
        opt.zero_grad()
        loss = loss_fn(net, x, y)
        loss.backward()
        opt.step()
        step += 1
    print(f"{time.time()-start:5.0f} s  step {step}  loss {loss.item():.4f}  val: median {evaluate(net, xv, yv)[0]:.2f}°", flush=True)
print("validation: median angle %.2f°, 90%% below %.2f°, median position error %.2f m" % evaluate(net, xv, yv))
# TensorFlow.js wants kernels as [height, width, in, out]
parts = [t for c in (net.c1, net.c2, net.c3, net.c4, net.c5) for t in (c.weight.detach().permute(2, 3, 1, 0), c.bias.detach())]
np.concatenate([p.numpy().ravel() for p in parts]).astype(np.float32).tofile(out)

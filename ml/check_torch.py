"""python3 ml/check_torch.py <folder>: the same loss and gradients in PyTorch (run ml/check.ts gradients first)."""
import re, sys
from pathlib import Path
import numpy as np, torch
src = (Path(__file__).parent / "train.py").read_text()
part = src[src.index("ROWS, COLS"):src.index("def load")] + src[src.index("def pad"):src.index("def evaluate")]
import math, torch.nn as nn, torch.nn.functional as F
exec(part)
f = Path(sys.argv[1]); w = np.fromfile(Path(__file__).parent.parent / "public/models/muonnet.bin", np.float32)
net, at, layers = MuonNet(), 0, []
for c in (net.c1, net.c2, net.c3, net.c4, net.c5):
    o, i, h, k = c.weight.shape; n = o * i * h * k
    c.weight.data = torch.from_numpy(w[at:at + n].reshape(h, k, i, o).copy()).permute(3, 2, 0, 1); at += n
    c.bias.data = torch.from_numpy(w[at:at + o].copy()); at += o; layers.append(c)
x = torch.from_numpy(np.fromfile(f / "g.x.bin", np.float32).reshape(-1, 26, 48, 2)).permute(0, 3, 1, 2)
y = torch.from_numpy(np.fromfile(f / "g.y.bin", np.float32).reshape(-1, 6))
loss = loss_fn(net, x, y); loss.backward()
g = np.concatenate([t.numpy().ravel() for c in layers for t in (c.weight.grad.permute(2, 3, 1, 0), c.bias.grad)])
js = np.fromfile(f / "g.grad.bin", np.float32)
print("torch loss", loss.item(), "| largest gradient", abs(g).max(), "| largest difference", abs(g - js).max())
# rotation: turning the event by 4 columns (30 degrees) must turn the answer by 30 degrees
a, b = net(x)[0], net(x.roll(4, 3))[0]; c, s = math.cos(math.pi / 6), math.sin(math.pi / 6)
r = torch.stack([a[:, 0] * c - a[:, 1] * s, a[:, 0] * s + a[:, 1] * c, a[:, 2]], 1)
print("rotation test, largest difference", (r - b).abs().max().item())

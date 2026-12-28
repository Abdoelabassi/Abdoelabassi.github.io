// TensorFlow.js in plain Node: core, the processor backend, and the gradients.
// tfjs-core leaves the gradients out of its main file, and their files omit the '.js' that Node wants.
import { registerHooks } from 'node:module';
console.warn = () => {}; // silences the advice to install the native package
registerHooks({ resolve: (name, ctx, next) => { try { return next(name, ctx); } catch (e) { if (name.startsWith('.')) return next(`${name}.js`, ctx); throw e; } } });
const tf = await import('@tensorflow/tfjs-core');
await import('@tensorflow/tfjs-core/dist/register_all_gradients.js');
await import('@tensorflow/tfjs-backend-cpu');
export { tf };

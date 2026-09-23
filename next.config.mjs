import { fileURLToPath } from 'node:url';
const nextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true }, devIndicators: false, outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)) };
export default nextConfig;

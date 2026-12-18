import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  reactCompiler: true,
  sassOptions: {
    loadPaths: [path.join(process.cwd(), 'src')],
  },
};

export default nextConfig;

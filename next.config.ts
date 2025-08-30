import { NextConfig } from 'next';

const nextConfig: NextConfig = { 
  output: 'standalone',  
  serverExternalPackages: ['sharp', 'onnxruntime-node'],
};

export default nextConfig; 
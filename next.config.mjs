import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

// Keep production builds from overwriting a running development server's assets.
export default function config(phase) {
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? '.next-dev' : '.next',
  };
}

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
let projectId = process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID;

if (!projectId) {
  for (const file of fs.readdirSync(root).filter((name) => /^\.env(?:\.|$)/.test(name))) {
    const contents = fs.readFileSync(path.join(root, file), 'utf8');
    const match = contents.match(/^\s*EXPO_PUBLIC_FIREBASE_PROJECT_ID\s*=\s*([^\s#]+)\s*$/m);
    if (match) {
      projectId = match[1].replace(/^['"]|['"]$/g, '');
      break;
    }
  }
}

if (!projectId) {
  throw new Error('Set EXPO_PUBLIC_FIREBASE_PROJECT_ID in .env before deploying Hosting.');
}

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const deploy = spawnSync(npx, ['firebase-tools', 'deploy', '--only', 'hosting', '--project', projectId], {
  cwd: root,
  stdio: 'inherit',
});

if (deploy.error) throw deploy.error;
if (deploy.status !== 0) process.exit(deploy.status || 1);

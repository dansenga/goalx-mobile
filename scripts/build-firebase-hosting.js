const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const secretPattern = /^EXPO_PUBLIC_[A-Z0-9_]*(?:SECRET|TOKEN|PRIVATE_KEY)[A-Z0-9_]*$/i;
const publicSecrets = new Set(
  Object.keys(process.env).filter((name) => secretPattern.test(name))
);

const envFiles = fs.readdirSync(root).filter((file) => /^\.env(?:\.|$)/.test(file));
for (const file of envFiles) {
  const filePath = path.join(root, file);
  if (!fs.existsSync(filePath)) continue;

  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^\s*(?:export\s+)?(EXPO_PUBLIC_[A-Z0-9_]+)\s*=\s*(.+?)\s*$/i);
    if (match && secretPattern.test(match[1]) && match[2] && !match[2].startsWith('#')) {
      publicSecrets.add(match[1]);
    }
  }
}

if (publicSecrets.size) {
  throw new Error(
    `Refusing to create a public web bundle with secret variables: ${[...publicSecrets].join(', ')}. Remove them from EXPO_PUBLIC_*; keep provider secrets in Firebase Secret Manager.`
  );
}

const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const build = spawnSync(npx, ['expo', 'export', '--platform', 'web'], {
  cwd: root,
  stdio: 'inherit',
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status || 1);

const output = path.join(root, 'dist');
if (!fs.existsSync(path.join(output, 'index.html'))) {
  throw new Error('Expo web export did not create dist/index.html.');
}

fs.cpSync(path.join(root, 'docs', 'oauth'), path.join(output, 'oauth'), { recursive: true });
console.log('Firebase Hosting bundle prepared with OAuth callback pages.');

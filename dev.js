// Simple dev runner to start server and client concurrently without extra deps
const { spawn } = require('child_process');

function run(command, args, cwd, name) {
  const child = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'], shell: true });
  child.stdout.on('data', (d) => process.stdout.write(`[${name}] ${d}`));
  child.stderr.on('data', (d) => process.stderr.write(`[${name}] ${d}`));
  child.on('close', (code) => {
    process.stdout.write(`[${name}] exited with code ${code}\n`);
  });
  return child;
}

const server = run('npm', ['run', 'dev', '--workspace', 'server'], __dirname, 'server');
const client = run('npm', ['run', 'dev', '--workspace', 'client'], __dirname, 'client');

function shutdown() {
  server && server.kill();
  client && client.kill();
  process.exit(0);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);


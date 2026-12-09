// Checks which commands the template's cost hook stops for a yes. Run with `npm test`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

const hook = new URL('../template/.claude/hooks/cost-guard.sh', import.meta.url).pathname;
const asks = (command) => execFileSync('bash', [hook], { input: JSON.stringify({ tool_input: { command } }) }).toString().includes('"ask"');

const ask = [
  'fly deploy', 'flyctl deploy --remote-only', 'npx fly deploy', '~/.fly/bin/flyctl deploy', 'cd app && fly deploy',
  'fly secrets set KEY=1', 'fly apps destroy demo', 'supabase db push', 'vercel', 'vercel --prod', 'netlify deploy',
  'npm publish', 'npm run deploy', 'npm run deploy:prod', 'terraform apply -auto-approve', 'terraform destroy',
  'gh repo create demo --public', 'gh repo edit --visibility public', 'gh release create v1',
];
const allow = [
  'fly status', 'fly logs', 'npm test', 'npm run dev', 'git commit -m "deploy notes"', "echo 'fly deploy'",
  'git push origin main', 'gh pr list', 'supabase start', 'grep -r vercel.json .',
];

for (const c of ask) test(`asks before: ${c}`, () => assert.equal(asks(c), true));
for (const c of allow) test(`allows: ${c}`, () => assert.equal(asks(c), false));

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const ANSI_ESCAPE = /\u001b\[[0-9;]*m/g;
const WARNING_PATTERNS = [
  /\[warn(ing)?\]/i,
  /^\s*(\d{2}:\d{2}:\d{2}\s+)?warn(ing)?\b/i,
  /^\s*\(!\)/,
  /\b\w*Warning:/,
  /\[vite\]\s+warning/i,
];

export function findWarnings(log) {
  return log
    .split(/\r?\n/)
    .map((line) => line.replace(ANSI_ESCAPE, ''))
    .filter((line) => WARNING_PATTERNS.some((pattern) => pattern.test(line)));
}

function main(logPath) {
  const warnings = findWarnings(readFileSync(logPath, 'utf8'));
  if (warnings.length === 0) {
    console.log('Build finished without warnings.');
    return;
  }
  console.error(`Build printed ${warnings.length} warning(s):`);
  for (const warning of warnings) {
    console.error(`  ${warning.trim()}`);
  }
  process.exitCode = 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv[2]);
}

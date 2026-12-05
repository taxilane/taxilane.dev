import { execFile } from 'node:child_process';
import { rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);

export const DEFAULT_REPOSITORY = 'CiroFeliu/Taxilane';
export const DEFAULT_REF = 'main';
const SPARSE_PATHS = ['/docs/', '/mkdocs.yml', '/.github/release-notes/'];

export class ImportError extends Error {}

export function sourceConfiguration(environment) {
  return {
    repository: nonEmpty(environment.DOCS_REPOSITORY) ?? DEFAULT_REPOSITORY,
    ref: nonEmpty(environment.DOCS_REF) ?? DEFAULT_REF,
    localPath: nonEmpty(environment.DOCS_LOCAL_PATH),
  };
}

function nonEmpty(value) {
  return value === undefined || value.trim() === '' ? undefined : value.trim();
}

export async function fetchSource({ repository, ref, localPath }, cloneDirectory) {
  const root = localPath === undefined ? await cloneSource(repository, ref, cloneDirectory) : path.resolve(localPath);
  await requireDocsFolder(root);
  const commit = await git(['rev-parse', 'HEAD'], root);
  return { root, commit: commit.trim() };
}

async function cloneSource(repository, ref, cloneDirectory) {
  await rm(cloneDirectory, { recursive: true, force: true });
  const url = `https://github.com/${repository}.git`;
  await git(['clone', '--quiet', '--depth', '1', '--filter=blob:none', '--sparse', '--branch', ref, url, cloneDirectory]);
  await git(['sparse-checkout', 'set', '--no-cone', ...SPARSE_PATHS], cloneDirectory);
  return cloneDirectory;
}

async function requireDocsFolder(root) {
  const docs = await stat(path.join(root, 'docs')).catch(() => undefined);
  if (!docs?.isDirectory()) {
    throw new ImportError('no docs/ folder');
  }
}

async function git(args, cwd) {
  try {
    const { stdout } = await run('git', args, {
      cwd,
      env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
      maxBuffer: 16 * 1024 * 1024,
    });
    return stdout;
  } catch (error) {
    throw new ImportError(lastLine(error.stderr) ?? error.message);
  }
}

function lastLine(text) {
  const lines = (text ?? '').trim().split('\n').filter(Boolean);
  return lines.at(-1);
}

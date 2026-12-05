import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOCS_SOURCE_PATH = join('src', 'generated', 'docs-source.json');
const BUILD_INFO_PATH = join('public', 'build-info.json');

export function readDocsSource(rootDir) {
  const path = join(rootDir, DOCS_SOURCE_PATH);
  if (!existsSync(path)) {
    return undefined;
  }
  const { repository, ref, commit } = JSON.parse(readFileSync(path, 'utf8'));
  return { repository, ref, commit };
}

export function resolveSiteCommit(rootDir, env = process.env) {
  if (env.GITHUB_SHA) {
    return env.GITHUB_SHA;
  }
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: rootDir, encoding: 'utf8', stdio: 'pipe' }).trim();
  } catch {
    return 'unknown';
  }
}

export function composeBuildInfo(siteCommit, docsSource) {
  const site = { commit: siteCommit };
  return docsSource ? { site, docs: docsSource } : { site };
}

export function writeBuildInfo(rootDir, env = process.env) {
  const buildInfo = composeBuildInfo(resolveSiteCommit(rootDir, env), readDocsSource(rootDir));
  const path = join(rootDir, BUILD_INFO_PATH);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(buildInfo, null, 2)}\n`);
  return buildInfo;
}

export function buildInfoIntegration() {
  return {
    name: 'build-info',
    hooks: {
      'astro:config:setup': ({ config, logger }) => {
        const buildInfo = writeBuildInfo(fileURLToPath(config.root));
        logger.info(`site ${buildInfo.site.commit}`);
      },
    },
  };
}

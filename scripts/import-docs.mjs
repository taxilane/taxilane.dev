import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHANGELOG_SOURCES, collectReleases, renderChangelog } from './docs-import/changelog.mjs';
import { extractTitle, transformPage } from './docs-import/markdown.mjs';
import { describePage, isMarkdown } from './docs-import/pages.mjs';
import { buildSidebar, parseMkdocsConfig } from './docs-import/sidebar.mjs';
import { fetchSource, ImportError, sourceConfiguration } from './docs-import/source.mjs';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cloneDirectory = path.join(projectRoot, '.docs-source');
const contentDirectory = path.join(projectRoot, 'src/content/docs');
const assetsDirectory = path.join(projectRoot, 'src/assets/docs');
const generatedDirectory = path.join(projectRoot, 'src/generated');
const generatedFolders = [
  path.join(contentDirectory, 'docs'),
  path.join(contentDirectory, 'es/docs'),
  assetsDirectory,
  generatedDirectory,
];

async function importDocs(configuration) {
  const { root, commit } = await fetchSource(configuration, cloneDirectory);
  const docsDirectory = path.join(root, 'docs');
  const sourceFiles = await listFiles(docsDirectory);
  const sources = await readSources(docsDirectory, sourceFiles.filter(isMarkdown));
  const changelogs = await renderChangelogs(root, configuration.repository);
  Object.assign(sources, changelogs);

  await Promise.all(generatedFolders.map((folder) => rm(folder, { recursive: true, force: true })));
  await copyAssets(docsDirectory, sourceFiles);
  const pages = await writePages(sources, configuration, new Set(Object.keys(changelogs)));
  await writeJson('sidebar.json', await sidebarFor(root, pages));
  await writeJson('docs-source.json', { repository: configuration.repository, ref: configuration.ref, commit });
  return pages.length;
}

async function listFiles(directory) {
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(directory, path.join(entry.parentPath, entry.name)).split(path.sep).join('/'))
    .sort();
}

async function readSources(directory, files) {
  const contents = await Promise.all(files.map((file) => readFile(path.join(directory, file), 'utf8')));
  return Object.fromEntries(files.map((file, index) => [file, contents[index]]));
}

async function renderChangelogs(root, repository) {
  const notesDirectory = path.join(root, '.github/release-notes');
  const noteFiles = await readdir(notesDirectory, { withFileTypes: true }).catch(() => []);
  const names = noteFiles.filter((entry) => entry.isFile()).map((entry) => entry.name);
  const releases = collectReleases(await readSources(notesDirectory, names));
  const repositoryUrl = `https://github.com/${repository}`;
  return Object.fromEntries(
    Object.entries(CHANGELOG_SOURCES).map(([locale, file]) => [file, renderChangelog(releases, locale, repositoryUrl)]),
  );
}

async function copyAssets(docsDirectory, files) {
  await Promise.all(
    files
      .filter((file) => !isMarkdown(file))
      .map(async (file) => {
        const target = path.join(assetsDirectory, file);
        await mkdir(path.dirname(target), { recursive: true });
        await cp(path.join(docsDirectory, file), target);
      }),
  );
}

async function writePages(sources, { repository, ref }, generated) {
  const pages = Object.entries(sources).map(([sourcePath, markdown]) => ({
    ...describePage(sourcePath),
    markdown,
    repository,
    ref,
    generated: generated.has(sourcePath),
  }));
  await Promise.all(
    pages.map(async (page) => {
      const target = path.join(contentDirectory, page.outputPath);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, transformPage(page.markdown, page));
    }),
  );
  return pages;
}

async function sidebarFor(root, pages) {
  const config = parseMkdocsConfig(await readFile(path.join(root, 'mkdocs.yml'), 'utf8').catch(() => ''));
  const titles = {};
  for (const page of pages) {
    titles[page.englishPath] = { ...titles[page.englishPath], [page.locale]: extractTitle(page.markdown).title };
  }
  const availablePages = new Set(pages.filter((page) => page.locale === 'en').map((page) => page.englishPath));
  return buildSidebar(config, { availablePages, titles });
}

async function writeJson(name, value) {
  await mkdir(generatedDirectory, { recursive: true });
  await writeFile(path.join(generatedDirectory, name), `${JSON.stringify(value, null, 2)}\n`);
}

function describeSource({ repository, ref, localPath }) {
  return localPath === undefined ? `${repository}@${ref}` : `${localPath} (${repository}@${ref})`;
}

const configuration = sourceConfiguration(process.env);
try {
  const count = await importDocs(configuration);
  console.log(`Imported ${count} docs pages from ${describeSource(configuration)}`);
} catch (error) {
  const reason = error instanceof ImportError ? error.message : error.stack;
  console.error(`Could not import docs from ${describeSource(configuration)}: ${reason}`);
  process.exitCode = 1;
}

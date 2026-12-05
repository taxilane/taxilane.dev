const HEADINGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'];
const EXPLICIT_ID = /\s*\{#([\w-]+)\}\s*$/;
const NUMBERED_ID = /^(.*)_(\d+)$/;
const EXPLICIT_HEADING_IDS = /^#{1,6}\s.*\{#([\w-]+)\}\s*$/gm;

export function mkdocsSlugify(text) {
  return text
    .normalize('NFKD')
    .replace(/[^\x00-\x7F]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, '-');
}

export function uniqueId(id, usedIds) {
  let candidate = id;
  while (candidate === '' || usedIds.has(candidate)) {
    const numbered = NUMBERED_ID.exec(candidate);
    candidate = numbered === null ? `${candidate}_1` : `${numbered[1]}_${Number(numbered[2]) + 1}`;
  }
  usedIds.add(candidate);
  return candidate;
}

export function reservedIds(source, title) {
  const ids = new Set([...(source ?? '').matchAll(EXPLICIT_HEADING_IDS)].map((match) => match[1]));
  if (typeof title === 'string' && title !== '') {
    ids.add(mkdocsSlugify(title));
  }
  return ids;
}

export function mkdocsHeadingIds() {
  let usedIds;
  return {
    name: 'mkdocs-heading-ids',
    element: {
      filter: HEADINGS,
      visit(node, ctx) {
        usedIds ??= reservedIds(ctx.source, ctx.data?.astro?.frontmatter?.title);
        const explicitId = takeExplicitId(node, ctx);
        if (explicitId !== undefined) {
          usedIds.add(explicitId);
          ctx.setProperty(node, 'id', explicitId);
          return;
        }
        if (typeof node.properties?.id === 'string') {
          usedIds.add(node.properties.id);
          return;
        }
        ctx.setProperty(node, 'id', uniqueId(mkdocsSlugify(ctx.textContent(node)), usedIds));
      },
    },
  };
}

function takeExplicitId(node, ctx) {
  const last = node.children?.at(-1);
  const match = last?.type === 'text' ? EXPLICIT_ID.exec(last.value) : null;
  if (match === null) {
    return undefined;
  }
  ctx.replaceNode(last, { type: 'text', value: last.value.slice(0, match.index) });
  return match[1];
}

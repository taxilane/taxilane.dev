export function mermaidBlocks() {
  return {
    name: 'mermaid-blocks',
    code(node, ctx) {
      if (node.lang !== 'mermaid') {
        return;
      }
      ctx.replaceNode(node, { type: 'html', value: `<pre class="mermaid">${escapeHtml(node.value)}</pre>` });
    },
  };
}

export function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

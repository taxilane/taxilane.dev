import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { markdownToHtml } from 'satteri';
import { mermaidBlocks } from './mermaid.mjs';

async function render(markdown) {
  const { html } = await markdownToHtml(markdown, { mdastPlugins: [mermaidBlocks()] });
  return html;
}

describe('mermaidBlocks', () => {
  it('turns mermaid code blocks into diagram containers', async () => {
    const html = await render('```mermaid\ngitGraph\n  commit id: "a<b"\n```\n');

    assert.equal(html.trim(), '<pre class="mermaid">gitGraph\n  commit id: "a&lt;b"</pre>');
  });

  it('leaves other code blocks alone', async () => {
    assert.match(await render('```bash\nshogun new\n```\n'), /<code class="language-bash">/);
  });
});

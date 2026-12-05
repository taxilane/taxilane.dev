const FENCE = /^\s*(`{3,}|~{3,})(.*)$/;

export function fenceTracker() {
  let openFence = null;
  return (line) => {
    const match = FENCE.exec(line);
    if (match === null) {
      return openFence !== null;
    }
    const marker = match[1];
    if (openFence === null) {
      openFence = marker;
    } else if (marker[0] === openFence[0] && marker.length >= openFence.length && match[2].trim() === '') {
      openFence = null;
    }
    return true;
  };
}

export function mapLinesOutsideFences(markdown, transform) {
  const insideFence = fenceTracker();
  return markdown
    .split('\n')
    .map((line) => (insideFence(line) ? line : transform(line)))
    .join('\n');
}

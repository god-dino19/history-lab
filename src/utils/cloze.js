export function parseClozeSegments(text = '', prefix = 'seg') {
  const regex = /\{\{(.+?)\}\}/g;
  const segments = [];
  let lastIndex = 0;
  let tokenIdx = 0;
  let match = regex.exec(text);

  while (match !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    const keyword = match[1].trim();
    segments.push({
      type: 'cloze',
      value: keyword,
      id: `${prefix}-${tokenIdx}`,
    });
    tokenIdx += 1;
    lastIndex = regex.lastIndex;
    match = regex.exec(text);
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments;
}

export function extractClozeIdsFromList(items = []) {
  const ids = [];
  items.forEach((item, idx) => {
    const segs = parseClozeSegments(item, `item-${idx}`);
    for (const seg of segs) {
      if (seg.type === 'cloze') ids.push(seg.id);
    }
  });
  return ids;
}

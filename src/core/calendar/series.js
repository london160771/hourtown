const EMOJI = /\p{Extended_Pictographic}|\p{Emoji_Modifier}|‍|️|⃣/gu;
const DIGITS = /\p{Nd}/gu;
const SPACES = /\s+/g;

export function normalizeTitle(title) {
  return String(title || "")
    .toLowerCase()
    .replace(EMOJI, "")
    .replace(DIGITS, "")
    .replace(SPACES, " ")
    .trim();
}

function createUnion() {
  const parent = new Map();
  const find = (key) => {
    if (!parent.has(key)) parent.set(key, key);
    let root = key;
    while (parent.get(root) !== root) root = parent.get(root);
    parent.set(key, root);
    return root;
  };
  const join = (a, b) => {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) parent.set(rootB < rootA ? rootA : rootB, rootB < rootA ? rootB : rootA);
  };
  return { find, join };
}

function keysOf(occurrence) {
  const keys = [];
  const title = normalizeTitle(occurrence.title);
  if (occurrence.recurring) keys.push(`u:${occurrence.uid}`);
  if (title) keys.push(`t:${title}`);
  if (keys.length === 0) keys.push(`u:${occurrence.uid}`);
  return keys;
}

function mostCommonTitle(occurrences) {
  const counts = new Map();
  occurrences.forEach((o) => counts.set(o.title, (counts.get(o.title) || 0) + 1));
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
}

export function groupSeries(occurrences) {
  const union = createUnion();
  occurrences.forEach((o) => {
    const [first, ...rest] = keysOf(o);
    union.find(first);
    rest.forEach((key) => union.join(first, key));
  });
  const groups = new Map();
  occurrences.forEach((o) => {
    const root = union.find(keysOf(o)[0]);
    if (!groups.has(root)) groups.set(root, []);
    groups.get(root).push(o);
  });
  return [...groups.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([key, items]) => ({ key, title: mostCommonTitle(items), occurrences: items }));
}

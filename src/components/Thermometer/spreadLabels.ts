interface LabelBlock {
  sum: number;
  count: number;
}

const OVERLAP_LINE_RATIO = 0.88;
const READABLE_LINE_RATIO = 1.1;

function meanOf(block: LabelBlock): number {
  return block.sum / block.count;
}

function closestNonDecreasing(values: readonly number[]): number[] {
  const blocks: LabelBlock[] = [];
  for (const value of values) {
    let block: LabelBlock = { sum: value, count: 1 };
    let previous = blocks.at(-1);
    while (previous !== undefined && meanOf(previous) > meanOf(block)) {
      block = { sum: previous.sum + block.sum, count: previous.count + block.count };
      blocks.pop();
      previous = blocks.at(-1);
    }
    blocks.push(block);
  }
  return blocks.flatMap((block) => Array.from({ length: block.count }, () => meanOf(block)));
}

function hasOverlap(tops: readonly number[], linePercent: number): boolean {
  return tops
    .slice(1)
    .some((top, index) => top - (tops[index] ?? 0) < linePercent * OVERLAP_LINE_RATIO);
}

export function spreadLabels(tops: readonly number[], linePercent: number): number[] {
  if (!hasOverlap(tops, linePercent)) return [...tops];

  const intervals = tops.length - 1;
  const room = Math.max(100 - linePercent, 0);
  const gap = Math.min(linePercent * READABLE_LINE_RATIO, room / intervals);
  const first = (100 - room) / 2;
  const last = first + room - intervals * gap;
  const anchors = closestNonDecreasing(tops.map((top, index) => top - index * gap));

  return anchors.map((anchor, index) => Math.min(Math.max(anchor, first), last) + index * gap);
}

const genotypes = new Set(['YY', 'Yy', 'yy']);

export function cross(first, second) {
  if (!genotypes.has(first) || !genotypes.has(second)) throw new RangeError('Unknown parent genotype');
  return [...first].flatMap(a => [...second].map(b => [a, b].sort().join('')));
}

export function tray(first, second, count, seed) {
  const options = cross(first, second);
  if (!Number.isInteger(count) || count < 1 || count > 64 || !Number.isInteger(seed)) throw new RangeError('Invalid tray');
  let sequence = seed >>> 0;
  const offspring = Array.from({length: count}, () => {
    sequence = (Math.imul(sequence, 1664525) + 1013904223) >>> 0;
    return options[sequence >>> 30];
  });
  const green = offspring.filter(type => type === 'yy').length;
  return {offspring, green, yellow: count - green, count, expected: options.filter(type => type === 'yy').length / 4};
}

export function paragraphReasoning(text) {
  const parents = /\btester\b/i.test(text) && /\b(?:mystery|yellow) (?:parent|plant|line)\b/i.test(text);
  const twoParents = /\b(?:both|each|the two) (?:pea )?parents?\b|\bfrom two (?:pea )?parents\b/i.test(text);
  return (parents || twoParents) &&
    /\b(?:recessive|lowercase y|y|yy)\b/i.test(text) &&
    /\b(?:pass\w*|suppl\w*|contribut\w*|receiv\w*|inherit\w*|giv\w*|gave|came|got)\b/i.test(text);
}

const ones = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve',
  'thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const tens = ['twenty','thirty'];
const spelled = new RegExp(`\\b(${tens.join('|')})(?:[- ](${ones.slice(1,10).join('|')}))?\\b|\\b(${ones.join('|')})\\b`,'gi');

export function paragraphEvidence(text, row, source) {
  const prose = text.toLowerCase().replace(spelled, (_, base, unit, single) =>
    single ? ones.indexOf(single) : (tens.indexOf(base)+2)*10 + (unit ? ones.indexOf(unit) : 0));
  const colors = ['yellow','green'];
  const counts = new Map(colors.map(color=>[color,new Set()]));
  const patterns = [
    /(?<![\w.,+-])(\d+)\s+(?:(?:of\s+(?:them|the\s+seeds)|(?:seeds|peas|offspring))\s+)?(?:(?:were|are|turned|came\s+out|looked)\s+)?(green|yellow)\b/g,
    /\b(green|yellow)(?:[- ](?:colored|coloured))?(?:\s+(?:seeds?|peas?|offspring|count))?\s*(?::|=|was|were|total(?:ed|led)?|numbered)\s*(\d+)\b/g,
  ];
  for (const match of prose.matchAll(patterns[0])) counts.get(match[2]).add(Number(match[1]));
  for (const match of prose.matchAll(patterns[1])) counts.get(match[1]).add(Number(match[2]));
  const mentioned = [...prose.matchAll(/\b(?:sentence|line)\s*#?\s*(\d+)\b(?!\.\d)/g)];
  return {
    data: colors.every(color => counts.get(color).size === 1 && counts.get(color).has(row[color])),
    source: Number.isInteger(source) && mentioned.every(match => Number(match[1]) === source),
    relevant: source === 4,
  };
}

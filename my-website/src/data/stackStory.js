// The story the AI stack figure tells as the reader scrolls: one beat per
// screen. Each beat says what the drawing looks like while it is on screen.
//
// stage: 'fold'   the stack folded into one slab
//        'layer'  one layer on its own, drawn large: the one in `layer`
//        'stack'  one stack, unfolded, with a line of text per layer
//        'split'  three stacks along the spectrum, low to high
//        'world'  a grid of small stacks, one per country
// layer: for 'layer', which one: 0 (minerals) to 8 (applications).
// points: short notes under the title, in place of a body.
// cut:   who switched that layer off. The layer runs as the text arrives,
//        then cuts out, and the drawing names who did it.
// rows:  what the line beside each layer says: 'cuts', 'what', 'who' or
//        'ask'. With 'cuts', the layers nobody cut step back.
// align: 'top' lines the beat's title up with the top of the drawing (the
//        top layer, or the top row of countries), not the middle of the
//        screen, so the panel under its text has room.
//
// Every change starts when its text arrives and plays on its own. The facts
// and sources behind the three cuts are in research/drafts/sovereignty-hook.md.

export const BEATS = [
  {
    id: 'switch',
    stage: 'fold',
    title: 'Every country now has an off switch.',
    body: 'Most don’t know where it is, or who holds it.',
  },
  {
    id: 'company',
    stage: 'layer',
    layer: 8,
    cut: 'A company',
    eyebrow: 'February 2021',
    title: 'Australia woke up and the news was gone.',
    points: [
      'Parliament moved to make Facebook pay for news.',
      'Facebook answered by blocking news for the whole country.',
      'Health and fire service pages went dark too, in a week of catastrophic fire danger.',
      'Within days, the government changed the law.',
    ],
  },
  {
    id: 'ally',
    stage: 'layer',
    layer: 4,
    cut: 'An ally',
    eyebrow: 'January 2025',
    title: 'Most of the EU was told how much AI computing it could build.',
    points: [
      'Washington sorted the world into three tiers for AI chips.',
      '17 of the EU’s 27 members landed in the second tier, under a cap.',
      'Among them were Poland, Portugal, Greece and the Baltic states, all NATO allies.',
      'Washington dropped the rule four months later. It can still write another.',
    ],
  },
  {
    id: 'rival',
    stage: 'layer',
    layer: 2,
    cut: 'A rival',
    eyebrow: 'October 2025',
    title: 'Europe’s carmakers warned their lines could stop within days.',
    points: [
      'The Dutch government took control of Nexperia, a Chinese-owned chipmaker.',
      'Beijing answered by banning exports of Nexperia’s chips from China.',
      'These were not AI chips. They were simple, cheap parts with no quick replacement.',
      'Bosch got ready to send workers home.',
    ],
  },
  {
    id: 'turn',
    stage: 'stack',
    rows: 'cuts',
    eyebrow: 'Three switches',
    title: 'A company. An ally. A rival. None of them asked.',
    body: 'Each time, a country found out it was renting something it thought it owned. The three switches sat at three different layers: applications, compute and chips.',
  },
  {
    id: 'stack',
    stage: 'stack',
    rows: 'what',
    eyebrow: 'The nine layers',
    title: 'AI runs on nine layers, and each has a switch.',
    body: 'Hospitals, banks and armies are moving onto all nine. Each layer rests on the one beneath it, from the minerals in the ground to the apps people use. Together they make the AI stack.',
  },
  {
    id: 'gatekeepers',
    stage: 'stack',
    rows: 'who',
    align: 'top',
    eyebrow: 'Who holds the switches',
    title: 'In five of the nine layers, one supplier has more than half.',
    body: 'Whoever supplies a layer holds its switch. Each line shows a layer’s biggest supplier. Point at a layer to see the rest.',
  },
  {
    id: 'spectrum',
    stage: 'split',
    eyebrow: 'Owned, shared or rented',
    title: 'No country owns all nine layers.',
    body: 'Each layer is owned at home, rented from abroad, or shared, which is some of both. The more layers a country owns, the higher its sovereignty. Most own their data and energy, and rent their minerals, chip tools and chips.',
  },
  {
    id: 'world',
    stage: 'world',
    eyebrow: 'Ten countries',
    title: 'Only the US and China own more than half.',
    align: 'top',
    body: 'Scores run from 0 to 100. An owned layer counts in full, a shared layer counts half. Point at a country to see its stack.',
  },
  {
    id: 'ask',
    stage: 'stack',
    rows: 'ask',
    eyebrow: 'What it comes down to',
    title: 'Sovereignty is about who you have to ask.',
    // The body is written for the country the reader picked.
  },
];

// What each layer is, bottom (minerals) to top (applications). Every line
// has the same shape, and none says "rented": that word is a layer's state.
export const WHAT = [
  'The raw materials chips are made from',
  'The machines and software that make chips',
  'The processors that do the maths',
  'The power that keeps it all running',
  'The data centres full of AI chips',
  'The computing sold by the hour',
  'The information models learn from',
  'The trained systems that do the thinking',
  'The assistants and tools people use',
];

// Where a layer sits for a country: owned at home, shared, or rented abroad.
// The copy uses these three words for a layer and nothing else: a country
// owns, shares or rents a layer, and whoever owns it holds its switch.
// Strings run bottom (minerals) to top (applications): o, s or r per layer.
const STATE = { o: 'owned', s: 'shared', r: 'rented' };
const profile = (code) => [...code].map((letter) => STATE[letter]);

// The three stacks of the spectrum beat.
export const SPECTRUM = [
  { label: 'Low', note: 'Owns 1, shares 2', states: profile('rrrsrrsro') },
  { label: 'Middle', note: 'Owns 2, shares 3', states: profile('rrrsrsoso') },
  { label: 'High', note: 'Owns 7, shares 1', states: profile('srooooooo') },
];

// Ten countries, scored as of December 2026. The evidence, sources and close
// calls behind every letter are in research/reports/AI sovereignty country
// scores.md. `ask` names, per layer, who the country depends on, or for a
// layer it owns, who owns it at home.
export const COUNTRIES = [
  {
    name: 'Kenya',
    states: profile('rrrsrrsrr'),
    ask: ['China', 'ASML', 'Nvidia', 'KenGen', 'Microsoft', 'AWS', 'Mozilla Foundation', 'Meta', 'OpenAI'],
  },
  {
    name: 'Taiwan',
    states: profile('rrsssrsrr'),
    ask: ['China', 'ASML', 'Nvidia', 'gas exporters', 'Nvidia', 'AWS', 'Google', 'Meta', 'OpenAI'],
  },
  {
    name: 'Germany',
    states: profile('rsrssrosr'),
    ask: ['China', 'ASML', 'Nvidia', 'EU neighbours', 'US cloud giants', 'AWS', 'German institutions', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'Brazil',
    states: profile('rrrosrosr'),
    ask: ['China', 'ASML', 'Nvidia', 'Brazilian grid', 'AWS', 'AWS', 'Brazilian state', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'France',
    states: profile('rrrosroor'),
    ask: ['China', 'Synopsys', 'Nvidia', 'EDF', 'US cloud giants', 'AWS', 'French institutions', 'Mistral AI', 'OpenAI'],
  },
  {
    name: 'India',
    states: profile('rrrosroor'),
    ask: ['China', 'ASML', 'Nvidia', 'Indian grid', 'Nvidia', 'AWS', 'MeitY', 'Sarvam AI', 'OpenAI'],
  },
  {
    name: 'South Korea',
    states: profile('rrssssoor'),
    ask: ['China', 'ASML', 'Nvidia', 'gas exporters', 'Nvidia', 'AWS', 'Naver', 'LG AI Research', 'OpenAI'],
  },
  {
    name: 'UAE',
    states: profile('rrrossoor'),
    ask: ['China', 'ASML', 'US government', 'ADNOC', 'US government', 'Microsoft', 'TII', 'TII', 'OpenAI'],
  },
  {
    name: 'United States',
    states: profile('rssoooooo'),
    ask: ['China', 'ASML', 'TSMC', 'US grid', 'US cloud giants', 'AWS', 'US platforms', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'China',
    states: profile('orsoooooo'),
    ask: ['Chinese state refiners', 'ASML', 'SK Hynix', 'State Grid', 'Alibaba', 'Alibaba Cloud', 'Chinese state', 'DeepSeek', 'ByteDance'],
  },
]
  .map((country) => ({ ...country, score: scoreOf(country.states) }))
  .sort((a, b) => a.score - b.score);

// 0 to 100: two points for each layer owned, one for each shared.
function scoreOf(states) {
  const points = states.reduce((sum, state) => sum + (state === 'owned' ? 2 : state === 'shared' ? 1 : 0), 0);
  return Math.round((points / (states.length * 2)) * 100);
}

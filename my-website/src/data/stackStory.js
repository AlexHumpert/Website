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
//        then cuts out, and the drawing names who decided.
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
    body: 'Most don’t know where it is, or who is holding it.',
  },
  {
    id: 'company',
    stage: 'layer',
    layer: 8,
    cut: 'One company',
    eyebrow: 'February 2021',
    title: 'Australia woke up and the news was gone.',
    points: [
      'Parliament moved to make Facebook pay for news.',
      'Facebook blocked news for the whole country.',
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
    title: 'Washington sorted the world into three tiers for AI chips.',
    points: [
      '17 of the EU’s 27 members were capped on how much computing they could build.',
      'Among them Poland, Portugal, Greece and the Baltic states, all NATO allies.',
      'The rule was dropped four months later. The power to write it was not.',
    ],
  },
  {
    id: 'rival',
    stage: 'layer',
    layer: 2,
    cut: 'A rival state',
    eyebrow: 'October 2025',
    title: 'Beijing stopped one company’s chips at the border. Within days, Europe’s carmakers warned their lines could stop.',
    points: [
      'It answered the Dutch government taking control of the chipmaker, Nexperia.',
      'Not AI chips: simple, cheap parts, with no quick way to replace them.',
      'Bosch got ready to send workers home.',
    ],
  },
  {
    id: 'turn',
    stage: 'stack',
    rows: 'cuts',
    eyebrow: 'Three switches',
    title: 'A company. An ally. A rival. None of them asked.',
    body: 'Each switch sat at a different layer: the apps people use, the computers behind them, the chips inside those. Each time, a country found out it was renting something it thought it owned.',
  },
  {
    id: 'stack',
    stage: 'stack',
    rows: 'what',
    eyebrow: 'What it is',
    title: 'There are nine layers. AI runs on all of them.',
    body: 'From the minerals in the ground to the apps people use, each rests on the one beneath it, and each has a switch. Hospitals, banks and armies are moving onto all nine.',
  },
  {
    id: 'gatekeepers',
    stage: 'stack',
    rows: 'who',
    align: 'top',
    eyebrow: 'Who holds the switches',
    title: 'Every layer has a gatekeeper.',
    body: 'In 5 of 9 layers, one company or country has more than half. Point at a layer to see who else is there.',
  },
  {
    id: 'spectrum',
    stage: 'split',
    eyebrow: 'A spectrum',
    title: 'Nobody holds all nine switches.',
    body: 'Sovereignty is how many a country holds itself, and how many it shares. Most hold the rules and rent the machinery.',
  },
  {
    id: 'world',
    stage: 'world',
    eyebrow: 'Every country',
    title: 'Every country holds a different set.',
    align: 'top',
    body: 'Scored out of 100 for the layers each holds: lowest at the bottom left, highest at the top right. Point at one to see its stack.',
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

// What each layer is, bottom (minerals) to top (applications).
export const WHAT = [
  'Gallium, rare earths, high-purity quartz',
  'The machines and software that make chips',
  'The processors that do the maths',
  'The power that keeps it all running',
  'Data centres full of AI chips',
  'Computing rented out on demand',
  'What models learn from, and are fed',
  'The trained systems that do the thinking',
  'The assistants and tools people use',
];

// Where a layer sits for a country: held at home, shared, or rented abroad.
// Strings run bottom (minerals) to top (applications): o, s or r per layer.
const STATE = { o: 'owned', s: 'shared', r: 'rented' };
const profile = (code) => [...code].map((letter) => STATE[letter]);

// The three stacks of the spectrum beat.
export const SPECTRUM = [
  { label: 'Low', note: 'Holds 1, shares 2', states: profile('rrrsrrsro') },
  { label: 'Middle', note: 'Holds 2, shares 3', states: profile('rrrsrsoso') },
  { label: 'High', note: 'Holds 7, shares 1', states: profile('srooooooo') },
];

// Ten countries, scored as of December 2026. The evidence, sources and close
// calls behind every letter are in research/reports/AI sovereignty country
// scores.md. `ask` names, per layer, who the country depends on, or for a
// layer it holds, who holds it at home.
export const COUNTRIES = [
  {
    name: 'Kenya',
    states: profile('rrrsrrsrr'),
    ask: ['China', 'ASML', 'Nvidia', 'KenGen', 'Microsoft', 'AWS', 'Mozilla Foundation', 'Meta', 'OpenAI'],
  },
  {
    name: 'Taiwan',
    states: profile('rrsssrsrr'),
    ask: ['China', 'ASML', 'Nvidia', 'LNG suppliers', 'Nvidia', 'AWS', 'Google', 'Meta', 'OpenAI'],
  },
  {
    name: 'Germany',
    states: profile('rsrssrosr'),
    ask: ['China', 'ASML', 'Nvidia', 'EU neighbours', 'US hyperscalers', 'AWS', 'German institutions', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'Brazil',
    states: profile('rrrosrosr'),
    ask: ['China', 'ASML', 'Nvidia', 'Brazilian grid', 'AWS', 'AWS', 'Brazilian state', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'France',
    states: profile('rrrosroor'),
    ask: ['China', 'Synopsys', 'Nvidia', 'EDF', 'US hyperscalers', 'AWS', 'French institutions', 'Mistral AI', 'OpenAI'],
  },
  {
    name: 'India',
    states: profile('rrrosroor'),
    ask: ['China', 'ASML', 'Nvidia', 'Indian grid', 'Nvidia', 'AWS', 'MeitY', 'Sarvam AI', 'OpenAI'],
  },
  {
    name: 'South Korea',
    states: profile('rrssssoor'),
    ask: ['China', 'ASML', 'Nvidia', 'LNG suppliers', 'Nvidia', 'AWS', 'Naver', 'LG AI Research', 'OpenAI'],
  },
  {
    name: 'UAE',
    states: profile('rrrossoor'),
    ask: ['China', 'ASML', 'US government', 'ADNOC', 'US government', 'Microsoft', 'TII', 'TII', 'OpenAI'],
  },
  {
    name: 'United States',
    states: profile('rssoooooo'),
    ask: ['China', 'ASML', 'TSMC', 'US grid', 'US hyperscalers', 'AWS', 'US platforms', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'China',
    states: profile('orsoooooo'),
    ask: ['Chinese state refiners', 'ASML', 'SK Hynix', 'State Grid', 'Alibaba', 'Alibaba Cloud', 'Chinese state', 'DeepSeek', 'ByteDance'],
  },
]
  .map((country) => ({ ...country, score: scoreOf(country.states) }))
  .sort((a, b) => a.score - b.score);

// 0 to 100: two points for each layer held, one for each shared.
function scoreOf(states) {
  const points = states.reduce((sum, state) => sum + (state === 'owned' ? 2 : state === 'shared' ? 1 : 0), 0);
  return Math.round((points / (states.length * 2)) * 100);
}

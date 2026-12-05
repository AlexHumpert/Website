// The story the AI stack figure tells as the reader scrolls: one beat per
// screen. Each beat says what the stack looks like while it is on screen.
//
// stage: 'fold'   the stack folded into one slab
//        'stack'  one stack, unfolded, with a line of text per layer
//        'split'  three stacks along the spectrum, low to high
//        'world'  a row of small stacks, one per country
// rows:  what the line beside each layer says: 'what', 'who' or 'ask'.
// scrub: 'light' for the one change that follows the scroll while the
//        beat's text holds still: the layers light up, bottom to top. Every
//        other change starts when its text arrives and plays on its own.
// align: 'top' lines the beat's title up with the top of the drawing (the
//        top layer, or the top row of countries), not the middle of the
//        screen, so the panel under its text has room.

export const BEATS = [
  {
    id: 'hook',
    stage: 'fold',
    look: 'dark',
    eyebrow: 'Why it matters',
    title: 'In October 2022, one decision in Washington changed another country’s AI plans overnight.',
    body: 'The US stopped selling its most advanced AI chips to China. Whoever controls a piece of AI can switch it off for someone else.',
  },
  {
    id: 'infrastructure',
    stage: 'fold',
    look: 'glow',
    scrub: 'light',
    eyebrow: 'Why it matters',
    title: 'AI is becoming infrastructure.',
    body: 'Hospitals, schools, defence and the economy will run on it. A country that runs on AI it does not control makes its choices with someone else’s permission.',
  },
  {
    id: 'stack',
    stage: 'stack',
    rows: 'what',
    eyebrow: 'What it is',
    title: 'AI isn’t one thing. It’s nine layers.',
    body: 'From the apps people use down to the minerals in the ground, each layer rests on the one beneath it.',
  },
  {
    id: 'gatekeepers',
    stage: 'stack',
    rows: 'who',
    align: 'top',
    eyebrow: 'Who holds it',
    title: 'Every layer has a gatekeeper.',
    body: 'In 5 of 9 layers, one company or country has more than half. Point at a layer to see who else is there.',
  },
  {
    id: 'spectrum',
    stage: 'split',
    eyebrow: 'A spectrum',
    title: 'Sovereignty is a spectrum, not a switch.',
    body: 'It is how many layers a country holds itself. Most keep the rules and rent the machinery. Nobody holds all nine.',
  },
  {
    id: 'world',
    stage: 'world',
    eyebrow: 'Every country',
    title: 'Every country sits somewhere on it.',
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
  { label: 'Low', note: 'Rents almost everything', states: profile('rrrsrrsro') },
  { label: 'Middle', note: 'Holds the rules and some of the ground', states: profile('rrrsrsoso') },
  { label: 'High', note: 'Holds nearly every layer', states: profile('srooooooo') },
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

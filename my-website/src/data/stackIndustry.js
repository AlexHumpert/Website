// Who supplies each layer of the AI stack, bottom (minerals) to top (apps).
// Researched in December 2026. Each layer uses the most recent credible
// figure found, so the periods differ: every entry states its own. Shares are
// as published; the "everyone else" slice is 100 minus the named players.
//
// players: the named players, largest first. hq is an ISO country code for
// companies (left out when the player is itself a country or region).
// caveat: what the number does not show. sources: ids from SOURCES below.

const co = (name, hq, share) => ({ name, hq, share });
const place = (name, share) => ({ name, share });

export const INDUSTRY = [
  {
    layer: 'Minerals',
    metric: 'Share of refined gallium, by country, 2024',
    players: [place('China', 98.8)],
    restLabel: 'Japan, Russia and others',
    note: 'Almost all refined gallium, a metal used in chips, comes from one country.',
    facts: [
      'China refined 85% of the world’s rare earths in 2025.',
      'About 80% of the high-purity quartz used to grow silicon wafers comes from one US district, Spruce Pine.',
    ],
    caveat: 'Gallium stands in for the layer. Rare earths, germanium and quartz are each concentrated too, in different places.',
    sources: ['reuters-gallium', 'usgs-china', 'iea-minerals', 'toms-quartz'],
  },
  {
    layer: 'Chip tools',
    metric: 'Share of chip-printing (lithography) machine sales, by value, 2024',
    players: [co('ASML', 'NL', 94.1), co('Canon', 'JP', 3.4), co('Nikon', 'JP', 2.5)],
    note: 'One Dutch company makes nearly all of the machines that print chips, and it is the only maker of the most advanced kind.',
    facts: [
      'ASML made all 48 extreme-ultraviolet (EUV) machines shipped in 2025.',
      'Three companies, Synopsys, Cadence and Siemens, sell over 85% of chip-design software.',
    ],
    caveat: '2024 is the latest year with a published split by value.',
    sources: ['36kr-litho', 'trendforce-asml', 'counterpoint-asml', 'semianalysis-eda'],
  },
  {
    layer: 'Chips',
    metric: 'Share of AI computing power sold, by chip designer, Q2 2026',
    players: [co('Nvidia', 'US', 63), co('Google TPU', 'US', 25), co('Amazon', 'US', 5), co('AMD', 'US', 4), co('Huawei', 'CN', 3)],
    note: 'Nvidia supplies nearly two-thirds of new AI computing power, and most AI chips, whoever designs them, are made by TSMC in Taiwan.',
    facts: [
      'TSMC took 72.5% of all chip-foundry revenue in Q2 2026.',
      'Three companies make all the high-bandwidth memory stacked beside AI chips: SK hynix 50%, Samsung 33%, Micron 18%.',
    ],
    caveat: 'Measured in computing power, not chips or revenue. By revenue, Nvidia’s share is nearer 70%.',
    sources: ['epoch-chips', 'trendforce-foundry', 'counterpoint-hbm'],
  },
  {
    layer: 'Energy',
    metric: 'Share of data-centre electricity use, by region, 2024',
    players: [place('United States', 45), place('China', 25), place('Europe', 15)],
    restLabel: 'Rest of the world',
    note: 'Seven in every ten kilowatt-hours used by data centres are used in the US or China.',
    facts: [
      'Data centres used about 485 TWh in 2025, up 17% in a year. The IEA expects about 950 TWh by 2030.',
      'Three companies, GE Vernova, Siemens Energy and Mitsubishi Heavy, hold about two-thirds of the world’s capacity to build gas turbines.',
    ],
    caveat: 'Power is bought locally, so this layer is shown by region rather than by company.',
    sources: ['iea-energy-ai', 'iea-2025-use', 'bnef-turbines'],
  },
  {
    layer: 'Compute',
    metric: 'Share of the world’s AI computing power owned, Q4 2025',
    players: [co('Google', 'US', 24.8), co('Microsoft', 'US', 16.8), co('Amazon', 'US', 12.1), co('Meta', 'US', 11.3), co('Oracle', 'US', 5.6)],
    restLabel: 'Everyone else, incl. smaller AI clouds and governments',
    note: 'Five American companies own about 71% of the world’s AI computing power.',
    facts: [
      '72% of the AI computing power delivered since 2022 sits in the US, about 10% in China and 5% in the EU.',
      'Amazon, Microsoft and Google hold 57% of all hyperscale data-centre capacity.',
    ],
    caveat: 'Ownership, not use: these companies also rent capacity to and from each other.',
    sources: ['epoch-owners', 'epoch-imports', 'synergy-hyperscale'],
  },
  {
    layer: 'Cloud',
    metric: 'Share of cloud infrastructure revenue, Q3 2026',
    players: [co('AWS', 'US', 26), co('Microsoft Azure', 'US', 19), co('Google Cloud', 'US', 16)],
    restLabel: 'Everyone else, incl. Alibaba and Oracle',
    note: 'Three American companies take about 61 cents of every dollar spent on cloud infrastructure worldwide.',
    facts: [
      'In Europe the same three hold about 70%. European providers hold about 15% of their home market, down from 29% in 2017.',
      'The market grew 55% in a year, to $167.7 billion a quarter.',
    ],
    sources: ['synergy-cloud', 'synergy-europe'],
  },
  {
    layer: 'Data',
    metric: 'Share of AI crawler traffic on Cloudflare sites, May 2025',
    players: [co('OpenAI', 'US', 30), co('Anthropic', 'US', 21), co('Meta', 'US', 19), co('Amazon', 'US', 11), co('ByteDance', 'CN', 7.2)],
    note: 'Five companies send almost 90% of the crawlers that openly collect the web for AI.',
    facts: [
      'Google’s search crawler, which also feeds its AI, crawls more than all of these together.',
      'In one year (2023–24), sites blocking AI crawlers went from under 3% to about 28% of the most-used training sources.',
    ],
    caveat: 'A stand-in. Crawlers are the bots that copy web pages for AI. Copying is not training, and licensed or in-house data, such as YouTube’s, is not counted.',
    sources: ['cloudflare-crawlers', 'data-provenance'],
  },
  {
    layer: 'Models',
    metric: 'Share of US enterprise spending on model APIs, 2026',
    players: [co('Anthropic', 'US', 55), co('OpenAI', 'US', 31), co('Google', 'US', 9)],
    restLabel: 'xAI and open models',
    note: 'Three American labs take about 95% of what businesses spend on models. The long tail of free, open-weight models comes mostly from China.',
    facts: [
      'Chinese labs made 56% of open-model downloads by March 2026, led by Alibaba’s Qwen at 46%. US labs made 35%.',
      'Hugging Face hosts about 3 million public models.',
    ],
    caveat: 'A survey of about 400 US companies. Menlo Ventures, which ran it, is an investor in Anthropic.',
    sources: ['menlo-2026', 'atom-report', 'hf-open-source'],
  },
  {
    layer: 'Applications',
    metric: 'Share of visits to AI assistant websites, October 2026',
    players: [co('ChatGPT', 'US', 56.6), co('Gemini', 'US', 24.7), co('Claude', 'US', 11.7), co('DeepSeek', 'CN', 3.5), co('Grok', 'US', 1.9)],
    note: 'More than half of all visits to AI assistant websites go to ChatGPT, and the top three, all American, take about 93%.',
    facts: ['ChatGPT passed 900 million weekly users in February 2026.'],
    caveat: 'Web visits only: phone apps and assistants built into other products are not counted.',
    sources: ['similarweb-oct', 'decoder-traffic', 'techcrunch-chatgpt'],
  },
];

export const SOURCES = [
  { id: 'reuters-gallium', title: 'China bans export of critical minerals to US (citing Project Blue)', publisher: 'Reuters', date: 'Dec 2024', url: 'https://www.kitco.com/news/off-the-wire/2024-12-03/china-bans-export-critical-minerals-us-trade-tensions-escalate' },
  { id: 'usgs-china', title: 'National Minerals Information Center: China', publisher: 'USGS', date: '2026', url: 'https://www.usgs.gov/centers/national-minerals-information-center/china' },
  { id: 'iea-minerals', title: 'Global Critical Minerals Outlook 2026', publisher: 'IEA', date: '2026', url: 'https://www.iea.org/reports/global-critical-minerals-outlook-2026/executive-summary' },
  { id: 'toms-quartz', title: 'Spruce Pine still holds the crucible monopoly', publisher: 'Tom’s Hardware', date: '2026', url: 'https://www.tomshardware.com/tech-industry/semiconductors/chinese-quartz-approved-for-semiconductor-equipment-and-dram-manufacturing-but-it-still-cant-break-americas-monopoly-china-secures-domestic-supply-for-chipmaking-components-but-spruce-pine-still-holds-the-crucible-monopoly' },
  { id: '36kr-litho', title: 'Lithography market share history (Morgan Stanley data)', publisher: '36Kr', date: 'Aug 2025', url: 'https://eu.36kr.com/en/p/3438089402862983' },
  { id: 'trendforce-asml', title: 'ASML and EUV', publisher: 'TrendForce', date: 'Dec 2025', url: 'https://trendforce.com/insights/asml-euv' },
  { id: 'counterpoint-asml', title: 'ASML 2025 revenue up 16% as EUV shipments grow', publisher: 'Counterpoint Research', date: 'Jan 2026', url: 'https://counterpointresearch.com/en/insights/asml-2025-revenue-up-16-yoy-as-strong-euv-shipments-boost-systems-and-service-performance' },
  { id: 'semianalysis-eda', title: 'EDA market primer', publisher: 'SemiAnalysis', date: 'May 2026', url: 'https://newsletter.semianalysis.com/p/eda-market-primer' },
  { id: 'epoch-chips', title: 'AI chip market share by designer', publisher: 'Epoch AI', date: 'Dec 2026', url: 'https://epoch.ai/graphs/ai-chip-market-share-by-designer' },
  { id: 'trendforce-foundry', title: '2Q26 global foundry revenue ranking', publisher: 'TrendForce', date: 'Sep 2026', url: 'https://www.trendforce.com/presscenter/news/20260909-13225.html' },
  { id: 'counterpoint-hbm', title: 'Global DRAM and HBM market share', publisher: 'Counterpoint Research', date: 'Sep 2026', url: 'https://counterpointresearch.com/insights/global-dram-and-hbm-market-share' },
  { id: 'iea-energy-ai', title: 'Energy and AI', publisher: 'IEA', date: 'Apr 2025', url: 'https://www.iea.org/reports/energy-and-ai/executive-summary' },
  { id: 'iea-2025-use', title: 'Data centre electricity use surged in 2025', publisher: 'IEA', date: 'Apr 2026', url: 'https://iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions' },
  { id: 'bnef-turbines', title: 'Global gas turbine manufacturing outlook', publisher: 'BloombergNEF', date: 'Sep 2026', url: 'https://about.bnef.com/insights/industry-and-buildings/global-gas-turbine-manufacturing-outlook-crunch-for-now/' },
  { id: 'epoch-owners', title: 'Hyperscalers control most of the world’s AI compute', publisher: 'Epoch AI', date: 'Apr 2026', url: 'https://epoch.ai/data-insights/hyperscalers-control-most-compute' },
  { id: 'epoch-imports', title: 'AI Chip Imports explorer', publisher: 'Epoch AI', date: 'Oct 2026', url: 'https://epoch.ai/latest/introducing-the-ai-chip-imports-explorer' },
  { id: 'synergy-hyperscale', title: 'US hyperscalers drive 15 of the top 20 data-centre markets', publisher: 'Synergy Research via TechInsights', date: 'Aug 2026', url: 'https://techinsights.com/blog/hyperscalers-global-datacenter-capacity-Q1-2026' },
  { id: 'synergy-cloud', title: 'Cloud infrastructure services market, Q3 2026', publisher: 'Synergy Research via TechInsights', date: 'Oct 2026', url: 'https://techinsights.com/blog/global-cloud-market-q3-2026-growth' },
  { id: 'synergy-europe', title: 'European cloud providers’ local market share holds at 15%', publisher: 'Synergy Research', date: 'Jul 2025', url: 'https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15' },
  { id: 'cloudflare-crawlers', title: 'From Googlebot to GPTBot: who’s crawling your site in 2025', publisher: 'Cloudflare', date: 'Jul 2025', url: 'https://blog.cloudflare.com/from-googlebot-to-gptbot-whos-crawling-your-site-in-2025/' },
  { id: 'data-provenance', title: 'Consent in crisis: the rapid decline of the AI data commons', publisher: 'Data Provenance Initiative', date: 'Jul 2024', url: 'https://arxiv.org/abs/2407.14933' },
  { id: 'menlo-2026', title: '2026: The state of enterprise AI', publisher: 'Menlo Ventures', date: 'Nov 2026', url: 'https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/' },
  { id: 'atom-report', title: 'The ATOM report: measuring the open language model ecosystem', publisher: 'Lambert & Brand', date: 'Apr 2026', url: 'https://arxiv.org/abs/2604.07190' },
  { id: 'hf-open-source', title: 'State of open source on Hugging Face', publisher: 'Hugging Face', date: '2026', url: 'https://huggingface.co/blog/huggingface/state-of-os-hf-spring-2026' },
  { id: 'similarweb-oct', title: 'Top AI chatbots by market share (Similarweb data)', publisher: 'Momentic', date: 'Nov 2026', url: 'https://momenticmarketing.com/blog/top-ai-chatbots' },
  { id: 'decoder-traffic', title: 'ChatGPT claws back web traffic share (Similarweb data)', publisher: 'The Decoder', date: 'Sep 2026', url: 'https://the-decoder.com/chatgpt-claws-back-web-traffic-share-to-55-5-percent-as-geminis-brief-comeback-fades/' },
  { id: 'techcrunch-chatgpt', title: 'ChatGPT reaches 900M weekly active users', publisher: 'TechCrunch', date: 'Feb 2026', url: 'https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users' },
];

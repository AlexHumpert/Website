// What the country panel says about each country, from the research in
// research/reports/AI sovereignty country scores.md.
// layers run bottom to top: Minerals, Chip tools, Chips, Energy, Compute,
// Cloud, Data, Models, Applications.
//
// House rules, so every card reads the same way on a scan:
// - A summary says what the country owns or shares, then what it rents, and
//   calls each layer by its name (energy, not power; apps, not assistants).
// - A layer line is one plain statement that fits two or three short lines,
//   with no trade shorthand: "top machines" for EUV, "design software" for
//   EDA, "AI chips" for GPUs, "AI memory" for HBM, "cloud giants" for
//   hyperscalers, "built from scratch" for a foundation model, "adapts" for
//   fine-tunes.
export const COUNTRY_NOTES = {
  Kenya: {
    summary: 'Shares its energy and data, but rents the other seven layers',
    layers: [
      'Its rare earths lie unmined, so supply comes from China',
      'Makes none, so it relies on ASML and US software',
      'No chipmaking, so every AI chip is imported',
      'KenGen’s 90% renewable grid is small, at about 3.3 GW',
      'iXAfrica, the largest local operator, uses about 2.25 MW',
      'AWS and Microsoft serve Kenya from data centres abroad',
      'Kenyan law governs its data, but Swahili text is scarce and foreign-funded',
      'UlizaLlama adapts Meta’s Llama, with no model built from scratch',
      '42% of internet users use ChatGPT, the world’s highest share',
    ],
  },
  Taiwan: {
    summary: 'Makes the world’s AI chips, but rents the minerals, chip tools, cloud, models and apps',
    layers: [
      'China supplies over 95% of its rare-earth imports',
      'TSMC depends on ASML machines and US design software',
      'TSMC takes about 70% of contract chipmaking, but the designs are Nvidia’s',
      'Imports about 97% of its energy, and stores 11 days of gas',
      'Run at home but small: just over 1,700 Nvidia chips at NCHC',
      'AWS, Google and Microsoft operate there, beside local Chunghwa Telecom',
      'MODA’s dataset holds 2.2 billion tokens, but US platforms hold most data',
      'TAIDE adapts Meta’s Llama, with no model built from scratch',
      'ChatGPT is the main tool for 57% of AI users, Gemini for 35%',
    ],
  },
  Germany: {
    summary: 'Makes key parts of the world’s chip tools, but rents the chips, cloud and apps',
    layers: [
      'China supplies 71% of EU gallium and all heavy rare earths',
      'Zeiss optics and Trumpf lasers are inside ASML’s best machines',
      'JUPITER alone runs on about 24,000 Nvidia chips',
      'Imports power from several neighbours, including France',
      'JUPITER and Telekom’s AI site are small next to US cloud giants',
      'AWS, Microsoft and Google hold about 70% of Europe’s market',
      'OpenGPT-X built its own dataset across 24 EU languages',
      'Aleph Alpha stopped building top models, and Mistral is shared through the EU',
      '43% of Germans use ChatGPT, and 39% use Copilot',
    ],
  },
  Brazil: {
    summary: 'Owns its energy and data, but ships its minerals to China and rents the chips, cloud and apps',
    layers: [
      'Second-largest rare-earth reserves, but the ore is refined in China',
      'Makes none, so it relies on ASML and US software',
      'Only packages chips, so every AI chip is imported',
      'Its own grid is about 90% renewable, with power to spare',
      'About 48% of Latin America’s capacity, mostly run by Microsoft and AWS',
      'AWS alone holds an estimated 40 to 48% of the market',
      'SoberanIA trained on about 500 billion Portuguese tokens',
      'Maritaca builds on foreign open models, with no federal model from scratch yet',
      'ChatGPT gets about 140 million messages a day, plus Meta AI on WhatsApp',
    ],
  },
  France: {
    summary: 'Owns its energy, data and models, but rents the chip tools, chips, cloud and apps',
    layers: [
      'China supplies most EU gallium and all heavy rare earths',
      'Makes none, so it relies on ASML and US software',
      'Mistral and Jean Zay both run on Nvidia chips',
      'EDF’s nuclear plants make 68% of power, with 92 TWh exported',
      'Jean Zay and Mistral’s 44 MW site, beside US cloud giants',
      'AWS, Microsoft and Google hold about 70% of Europe’s market',
      'OpenLLM-France’s Lucie dataset keeps French text at home',
      'Mistral trains its own general-purpose models at home',
      'ChatGPT gets 21.6 million visitors, Le Chat about 7% of that',
    ],
  },
  India: {
    summary: 'Owns its energy, data and first models, but rents the chip tools, chips, cloud and apps',
    layers: [
      'China supplies 80 to 93% of India’s rare-earth magnets',
      'Relies on ASML, and its chip designers use US software',
      'Sarvam trained its flagship model on 4,096 Nvidia chips',
      'Its own coal and renewables power about 1.57 GW of data centres',
      'Over 38,000 AI chips on IndiaAI, run by Yotta, Jio and others',
      'Global cloud giants hold over 85% of the market, by one estimate',
      'AIKosh hosts over 15,000 datasets, and Bhashini covers Indian languages',
      'Sarvam and BharatGen trained models from scratch in India',
      'ChatGPT has 180 million monthly users, Gemini 118 million',
    ],
  },
  'South Korea': {
    summary: 'Owns its data and models, shares its chips, energy and cloud, but rents the apps',
    layers: [
      'China supplies 98% of gallium imports and 99% of rare-earth magnets',
      'About 80% of chip-tool spending goes abroad, to ASML and others',
      'SK Hynix leads in AI memory, but training runs on Nvidia',
      'Imports 98% of its fossil fuel, and nuclear makes 31% of power',
      'Naver, KT, SK Telecom and Samsung run it, on Nvidia chips',
      'AWS holds 53%, and Samsung SDS, Naver and KT about 29%',
      'Naver holds 67.5% of search, so Korean text stays at home',
      'LG, SK Telecom and Upstage train models from scratch',
      '90% of AI-app users use ChatGPT',
    ],
  },
  UAE: {
    summary: 'Owns its energy, data and Arabic models, but needs Washington’s permission for every chip',
    layers: [
      'Refines none, so it buys on markets China dominates',
      'Makes none, so it relies on ASML and US software',
      'Every Nvidia chip arrives under a US export licence',
      'Its own gas, plus 5.6 GW of nuclear at Barakah',
      'G42’s Khazna runs 360 to 400 MW, under US conditions',
      'Core42 runs the government’s cloud on Microsoft’s Azure',
      'Jais 2 trained on 600 billion Arabic tokens',
      'TII’s Falcon and MBZUAI’s K2 are trained at home',
      'A world-leading 70% use AI, mostly on US products',
    ],
  },
  'United States': {
    summary: 'Owns the six layers from energy up, but needs China, ASML and TSMC for the three below',
    layers: [
      'China makes 99% of primary gallium, and the US imports all it uses',
      'US firms hold 61% of design software, but ASML makes the top machines',
      'Designed by US firms, but a key step happens only in Taiwan',
      'The US used 45% of the world’s data-centre power in 2024',
      'Five US cloud giants own over 70% of global AI computing',
      'AWS, Microsoft and Google hold 61% of the global market',
      'Courts ruled that training on legally acquired books is fair use',
      'OpenAI, Google, Anthropic, Meta and others made 50 notable models in 2025',
      'ChatGPT, Gemini and Copilot are all American',
    ],
  },
  China: {
    summary: 'Owns seven of the nine layers, but rents its chip tools from ASML and US firms',
    layers: [
      'State-backed refiners process over 90% of magnet rare earths',
      'Makes under 5% of its chip-printing machines, none top-end',
      'Huawei’s Ascend replaced Nvidia, but AI memory comes from Korea',
      'State-owned power firms added about 445 GW in 2025',
      'Worth about 2.6 million Nvidia H100 chips, owned by Alibaba, ByteDance and others',
      'Alibaba Cloud holds 37%, Huawei 17%, and foreign clouds very little',
      'The state has built about 120,000 high-quality datasets',
      'DeepSeek, Alibaba and others made 30 notable models in 2025',
      'Doubao has 382 million monthly users, Qwen 167 million',
    ],
  },
};

# Nobody owns the chip tools, almost everybody rents the apps

As of December 2026. Most recent full year is 2025, with 2026 figures where a dated 2026 source exists. Announced but unbuilt capacity appears in the evidence and never in the state. Codes run bottom to top: Minerals, Chip tools, Chips, Energy, Compute, Cloud, Data, Models, Applications. Score = (2 per `o` + 1 per `s`) / 18 × 100, rounded.

## Summary table

| Country | Code (bottom→top) | Score | One-line verdict |
|---|---|---|---|
| United States | `rssoooooo` | 78 | Owns everything from the power plant up, but asks China for minerals, ASML for EUV and TSMC for packaging |
| China | `orsoooooo` | 83 | Owns the ground and the top of the stack, but still asks ASML and US EDA vendors for the tools to make chips |
| Germany | `rsrssrosr` | 33 | Builds the machines inside the machines that make chips, but rents the chips, the cloud and the assistants |
| France | `rrrosroor` | 39 | Has its own power and its own model maker, but rents the tools, chips, cloud and the assistant people use |
| Taiwan | `rrsssrsrr` | 22 | Makes the world's AI chips, but rents the minerals, tools, cloud, models and apps around them |
| South Korea | `rrssssoor` | 44 | Owns its language and its models and shares memory, power and cloud, but its people use ChatGPT |
| India | `rrrosroor` | 39 | Owns its power, its languages and its first models, but asks Nvidia for chips, US hyperscalers for cloud and OpenAI for apps |
| United Arab Emirates | `rrrossoor` | 44 | Buys a seat with gas and capital: own power and Arabic models, but every chip runs at Washington's pleasure |
| Brazil | `rrrosrosr` | 33 | Holds its power and its language, digs the minerals but ships them to China, rents the chips, cloud and apps |
| Kenya | `rrrsrrsrr` | 11 | Green power and legal control of its data, but rents every piece of machinery |

*France and India share a code (`rrrosroor`), and the UAE differs from them only at Cloud. They reach it by different routes, described below.*

The ten real countries confirm the essay's thesis and sharpen it. **No country owns all nine layers**: China comes closest with seven, and **no country owns Chip tools or Chips at all** — the two layers where every stack in the set, including the two poles, has to ask someone abroad (ASML for EUV in every case). The spread runs from **11 (Kenya) to 83 (China)**, but six of the ten countries sit in a tight band between 33 and 44, so the figure will show two poles, one floor and a crowded middle rather than an even gradient. The essay's second claim — countries keep their rules and data but rent the machinery — holds for the bottom of the stack (data is owned in 8 of 10 countries; chip tools rented in 8 of 10) but misses the top: **Applications are rented in 8 of 10 countries**, including four that own their models (France, South Korea, India, UAE). The real pattern is a sandwich: countries keep their data and increasingly their models, and rent the chips below and the assistants above. China narrowly outscores the United States because the rubric weights refining, which China holds and the US rents; two close calls would tie them. These scores rest on notes from five researchers who applied the rubric differently; the reconciled rules below change seven of their ninety calls and move four country scores. **Most figures came through search-result snippets rather than full reads of the primary source**, and every number should be checked against the cited primary source before publication.

## Scoring rules applied

The five sets of notes disagreed on how to read the same rubric. The rules below were applied identically to all ten countries; the right-hand column lists which researcher calls they changed.

| Layer | Rule applied | Calls changed |
|---|---|---|
| Minerals | Refining counts more than mining. A country is `s` only if it refines or separates a core AI mineral (gallium, germanium, rare earths) at a scale that meets a meaningful share of its own needs; mining or reserves that ship to China for processing do not qualify. If one country controls the refined supply and has already shown it can cut it off within a year, the layer is `r`. | India `s`→`r`; Brazil `s`→`r` |
| Chip tools | `s` only where the country holds a real, non-substitutable piece of the tool chokepoint itself (US: EDA and most non-lithography tools; Germany: Zeiss optics and Trumpf lasers inside ASML's EUV tools, plus Siemens EDA). Belonging to the EU that contains ASML does not make the layer shared while a second single-country gatekeeper (US EDA) remains. | France `s`→`r` |
| Chips | `o` if domestic firms supply the accelerators the country's AI actually runs on, at scale, including memory and packaging. `s` if the country holds a world-critical piece (leading-edge fabs, HBM, accelerator design) or deploys domestic accelerators at scale while a foreign chokepoint remains. Otherwise `r`. | None |
| Energy | `o` if power comes mainly from domestic resources (nuclear counts as domestic because fuel can be stockpiled for years) and the system already hosts large data centres. Domestic grid queues do not lower the state, because no foreign actor controls them. `s` if most fuel or power is imported from several suppliers, or the grid is too small to host one large AI site. `r` only for a single foreign gatekeeper (none in the set). | None (Germany's `s` now rests on imports, not on grid queues, so it is consistent with the US, India and Brazil, all `o` despite queues) |
| Compute | Chip dependence is counted once, in Chips, and does not lower Compute. Compute is judged on who owns and operates the AI capacity in the country and whether it is adequate: `o` if domestic operators hold most of it at national scale; `s` if it is real but partial, mostly foreign-operated on the country's soil, or carries foreign conditions on its use (the UAE's security assurances); `r` if it is negligible. The "who" for an `s` names the party the country needs to run or grow that capacity. | No state changes; the stated reasons for Germany, France, Taiwan, South Korea, India and Brazil were rewritten so they no longer rely on "it is all Nvidia" |
| Cloud | Judge by control, not location. `r` when foreign hyperscalers from one country hold roughly two-thirds or more of the market and domestic providers are niche, even if the regions sit on national soil. `s` when domestic providers hold a substantial share (roughly a quarter or more), or a domestically operated sovereign cloud carries the bulk of public-sector workloads. | India `s`→`r`; Brazil `s`→`r` |
| Data | `o` if the state controls public-sector data and native-language corpora large enough to train national models exist and are held at home. `s` if legal control is domestic but usable corpora are thin or built mainly by foreign organisations. Regulation quality is out of scope. | None |
| Models | `o` if domestic organisations have trained general-purpose foundation models from scratch, adequate for the national language(s), from more than one organisation or with sustained releases. Usage is scored in Applications, not here. `s` if domestic models are narrow, built by continued pre-training of foreign bases, or a single small effort, or if the capacity is pooled in the EU. `r` if the country only fine-tunes foreign open weights. | India `s`→`o` |
| Applications | Score the assistants and AI tools people actually use. `s` needs a domestic AI product with a substantial share of AI use. A dominant domestic search engine or a narrow domestic tool (DeepL) does not lift the layer while a single foreign assistant dominates. | South Korea `s`→`r` |

Score changes after reconciliation: France 44→39, India 44→39, Brazil 44→33, South Korea 50→44. The United States (78), China (83), Germany (33), Taiwan (22), UAE (44) and Kenya (11) are unchanged.

## A note on sources before publication

Most numbers below arrived through search-result summaries, not full reads of the primary document. Several need particular care: Epoch AI's compute shares were read through secondary reports (Dealroom, Crypto Briefing) because Epoch's own pages could not be reached; the CSIS gallium analysis returned a 403; India's "over 85%" hyperscaler share is one executive's estimate; Brazil's AWS share comes from a weak secondary site; EDA revenue splits come from a paid SemiAnalysis newsletter; and the UAE's April 2027 licence expiry comes from one news report, not a BIS document. German assistant-usage figures from TÜV/Forsa could not be tied to a verified URL and are left out. High-purity quartz was not researched for any country. Treat every figure as approximate until checked against the primary source.

## Layer-by-layer entries

### United States — `rssoooooo` — 78

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: China produces **99% of the world's primary gallium**, and the US has 100% net import reliance for gallium and about 50% for germanium. China refines more than 90% of magnet rare earths. MP Materials' Mountain Pass is the only large US rare-earth mine (about 51,000 t of concentrate in 2025), and its heavy-rare-earth separation is still being built. China's ban on gallium and germanium exports to the US is suspended only until 27 January 2027.
Sources: [Mineral Commodity Summaries 2026: Gallium](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf), USGS, 2026; [Rare earth elements: executive summary](https://www.iea.org/reports/rare-earth-elements/executive-summary), IEA, 2025; [Rare earths unpacked](https://www.spglobal.com/energy/en/news-research/blog/metals/033126-rare-earths-unpacked-5-things-to-know-about-global-supply-chain-shakeup), S&P Global, 2026.

**2. Chip tools — `s` — Ask: ASML — Confidence: medium**
Evidence: Synopsys (31%) and Cadence (30%) hold most of the global EDA market, so chip design software is mainly American. Applied Materials, Lam and KLA are large in deposition, etch and inspection, though no sourced 2025 share figure was retrieved. All EUV lithography comes from one Dutch firm, ASML, which keeps the layer short of owned.
Sources: [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025.

**3. Chips — `s` — Ask: TSMC (packaging, leading-edge fabs); SK Hynix (HBM) — Confidence: medium**
Evidence: US firms design nearly all leading AI accelerators, and TSMC Arizona has made Blackwell wafers since October 2025. But **all CoWoS packaging is in Taiwan**, so every Arizona Blackwell die goes back for assembly; Amkor's Arizona packaging plant is due in 2028 and does not count. SK Hynix held 57–62% of HBM in mid-2025, Micron about 21%.
Sources: [Every Arizona-made Blackwell die is still packaged in Taiwan](https://www.tomshardware.com/tech-industry/nvidia-and-intel-tout-chips-built-in-america-but-every-arizona-made-blackwell-die-is-still-packaged-in-taiwan), Tom's Hardware, 2026; [2025 Q2 HBM market shipments share](https://counterpointresearch.com/cn/insights/2025-q2-hbm-market-shipments-share), Counterpoint, 2025; [First NVIDIA Blackwell wafer produced in the US](https://blogs.nvidia.com/blog/tsmc-blackwell-manufacturing/), Nvidia, 2025.

**4. Energy — `o` — Holder: US grid and generators — Confidence: high on control, medium on adequacy**
Evidence: The US used about 45% of global data-centre electricity in 2024. The constraint is domestic: grid-connection waits in northern Virginia can reach a decade. Developers work around it with about 180 GW of planned on-site gas capacity. No foreign actor can cut this layer off.
Sources: [Energy and AI: executive summary](https://www.iea.org/reports/energy-and-ai/executive-summary), IEA, 2025; [AI boom set to double data center power demand by 2030](https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/111926-ai-boom-set-to-double-data-center-power-demand-by-2030-iea), S&P Global, 2026.

**5. Compute — `o` — Holder: US hyperscalers (Microsoft, Google, Amazon, Meta, Oracle) — Confidence: high**
Evidence: Epoch AI's customs-based estimates credit the US with about **72% of the world's AI chip compute delivered since 2022**, and about 78% of new compute in H1 2026. Over 70% of global AI compute is owned by five US hyperscalers. Epoch's own page was not reachable; figures are from secondary reports of its data.
Sources: [Geopolitics of AI](https://epoch.ai/topics/geopolitics), Epoch AI, 2026; [US holds 72% of global AI compute, EU trails at 5%](https://dealroom.co/news/167570-us-holds-72-of-global-ai-compute-eu-trails-at-5), Dealroom, 2026.

**6. Cloud — `o` — Holder: AWS, Microsoft Azure, Google Cloud — Confidence: high**
Evidence: In Q3 2026 Amazon held 26%, Microsoft 19% and Google 16% of a global cloud infrastructure market of about $168 billion — 61% for three US firms. The US is the "who" at this layer for most other countries in the set.
Sources: [Cloud Infrastructure Services Market: Q3 2026 Update](https://techinsights.com/blog/global-cloud-market-q3-2026-growth), Synergy Research / TechInsights, 2026.

**7. Data — `o` — Holder: US platforms, publishers and federal open data — Confidence: medium**
Evidence: Two June 2025 federal rulings (*Bartz v. Anthropic*, *Kadrey v. Meta*) found training on lawfully acquired books to be fair use, giving US developers a working right to train, though both are district-level and split on market harm. English-language data is abundant.
Sources: [Fair Use and AI Training](https://www.skadden.com/insights/publications/2025/07/fair-use-and-ai-training), Skadden, 2025.

**8. Models — `o` — Holder: OpenAI, Google DeepMind, Anthropic, Meta, xAI — Confidence: high**
Evidence: US organisations produced **50 notable models in 2025** against China's 30. The top US model led on benchmarks by 2.7% in March 2026. US private AI investment was $285.9 billion in 2025.
Sources: [AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report), Stanford HAI, 2026.

**9. Applications — `o` — Holder: OpenAI (ChatGPT), Google (Gemini), Microsoft (Copilot) — Confidence: high**
Evidence: The leading assistants are domestic products, and US apps lead every non-Chinese market in this set (see the Applications entries of the other eight). No sourced 2026 US user-share figure was retrieved.
Sources: [AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report), Stanford HAI, 2026.

### China — `orsoooooo` — 83

**1. Minerals — `o` — Holder: Chinese state-backed refiners — Confidence: high**
Evidence: China produces 99% of primary gallium, leads germanium, mines about 60% of magnet rare earths and refines more than 90%. It has used that position as leverage, with heavy-rare-earth export controls in April and October 2025, suspended for a year in November 2025.
Sources: [Mineral Commodity Summaries 2026: Gallium](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf), USGS, 2026; [With new export controls on critical minerals, supply concentration risks become reality](https://www.iea.org/commentaries/with-new-export-controls-on-critical-minerals-supply-concentration-risks-become-reality), IEA, 2025.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: medium-high**
Evidence: China's domestic share of fab-equipment purchases was 23–35% in 2025, with etch and deposition above 40%, but **lithography is less than 5% localised** and China has no EUV access. Synopsys, Cadence and Siemens held about 80% of China's EDA market in 2024; the US cut off EDA sales from May to July 2025, proving a one-country gatekeeper exists.
Sources: [China's domestic chip equipment adoption beats 2025 target at 35%](https://www.trendforce.com/news/2026/01/12/news-chinas-domestic-chip-equipment-adoption-beats-2025-target-at-35-led-by-naura-amec/), TrendForce, 2026; [Mainland China Semiconductor Equipment Industry 2026](https://www.yolegroup.com/product/report/mainland-china-semiconductor-equipment-industry-2026/), Yole Group, 2026; [US lifts export ban on chip design software to China](https://www.caixinglobal.com/2025-07-03/us-lifts-export-ban-on-chip-design-software-to-china-amid-trade-thaw-102337708.html), Caixin, 2025.

**3. Chips — `s` — Ask: SK Hynix and Samsung (HBM); ASML-dependent SMIC capacity. Domestic: Huawei Ascend, SMIC, Cambricon, CXMT — Confidence: medium**
Evidence: Huawei expects about **$12 billion in AI chip revenue in 2026**, and Nvidia's China data-centre share has fallen to zero, so domestic accelerators are the de facto supply. But Epoch projects Huawei will produce under 4% as much AI compute as Nvidia in 2026, with a 73x usable-HBM gap; CXMT began small-scale HBM3E only in August 2026.
Sources: [Huawei expects $12 billion in AI chip revenue](https://www.tomshardware.com/tech-industry/huawei-expects-12-billion-in-ai-chip-revenue-this-year-as-nvidias-china-market-share-hits-zero), Tom's Hardware, 2026; [Huawei's roadmap to 2031](https://epoch.ai/publications/huaweis-roadmap-to-2031), Epoch AI, 2026.

**4. Energy — `o` — Holder: State Grid, China Southern Grid, state generators — Confidence: high**
Evidence: China added about 445 GW of capacity in the first 11 months of 2025, reaching about 3.99 TW, and consumption topped 10 trillion kWh. It used about 25% of global data-centre electricity in 2024, on domestic coal and renewables.
Sources: [China's 2025 power consumption tops 10 trillion kWh](https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/011926-chinas-2025-power-consumption-tops-10-trillion-kwh-for-first-time-nea), S&P Global, 2026; [Energy and AI](https://www.iea.org/reports/energy-and-ai/executive-summary), IEA, 2025.

**5. Compute — `o` — Holder: Alibaba, ByteDance, Tencent, Baidu, state and telecom data centres — Confidence: medium**
Evidence: China holds about 9.6% of world AI chip compute delivered since 2022 — a falling share but a rising absolute base of about 2.6 million H100-equivalents, Chinese-owned and under Chinese law. That is adequate for national-scale training and inference; the chip constraint is counted in Chips.
Sources: [Geopolitics of AI](https://epoch.ai/topics/geopolitics), Epoch AI, 2026; [US has acquired 72% of the world's AI compute since 2022](https://cryptobriefing.com/us-dominates-global-ai-compute-share/), Crypto Briefing (reporting Epoch), 2026.

**6. Cloud — `o` — Holder: Alibaba Cloud, Huawei Cloud, Tencent Cloud — Confidence: high**
Evidence: In Q4 2025 Alibaba Cloud held 37% of China's $14.7 billion quarterly cloud market, Huawei 17%, Tencent about 10%. Foreign hyperscalers are marginal and operate only through local partners.
Sources: [Mainland China cloud infrastructure spending rises 26% in Q4 2025](https://omdia.tech.informa.com/pr/2026/apr/mainland-china-cloud-infrastructure-spending-rises-26percent-in-q4-2025-driven-by-ai-and-agent-growth), Omdia, 2026.

**7. Data — `o` — Holder: the state (National Data Administration) and domestic platforms — Confidence: medium**
Evidence: About 120,000 state "high-quality datasets" were built by mid-2026, and Chinese-language data is over 60% of training data for most domestic models. Chinese is only about 1.3% of web content, which is why the state programme exists.
Sources: [国内多数AI模型训练使用的中文数据占比已超60%](https://www.news.cn/tech/20250821/ae337c0865a242429477ebd658e33565/c.html), Xinhua, 2025; [China builds around 120,000 high-quality datasets](https://www.hunantoday.cn/news/xhn/202607/33206745.html), Hunan Today/Xinhua, 2026.

**8. Models — `o` — Holder: DeepSeek, Alibaba (Qwen), ByteDance, Moonshot, Zhipu — Confidence: high**
Evidence: Chinese organisations produced 30 notable models in 2025, double 2024's 15. Stanford calls the US–China performance gap "effectively closed" at 2.7% in March 2026.
Sources: [AI Index Report 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report), Stanford HAI, 2026.

**9. Applications — `o` — Holder: ByteDance (Doubao), Alibaba (Qwen), DeepSeek — Confidence: high**
Evidence: China's AI-native apps reached **499 million monthly users** by May 2026: Doubao 382 million, Qwen 167 million, DeepSeek 130 million. Foreign assistants are not officially available.
Sources: [QuestMobile: China's AI-native apps reach 499 million MAU](https://technode.com/2026/07/14/questmobile-chinas-ai-native-apps-reach-499-million-monthly-active-users/), TechNode, 2026.

### Germany — `rsrssrosr` — 33

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: China supplies 71% of EU gallium (the Commission says 77%) and 45% of EU germanium, and 100% of EU heavy rare earths. There is no EU refining capacity to pool for these, so the bloc rule does not lift the layer. CRMA 2030 targets (40% EU processing) are targets, not capacity.
Sources: [Special Report 04/2026](https://www.eca.europa.eu/ECAPublications/SR-2026-04/SR-2026-04_EN.pdf), European Court of Auditors, 2026; [Critical raw materials infographic](https://consilium.europa.eu/en/infographics/critical-raw-materials/), Council of the EU.

**2. Chip tools — `s` — Ask: ASML; Synopsys and Cadence — Confidence: medium**
Evidence: ASML holds the EUV monopoly, but Zeiss (optics) and Trumpf (laser light source) are among its critical suppliers, so **Germany holds a chokepoint inside the chokepoint**. Siemens EDA (German-owned) holds about 13% of EDA and at least two-thirds of physical verification (Calibre), a partial non-US alternative. Synopsys still dominates synthesis.
Sources: [Kleinhans, IGCC Working Paper](https://ucigcc.org/wp-content/uploads/2022/12/kleinhans-working-paper_-IGCC-2022-1.pdf), UC IGCC, 2022; [Inside the EDA growth story](https://www.semi.org/en/blogs/inside-the-eda-growth-story-and-ai-impact-a-chat-with-jay-vleeschhouwer-of-griffin-securities), SEMI; [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025.

**3. Chips — `r` — Ask: Nvidia — Confidence: high**
Evidence: German fabs make power, automotive and mature-node chips, not accelerators or HBM. ESMC Dresden (TSMC 70%) targets 12–28 nm and starts in 2027. JUPITER runs on about 24,000 Nvidia GH200s and Telekom's Munich AI factory on about 10,000 Blackwell GPUs.
Sources: [TSMC Dresden fab wraps structural build](https://www.trendforce.com/news/2025/11/20/news-tsmc-dresden-fab-reportedly-wraps-structural-build-eyes-equipment-move-in-in-2h26/), TrendForce, 2025; [JUPITER officially propels Europe into exascale era](https://www.eurohpc-ju.europa.eu/jupiter-officially-propels-europe-exascale-era-2025-11-17_en), EuroHPC JU, 2025.

**4. Energy — `s` — Ask: EU grid neighbours (France among them) — Confidence: medium**
Evidence: Germany imports power and fuel from several suppliers, none dominant: France was its second-largest electricity supplier in 2025 (13.7 TWh). Data-centre operators pay about 23 ct/kWh, roughly a quarter above other EU states, and Frankfurt's available capacity is fully allocated with connection waits of 10–15 years. Under the reconciled rule the `s` rests on import dependence; the grid queue alone would not lower it.
Sources: [SMARD electricity market 2025](https://www.smard.de/page/en/topic-article/217400/219038), Bundesnetzagentur, 2026; [Germany data center boom](https://algorithmwatch.org/en/germany-data-center-boom/), AlgorithmWatch, 2025; [Data centre power prices](https://heise.de/-11196205), heise, 2026.

**5. Compute — `s` — Ask: US hyperscalers; EuroHPC (pooled) — Confidence: medium**
Evidence: Domestic AI capacity is real — JUPITER (EuroHPC co-owned) and Telekom's Industrial AI Cloud, which Telekom says raised Germany's AI capacity by about 50% in February 2026. That implies a national base of only about 20,000 GPU-equivalents before, small against demand that US hyperscalers serve from Frankfurt.
Sources: [Germany's first AI factory for industry goes into operation](https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/2/germany-s-first-ai-factory-for-industry), Deutsche Telekom, 2026; [JUPITER](https://www.eurohpc-ju.europa.eu/jupiter-officially-propels-europe-exascale-era-2025-11-17_en), EuroHPC JU, 2025.

**6. Cloud — `r` — Ask: AWS, Microsoft, Google — Confidence: medium**
Evidence: Amazon, Microsoft and Google hold about **70% of the European market**; European providers about 15%, with SAP and Deutsche Telekom at about 2% each. 78% of German firms say the country is too dependent on US hyperscalers. Frankfurt regions do not make the layer German.
Sources: [European cloud providers' local market share now holds steady at 15%](https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15), Synergy Research, 2025; [Wirtschaft ruft nach deutscher Cloud](https://www.bitkom.org/Presse/Presseinformation/Wirtschaft-ruft-nach-deutscher-Cloud), Bitkom, 2025.

**7. Data — `o` — Holder: German public institutions, publishers, Fraunhofer/OpenGPT-X — Confidence: low-medium**
Evidence: Teuken-7B was trained from scratch on 6 trillion tokens across all 24 EU languages, using a dataset OpenGPT-X built itself. No foreign actor can cut off German-language text; reliance on US-hosted crawls is the case for `s`.
Sources: [Teuken-7B-Base & Teuken-7B-Instruct](https://arxiv.org/html/2410.03730v3), arXiv, 2024.

**8. Models — `s` — Ask: OpenAI, Google; Mistral (EU) — Confidence: low-medium**
Evidence: Aleph Alpha abandoned frontier LLMs and signed a definitive agreement in September 2026 to combine with Canada's Cohere (Cohere holders get about 90%). Black Forest Labs is world-class but in image and video. The EU bloc rule makes Mistral available as shared, not owned, capacity.
Sources: [Why Cohere is merging with Aleph Alpha](https://techcrunch.com/2026/04/25/why-cohere-is-merging-with-aleph-alpha/), TechCrunch, 2026; [Cohere business combination with Aleph Alpha](https://www.bakermckenzie.com/en/newsroom/2026/09/cohere-business-combination-aleph-alpha), Baker McKenzie, 2026; [Black Forest Labs raises $300M](https://techcrunch.com/2025/12/01/black-forest-labs-raises-300m-at-3-25b-valuation), TechCrunch, 2025.

**9. Applications — `r` — Ask: OpenAI — Confidence: high**
Evidence: In Bitkom's May 2025 survey, 43% of Germans use ChatGPT, 39% Copilot and 28% Gemini — all US. DeepL (Cologne) is a real domestic AI tool but does translation, not general assistance.
Sources: [KI-Nutzung boomt, Angst vor Abhängigkeit vom Ausland groß](https://www.bitkom.org/Presse/Presseinformation/KI-Nutzung-boomt-Angst-vor-Abhaengigkeit-Ausland-gross), Bitkom, 2025.

### France — `rrrosroor` — 39

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: Same EU exposure as Germany: China supplies most EU gallium and all heavy rare earths, and China refines over 90% of global rare earths. Rare-earth separation projects in France are small or unbuilt.
Sources: [Special Report 04/2026](https://www.eca.europa.eu/ECAPublications/SR-2026-04/SR-2026-04_EN.pdf), European Court of Auditors, 2026; [Chaillot Paper 189](https://www.iss.europa.eu/sites/default/files/2026-05/CP_189_0.pdf), EUISS, 2026.

**2. Chip tools — `r` — Ask: Synopsys and Cadence (US EDA); ASML — Confidence: medium-low (changed from `s`)**
Evidence: France has no lithography or EDA vendor of scale; Soitec makes substrates, a materials input. ASML sits inside the EU, but US EDA remains a single-country gatekeeper the US has already used against China, and France, unlike Germany, holds no piece of the chokepoint. ASML's €1.3 billion stake in Mistral ties the Dutch toolmaker to France without giving France tool capability.
Sources: [EDA Market Primer](https://newsletter.semianalysis.com/p/eda-market-primer), SemiAnalysis, 2025 (paid estimates); [ASML, Mistral AI enter strategic partnership](https://www.asml.com/en/news/press-releases/2025/asml-mistral-ai-enter-strategic-partnership?ppc=EML-15), ASML, 2025.

**3. Chips — `r` — Ask: Nvidia — Confidence: high**
Evidence: STMicroelectronics makes FD-SOI and mature-node chips, not accelerators or HBM. Mistral's own data centre runs on Nvidia GB200/GB300 parts, as do Jean Zay and other national systems.
Sources: [France Advances Europe's AI Future With NVIDIA Technologies](https://blogs.nvidia.com/blog/france-advances-europes-ai-future/), Nvidia, 2025.

**4. Energy — `o` — Holder: EDF and RTE — Confidence: high**
Evidence: Nuclear produced **373 TWh (68.1%) in 2025**, low-carbon output hit a record 95.2%, and France ran a record **net export balance of about 92 TWh**. Industrial prices are significantly below Germany's. Uranium is imported from diversified suppliers and stockpiled.
Sources: [Bilan électrique 2025](https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf), RTE, 2026; [German industry power price within European average, France significantly lower](https://www.cleanenergywire.org/news/german-industry-power-price-within-european-average-france-significantly-lower-report), Clean Energy Wire, 2025.

**5. Compute — `s` — Ask: US hyperscalers; EuroHPC (pooled) — Confidence: medium**
Evidence: Jean Zay is the national public AI supercomputer, and Mistral Compute (44 MW at Bruyères-le-Châtel, financed by an $830 million loan) is a genuine domestically controlled step, though its live status and chip count conflict across sources. The 1.4 GW campus with MGX and the Alice Recoque exascale system are not built and do not count.
Sources: [Mistral AI raises $830M debt financing](https://siliconangle.com/2026/03/30/llm-developer-mistral-ai-raises-830m-debt-financing-add-data-center-capacity/), SiliconANGLE, 2026; [France Advances Europe's AI Future](https://blogs.nvidia.com/blog/france-advances-europes-ai-future/), Nvidia, 2025.

**6. Cloud — `r` — Ask: AWS, Microsoft, Google — Confidence: medium-low**
Evidence: US hyperscalers hold about 70% of the European market. The competition authority found French cloud dominated by AWS, Google and Microsoft, with OVHcloud, Scaleway and Outscale as French pure players. SecNumCloud and the Bleu (Orange/Capgemini on Microsoft) and S3NS (Thales on Google) hybrids are real but not yet significant in share.
Sources: [European cloud providers' local market share now holds steady at 15%](https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15), Synergy Research, 2025; [Opinion 23-A-08 on cloud](https://www.autoritedelaconcurrence.fr/sites/default/files/2023-06/Resume_Avis_Cloud%20EN_final_2023_2906.pdf), Autorité de la concurrence, 2023.

**7. Data — `o` — Holder: French public institutions and OpenLLM-France — Confidence: low-medium**
Evidence: The Lucie Training Dataset, published openly, gathers French and other European texts, and Lucie-7B was trained on Jean Zay. French-language data is domestically held.
Sources: [The Lucie-7B LLM and the Lucie Training Dataset](https://arxiv.org/html/2503.12294v1), arXiv, 2025.

**8. Models — `o` — Holder: Mistral AI — Confidence: medium**
Evidence: Mistral trains its own general-purpose models and raised €1.7 billion at an €11.7 billion valuation in September 2025. Its largest shareholder is ASML (EU), which does not change control.
Sources: [Mistral AI raises 1.7B€](https://mistral.ai/fr/news/mistral-ai-raises-1-7-b-to-accelerate-technological-progress-with-ai), Mistral AI, 2025.

**9. Applications — `r` — Ask: OpenAI — Confidence: high**
Evidence: In September 2025 ChatGPT had **21.6 million** unique visitors in France, Gemini 2.8 million and Mistral's Le Chat 1.5 million — about 7% of ChatGPT's reach.
Sources: [Young people at the forefront of the conversational AI revolution](https://www.mediametrie.fr/en/young-people-forefront-conversational-ai-revolution), Médiamétrie, 2025.

### Taiwan — `rrsssrsrr` — 22

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: Taiwan produces no rare earths, imports about 3,000 t a year, and gets more than 95% of rare-earth imports from China, which an ANZCham white paper calls a single point of failure for chipmaking.
Sources: [Rare earth white paper](https://focustaiwan.tw/business/202512040022), Focus Taiwan, 2025; [Editorial on rare earths](https://www.taipeitimes.com/News/editorials/archives/2026/02/04/2003851724), Taipei Times, 2026.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: medium-high**
Evidence: TSMC's leading-edge nodes need EUV, which only ASML makes, and design runs on US EDA. No Taiwan-specific localisation figure was found; Korea's comparable figure is about 20%.
Sources: [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025; [Kleinhans, IGCC Working Paper](https://ucigcc.org/wp-content/uploads/2022/12/kleinhans-working-paper_-IGCC-2022-1.pdf), UC IGCC, 2022.

**3. Chips — `s` — Ask: Nvidia (design); SK Hynix and Samsung (HBM) — Confidence: medium**
Evidence: **TSMC held about 70% of global foundry revenue in 2025** and does the CoWoS packaging for nearly every AI accelerator. But the designs Taiwan's own data centres run are Nvidia's and the HBM is Korean.
Sources: [Foundry ranking Q4 2025](https://www.trendforce.com/presscenter/news/20260312-12965.html), TrendForce, 2026.

**4. Energy — `s` — Ask: LNG and coal suppliers (Australia, Qatar, US) — Confidence: medium**
Evidence: Taiwan imports about 97% of its energy and holds about 11 days of LNG. It has halted approvals for data centres above 5 MW north of Taoyuan and projects a night-time reserve margin as low as 7.1% in 2029. No single supplier dominates, which keeps it at `s`.
Sources: [Taiwan country analysis](https://www.eia.gov/international/content/analysis/countries_short/Taiwan/Taiwan.pdf), US EIA; [Taiwan's power squeeze](https://www.taipeitimes.com/News/feat/archives/2026/08/29/2003863315), Taipei Times, 2026.

**5. Compute — `s` — Ask: Nvidia — Confidence: low-medium**
Evidence: Capacity is domestically operated but modest: NCHC's new system has 1,700+ H200s plus two GB200 NVL72 racks, and a national cloud computing centre opened in December 2025. Foxconn's 10,000-Blackwell AI factory is not confirmed live and does not count.
Sources: [Taiwan research supercomputer](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/), Nvidia, 2025; [National cloud computing centre opens](https://www.taipeitimes.com/News/front/archives/2025/12/13/2003848799), Taipei Times, 2025.

**6. Cloud — `r` — Ask: AWS, Google Cloud, Microsoft — Confidence: medium**
Evidence: AWS opened a Taipei region in 2025, Google runs a full region and Microsoft is rolling out. Chunghwa Telecom is the main domestic provider and also partners with AWS. No reliable market-share source exists.
Sources: [AWS Taipei region](https://aws.amazon.com/local/taipei/), AWS; [States vulnerable to foreign aggression embrace the cloud](https://www.aspistrategist.org.au/states-vulnerable-to-foreign-aggression-embrace-the-cloud-lessons-from-taiwan/), ASPI Strategist.

**7. Data — `s` — Ask: Google, Meta — Confidence: low-medium**
Evidence: MODA's sovereign training corpus draws on 200+ agencies and reached **2.2 billion tokens by September 2026** — tiny next to the 12 trillion tokens used for one Gemma 3 model. Most Traditional Chinese web and social data sits with US platforms.
Sources: [Taiwan Sovereign AI Training Corpus](https://moda.gov.tw/en/digital-affairs/plural-innovation/operations/18874), MODA; [Sovereign corpus feature](https://www.taipeitimes.com/News/feat/archives/2026/09/24/2003864793), Taipei Times, 2026.

**8. Models — `r` — Ask: Meta (Llama) — Confidence: medium-high**
Evidence: TAIDE offers Llama 3.1-TAIDE models; Llama-3-Taiwan-70B is a fine-tune. No Taiwanese model trained from scratch was found as of 2026.
Sources: [Taiwan research supercomputer](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/), Nvidia, 2025; [Sovereign corpus feature](https://www.taipeitimes.com/News/feat/archives/2026/09/24/2003864793), Taipei Times, 2026.

**9. Applications — `r` — Ask: OpenAI — Confidence: high**
Evidence: Of generative-AI users, 56.6% name ChatGPT and 34.6% Gemini as their main tool — over 90% combined.
Sources: [Fair Trade Commission AI survey](https://focustaiwan.tw/business/202610290010), Focus Taiwan, 2026.

### South Korea — `rrssssoor` — 44

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: China's share of Korea's gallium imports rose from 43% (2020) to 98% (2024), and 99.3% of rare-earth magnet imports come from China. Germanium diversified to Canada after 2023, which does not change the call.
Sources: [Supply chain diversification lags](https://www.koreajoongangdaily.com/business/supply-chain-diversification-lags-despite-koreas-critical-mineral-challenges/12044351), Korea JoongAng Daily; [South Korea critical minerals strategy](https://www.argusmedia.com/en/news-and-insights/market-opinion-and-analysis-blog/south-korea-critical-minerals-strategy-global-partnerships), Argus Media, 2026.

**2. Chip tools — `r` — Ask: ASML — Confidence: high**
Evidence: Equipment localisation is about 20%, and about 80% of chip investment goes to foreign tool makers (ASML, Applied, Lam, Tokyo Electron). ASML's Hwaseong plant is on Korean soil but ASML-controlled.
Sources: [Equipment localisation](https://en.fnnews.com/news/202609071457314017), FN News, 2026; [ASML completes plant in Korea](https://www.koreatimes.co.kr/business/20251112/asml-completes-construction-of-chip-equipment-plant-in-korea), Korea Times, 2025.

**3. Chips — `s` — Ask: Nvidia; TSMC (CoWoS) — Confidence: medium**
Evidence: SK Hynix led DRAM with 38.7% in Q2 2025 and Korea holds the majority of world HBM. Domestic NPUs run real but small workloads (Rebellions at KT Cloud and SKT). Korea's training clusters run on Nvidia.
Sources: [DRAM ranking Q2 2025](https://www.trendforce.com/presscenter/news/20250902-12694.html), TrendForce, 2025; [Korean NPU makers seek track records](https://www.koreatimes.co.kr/business/tech-science/20260805/korean-npu-makers-seek-track-records-ahead-of-potential-ipos), Korea Times, 2026.

**4. Energy — `s` — Ask: LNG, coal and uranium suppliers (several) — Confidence: medium**
Evidence: About 98% of fossil fuel is imported, and fossil is about 85% of primary energy. Nuclear (KHNP) was 31.1% of generation in 2025 and the largest single source.
Sources: [South Korea energy](https://www.trade.gov/country-commercial-guides/south-korea-energy), US ITA; [South Korea country profile](https://world-nuclear.org/information-library/country-profiles/countries-o-s/south-korea.aspx), World Nuclear Association.

**5. Compute — `s` — Ask: Nvidia — Confidence: medium**
Evidence: Domestic operators (Naver, KT, SKT, Samsung, NHN, Kakao) run Korea's AI data centres, but live capacity is unquantified and mostly announced: 260,000 Nvidia GPUs by 2030, with an initial government wave of about 13,000 Blackwells.
Sources: [South Korea AI infrastructure](https://nvidianews.nvidia.com/news/south-korea-ai-infrastructure), Nvidia, 2025; [National AI computing](https://www.koreaherald.com/article/10678398), Korea Herald, 2026.

**6. Cloud — `s` — Ask: AWS — Confidence: medium-high**
Evidence: In IaaS (2024, IDC) AWS holds 52.6%, but Samsung SDS (15.3%), Naver (7.8%) and KT (6.0%) together hold about **29%**, and the public sector leans domestic. That clears the reconciled `s` threshold.
Sources: [IDC public cloud ranking](https://www.asiae.co.kr/en/article/2026041310361946313), Asia Economy, 2026; [Samsung SDS ranks No. 2](https://www.digitaltoday.co.kr/en/view/47333/samsung-sds-ranks-no-2-in-south-korea-public-cloud-market-overtakes-microsoft-idc), Digital Today, 2026.

**7. Data — `o` — Holder: Naver and the state — Confidence: medium**
Evidence: Naver holds 67.5% of Korean search and KakaoTalk dominates messaging, so the largest Korean-language corpora sit with domestic firms. Several consortia trained national models from scratch on Korean data.
Sources: [Naver search share](https://view.asiae.co.kr/en/article/2026060312274429360), Asia Economy, 2026.

**8. Models — `o` — Holder: LG AI Research (Exaone), SK Telecom, Upstage — Confidence: medium**
Evidence: The national foundation-model project requires training from initialisation; LG, SKT and Upstage advanced in January 2026 after Naver Cloud and NC AI were cut on originality grounds. Several from-scratch Korean models exist; usage is scored in Applications.
Sources: [LG AI tops Korea's sovereign AI project](https://www.invenglobal.com/articles/20098/lg-ai-tops-koreas-sovereign-ai-project-as-naver-cloud-fails-to-advance-msit-confirms), Inven Global, 2026; [5 consortia selected](https://www.koreatimes.co.kr/amp/business/tech-science/20250804/5-consortia-selected-to-carry-out-koreas-national-ai-foundation-model-project), Korea Times, 2025.

**9. Applications — `r` — Ask: OpenAI — Confidence: medium (changed from `s`)**
Evidence: ChatGPT averaged 23 million+ monthly users in H1 2026 and held **90.27% of AI-app users** by September 2026. Naver's AI tab in search is the strongest domestic counterweight but no usage share was found.
Sources: [ChatGPT tops Korea's fastest-growing apps](https://en.sedaily.com/technology/2026/07/16/chatgpt-tops-koreas-fastest-growing-apps-with-23-million), Seoul Economic Daily, 2026; [AI app share](https://www.mt.co.kr/index.php/en/tech/2026/10/06/2026100609523398124), Money Today, 2026.

### India — `rrrosroor` — 39

**1. Minerals — `r` — Ask: China — Confidence: medium (changed from `s`)**
Evidence: India gets a reported **80–93% of its rare-earth magnets from China**, and after China's April 2025 licensing rules about 30 endorsed import requests sat unapproved, disrupting EV production — a cut-off that mattered within a year. State-owned IREL separates about 1,500 t of NdPr a year, too small to change the chokepoint; an $800 million magnet scheme is announced, not built.
Sources: [Rare earth crisis](https://www.business-standard.com/economy/analysis/rare-earth-crisis-india-firms-hopeful-amid-global-panic-125060501099_1.html), Business Standard, 2025; [Why India's lone rare earth miner isn't helping](https://www.outlookbusiness.com/explainers/why-indias-lone-rare-earth-miner-irel-isnt-helping-domestic-automakers), Outlook Business, 2025.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: high**
Evidence: India makes no lithography or major fab equipment and its large chip-design workforce works on US EDA tools. Its first fab (Tata-PSMC, Dholera) targets 2028.
Sources: [Where the semiconductor program stands](https://siteselection.com/asia-india-where-the-semiconductor-program-stands-among-asian-hubs/), Site Selection, 2026; [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025.

**3. Chips — `r` — Ask: Nvidia — Confidence: high**
Evidence: Micron's Sanand plant (opened February 2026) assembles and tests memory; it fabricates no wafers. Sarvam's flagship 105B model was trained on 4,096 Nvidia H100s.
Sources: [PM inaugurates Micron's ATMP facility](https://www.pmindia.gov.in/en/news_updates/pm-inaugurates-micron-technologys-semiconductor-assembly-test-and-packaging-atmp-facility-in-sanandgujarat/), PMIndia, 2026; [Sarvam's new models](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/), TechCrunch, 2026.

**4. Energy — `o` — Holder: Indian grid (NTPC, state utilities, Tata Power, Adani) — Confidence: medium**
Evidence: Installed data-centre capacity reached about 1.57 GW by August 2026, on a domestically controlled grid running mostly on domestic coal and renewables. The 2026 Economic Survey flags power as a bottleneck, but the issue is time to deliver, not a foreign gatekeeper.
Sources: [India's data centre capacity crosses 1.5 GW](https://www.crnasia.com/india/news/2026/india-s-data-centre-capacity-crosses-1-5-gw-as-metro-hubs-drive-growth), CRN Asia, 2026; [Economic Survey flags power, water, GPU bottlenecks](https://www.businesstoday.in/union-budget/news/story/economic-survey-flags-power-water-gpu-bottlenecks-as-india-targets-4gw-data-centre-capacity-513522-2026-01-29), Business Today, 2026.

**5. Compute — `s` — Ask: Nvidia — Confidence: medium**
Evidence: Over **38,000 GPUs** sit on the IndiaAI portal, run by Indian firms (Yotta, Jio, E2E, Tata Communications) in Indian data centres — adequate for 100B-class national models. But one analysis found only about 15,000 in use, and the 100,000 target for end-2026 is unmet, so capacity is partial against national need.
Sources: [IndiaAI Mission expands AI ecosystem](https://www.digitalindia.gov.in/press_release/indiaai-mission-expands-ai-ecosystem-with-affordable-compute-and-startup-support/), MeitY, 2026; [Democratising compute in India](https://takshashila.org.in/content/blogs/20260207-democratising-compute-in-india.html), Takshashila Institution, 2026.

**6. Cloud — `r` — Ask: AWS, Microsoft Azure, Google Cloud — Confidence: medium-low (changed from `s`)**
Evidence: India's public cloud market was $10.9 billion in 2024, with the top two vendors over 40%. An industry executive puts global hyperscalers at **over 85%** — a weak source, but no figure points the other way. Domestic clouds carry the state's AI compute (scored in Compute), not the bulk of the market.
Sources: [Indian public cloud services market](https://www.idc.com/resource-center/press-releases/indian-public-cloud-services-market-to-reach-30-4-billion-by-2029-growing-at-22-6-cagr-idc/), IDC, 2025; [NxtGen executive interview](https://www.mitsloanme.com/?p=9363), MIT Sloan Management Review Middle East, 2025.

**7. Data — `o` — Holder: MeitY (Bhashini, AIKosh) — Confidence: medium**
Evidence: AIKosh hosts over 15,000 datasets, and Bhashini publishes Indic-language datasets. BharatGen's Param 2 is trained for 22 Indian languages. No foreign actor controls this layer.
Sources: [AIKosh press release](https://pib.gov.in/PressReleasePage.aspx?PRID=2301666), PIB/MeitY, 2026.

**8. Models — `o` — Holder: Sarvam AI, BharatGen — Confidence: medium (changed from `s`)**
Evidence: Sarvam released 30B and 105B models trained from scratch in India in February 2026, open-weight; BharatGen's Param 2 (17B, 22 languages) is a second from-scratch effort, and IndiaAI funds 12 model labs. Usage is unproven, but under the reconciled rule usage belongs in Applications.
Sources: [Sarvam's new models](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/), TechCrunch, 2026; [Indian LLM models](https://www.digit.in/features/general/indian-llm-models-ai-rise-india.html), Digit, 2026.

**9. Applications — `r` — Ask: OpenAI — Confidence: high**
Evidence: ChatGPT had **180 million** monthly users in India in January 2026 against Gemini's 118 million; OpenAI says India is now its largest market. Sarvam's Indus app opened in limited beta in February 2026.
Sources: [ChatGPT is king of AI in India](https://www.digit.in/features/general/chatgpt-is-king-of-ai-in-india-gemini-perplexity-lag-far-behind-in-daily-users.html), Digit, 2026; [India has 100M weekly ChatGPT users](https://www.techcrunch.com/2026/02/15/india-has-100m-weekly-active-chatgpt-users-sam-altman-says/), TechCrunch, 2026.

### United Arab Emirates — `rrrossoor` — 44

**1. Minerals — `r` — Ask: China — Confidence: medium**
Evidence: The UAE has no meaningful mining or refining of gallium, germanium or rare earths and buys on world markets where China dominates refining. Sovereign-fund stakes in overseas mines are not domestic refining.
Sources: [Mineral Commodity Summaries 2025](https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf), USGS, 2025.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: high**
Evidence: The UAE has no fabs and no tool or EDA industry; the global structure (ASML's EUV monopoly, US EDA) applies unchanged. No UAE-specific source exists.
Sources: [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025.

**3. Chips — `r` — Ask: Nvidia and the US Commerce Department — Confidence: high**
Evidence: Every accelerator is imported under US rules. G42 had to give security assurances for its licences; in July 2026 the UAE moved to Country Group A:5, ending individual licences for the government, G42 and Core42, while MGX still faces case-by-case review. One report says this access runs to about April 2027.
Sources: [US makes it easier to export Nvidia AI chips to UAE](https://www.al-monitor.com/originals/2026/07/us-makes-it-easier-export-nvidia-ai-chips-and-military-equipment-uae), Al-Monitor/Reuters, 2026; [G42 CEO on chip shipments](https://www.datacenterdynamics.com/en/news/g42-ceo-says-company-will-receive-first-ai-chip-shipments-within-months-to-support-initial-200mw-of-capacity-for-planned-stargate-cluster/), DatacenterDynamics, 2025.

**4. Energy — `o` — Holder: EWEC/TAQA, ENEC (Barakah), ADNOC — Confidence: high**
Evidence: About 44 GW of gas-fired capacity on domestic gas plus 5.6 GW of nuclear at Barakah. Data centres used about 3 TWh of about 173 TWh in 2025.
Sources: [Barakah gives UAE head start powering AI](https://www.khaleejtimes.com/business/energy/barakah-nuclear-plant-give-uae-head-start-powering-ai-infrastructure), Khaleej Times, 2026; [UAE data centre power demand to double by 2030](https://www.woodmac.com/zh/press-releases/uae-data-centre-power-demand-to-double-by-2030-as-regulatory-gaps-constrain-clean-energy-procurement/), Wood Mackenzie, 2025.

**5. Compute — `s` — Ask: US government (licence conditions); Microsoft, OpenAI, Oracle — Confidence: low**
Evidence: About 360–400 MW of live capacity, most built by G42's Khazna, is Emirati-owned and under UAE law. But the US attached security conditions to how licensed compute is used, and US firms co-operate the largest clusters; Stargate UAE's first 200 MW was under construction in mid-2026 and does not count.
Sources: [Khazna coverage initiation](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/coverage-initiation-khazna-set-to-build-out-the-largest-ai-ready-hyperscale-facility-in-uae), S&P Global Market Intelligence, 2025; [OpenAI Stargate UAE](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-uae), Epoch AI, 2026.

**6. Cloud — `s` — Ask: Microsoft — Confidence: low-medium**
Evidence: Core42's sovereign public cloud runs on Azure under Core42's controls, and Abu Dhabi's government signed a multi-year deal to run a sovereign cloud handling over 11 million daily interactions on it. A domestic operator controls the bulk of public-sector workloads, which meets the reconciled `s` test; Microsoft still owns the platform. No market-share data exists.
Sources: [Sovereign public clouds whitepaper](https://news.microsoft.com/en-xm/2025/05/27/microsoft-and-core42-present-comprehensive-whitepaper-on-the-critical-role-of-sovereign-public-clouds-in-the-ai-era/), Microsoft, 2025; [Abu Dhabi government accelerates digital strategy](https://www.mediaoffice.abudhabi/en/technology/abu-dhabi-government-accelerates-digital-strategy-with-landmark-microsoft-g42-partnership/), Abu Dhabi Media Office, 2025.

**7. Data — `o` — Holder: the UAE state and its labs (TII, MBZUAI, G42) — Confidence: medium**
Evidence: Jais 2 (70B, December 2025) was trained on **600 billion Arabic tokens**, and government data sits on a UAE-controlled sovereign cloud. Arabic data is regional, but no single foreign actor gates it.
Sources: [Largest Arabic AI model Jais 2](https://www.khaleejtimes.com/uae/largest-arabic-ai-model-jais-2-what-it-can-do), Khaleej Times, 2025.

**8. Models — `o` — Holder: TII (Falcon), MBZUAI and G42 (Jais, K2) — Confidence: medium**
Evidence: TII released Falcon-H1 Arabic in January 2026; MBZUAI's K2 Horizon family runs up to 375B parameters; Counterpoint's H1 2026 sovereign-AI index ranked Falcon H1 first.
Sources: [Falcon-H1 Arabic](https://www.tii.ae/node/3961), TII, 2026; [K2 Horizon launch](https://zawya.com/en/press-release/companies-news/mbzuais-institute-of-foundation-models-launches-k2-horizon-the-worlds-largest-fully-open-ai-models-in-history-477351), Zawya, 2026.

**9. Applications — `r` — Ask: OpenAI, Microsoft — Confidence: medium**
Evidence: The UAE leads the world in AI adoption at 70.1% of the working-age population, but on Microsoft's telemetry of mostly US products. No domestic assistant with comparable reach was found.
Sources: [The state of global AI diffusion in 2026](https://blogs.microsoft.com/on-the-issues/2026/05/07/the-state-of-global-ai-diffusion-in-2026/), Microsoft, 2026.

### Brazil — `rrrosrosr` — 33

**1. Minerals — `r` — Ask: China — Confidence: medium (changed from `s`)**
Evidence: Brazil has the world's second-largest rare-earth reserves (21 Mt per USGS) but mined only 20 t in 2024. Its only producer, Serra Verde, ships concentrate to China (over 60% of exports in H1 2025) and was bought in 2026 by USA Rare Earth with a US-backed offtake. Brazil has no separation or magnet plants; niobium, which it refines, is not a core AI-chip input.
Sources: [Mineral Commodity Summaries 2025: Rare Earths](https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-rare-earths.pdf), USGS, 2025; [Serra Verde to boost output amid US deal](https://www.bloomberg.com/news/articles/2026-04-23/serra-verde-to-boost-output-of-scarce-rare-earths-amid-us-deal), Bloomberg, 2026; [Brazil's rare earths will not loosen China's magnet grip](https://www.scmp.com/news/china/article/3365504/brazils-rare-earths-will-not-loosen-chinas-magnet-grip-decade-researchers-say), SCMP, 2026.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: high**
Evidence: Brazil has no lithography or fab-equipment industry and has set aside building fabs, focusing on design, memory modules and packaging.
Sources: [Brazil paves new semiconductor path](https://semiengineering.com/brazil-paves-new-semiconductor-path), Semiconductor Engineering.

**3. Chips — `r` — Ask: Nvidia — Confidence: high**
Evidence: Domestic activity is back-end only (HT Micron packaging, memory modules); state-owned CEITEC designs chips but fabricates offshore. All GPUs are imported.
Sources: [Brazil's chip-making dream](https://revistapesquisa.fapesp.br/en/brazils-chip-making-dream/), Pesquisa FAPESP; [HT Micron lands BNDES funding](https://dealroom.co/news/156247-ht-micron-lands-16m-from-brazils-development-bank-for-memory-chips/), Dealroom.

**4. Energy — `o` — Holder: Brazil's grid (ONS, Eletrobras, private generators) — Confidence: medium-high**
Evidence: The grid is about 90% renewable and in surplus: curtailment averaged 13.7% of availability in January–August 2025. Transmission is the bottleneck — ONS has rejected data-centre connections in the Northeast and São Paulo — but that is domestic.
Sources: [Brazil energy curtailment](https://www.trade.gov/market-intelligence/brazil-energy-curtailment), US ITA, 2025; [ONS admite fila e recusa a novos pedidos de data centers](https://convergenciadigital.com.br/governo/ons-admite-fila-e-recusa-a-novos-pedidos-de-data-centers-no-nordeste-e-em-sao-paulo/), Convergência Digital.

**5. Compute — `s` — Ask: AWS, Microsoft — Confidence: medium**
Evidence: Brazil holds about 48% of Latin America's operating data-centre capacity, mostly foreign-operated on its soil (Microsoft committed R$14.7 billion, AWS R$10.1 billion). Domestic AI capacity is the upgraded Santos Dumont supercomputer plus Magalu and Claro GPU services; the larger PBIA supercomputer was postponed.
Sources: [Brasil lidera expansão de data centers](https://forbes.com.br/forbes-money/forbes-real-estate/2026/03/brasil-lidera-expansao-data-centers-america-latina-ia/), Forbes Brasil, 2026; [Data centers in Brazil](https://www.cetic.br/media/docs/publicacoes/6/en-us/20251209175206/iso-y17-n4-data_centers_in_brazil.pdf), CETIC.br, 2025; [Santos Dumont fourfold upgrade](https://atos.net/en/2025/press-release_2025_07_09/santos-dumont-lncc-supercomputer-receives-fourfold-upgrade-as-the-first-step-in-the-brazilian-artificial-intelligence-plan), Eviden/Atos, 2025.

**6. Cloud — `r` — Ask: AWS (then Microsoft, Google) — Confidence: medium-low (changed from `s`)**
Evidence: AWS alone is estimated at 40–48% of the market (weak secondary source), and all three US hyperscalers run São Paulo regions. Serpro and Telebras host classified government data, but the federal government is itself testing a sovereign cloud with Microsoft. Domestic providers do not reach the reconciled `s` threshold on available evidence.
Sources: [Brazil is learning achieving tech sovereignty is easier said than done](https://techpolicy.press/brazil-is-learning-achieving-tech-sovereignty-is-easier-said-than-done), TechPolicy.Press; [Cloud adoption in Brazil](https://pdpspectra.com/blog/brazil-cloud-aws-azure-gcp-sovereign-2026), PDP Spectra, 2026 (weak source; replace before publication).

**7. Data — `o` — Holder: the Brazilian state and Portuguese corpus builders (SoberanIA, Maritaca) — Confidence: medium-high**
Evidence: Portuguese is high-resource; SoberanIA's Soberano 1 used a curated all-Portuguese dataset of about 500 billion tokens. Public-sector data runs on state systems (Serpro).
Sources: [SoberanIA lança IA generativa em português](https://teletime.com.br/19/05/2026/soberania-lanca-ia-generativa-em-portugues-com-foco-no-setor-publico/), Teletime, 2026.

**8. Models — `s` — Ask: OpenAI; Meta and Qwen (open-weight bases) — Confidence: medium**
Evidence: Maritaca's Sabiá-4 is built by continued pre-training, and Soberano 1 (30B) has self-reported benchmarks only; Serpro says a from-scratch federal model awaits a supercomputer. Real but partial capability.
Sources: [Sabiá-4 technical report](https://arxiv.org/html/2603.10213v1), arXiv, 2026; [SoberanIA launch](https://teletime.com.br/19/05/2026/soberania-lanca-ia-generativa-em-portugues-com-foco-no-setor-publico/), Teletime, 2026.

**9. Applications — `r` — Ask: OpenAI; Meta (Meta AI in WhatsApp) — Confidence: high**
Evidence: Brazil is a top-three country for ChatGPT use at about 140 million messages a day, and 52% of smartphone users had talked to Meta AI on WhatsApp.
Sources: [Brazil's AI moment is here](https://openai.com/global-affairs/brazil-ai-moment-is-here), OpenAI, 2025; [Meta AI e ChatGPT](https://www.mobiletime.com.br/noticias/13/02/2025/meta-ai-chatgpt/), Mobile Time, 2025.

### Kenya — `rrrsrrsrr` — 11

**1. Minerals — `r` — Ask: China — Confidence: high**
Evidence: Mrima Hill holds 48.7 Mt at 4.4% TREO, but no mining licence has been issued; a US consortium was picked to develop it in November 2026. No production, no refining.
Sources: [Kenya picks US consortium for critical minerals project](https://www.timeslive.co.za/news/africa/2026-11-19-kenya-picks-us-consortium-for-critical-minerals-project/), TimesLive/Reuters, 2026; [Scramble on for Mrima Hill](https://www.zawya.com/en/economy/scramble-on-for-62bln-rare-earths-niobium-in-kenyas-mrima-hill-1249930), Zawya/Reuters.

**2. Chip tools — `r` — Ask: ASML; Synopsys and Cadence — Confidence: high**
Evidence: No fab-equipment, EDA or chip-IP industry. Absence-of-evidence call on an uncontested global structure.
Sources: [China revenue at risk as U.S. curbs slam EDA giants](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/), TrendForce, 2025.

**3. Chips — `r` — Ask: Nvidia — Confidence: high**
Evidence: No chip design, fabrication or packaging of note; all accelerators are imported. Absence-of-evidence call; no Kenya-specific source.
Sources: none Kenya-specific.

**4. Energy — `s` — Holder: KenGen (domestic); constraint is scale — Confidence: medium**
Evidence: About 90% of generation is renewable in a system of about 3.2–3.3 GW. President Ruto said switching on the planned Microsoft–G42 data centre would mean shutting off power to "half the country" — the grid cannot host one large AI site.
Sources: [Kenya 2024: Executive Summary](https://www.iea.org/reports/kenya-2024/executive-summary), IEA, 2024; [Energy shortfall scuppers Kenya's $1B Microsoft data center](https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center), Semafor, 2026.

**5. Compute — `r` — Ask: Microsoft, AWS (regions abroad) — Confidence: medium-high**
Evidence: The largest local operator, iXAfrica, had about 2.25 MW of IT load in use; no public GPU count exists. The $1 billion Microsoft–G42 Olkaria data centre missed its May 2026 target and stalled.
Sources: [RMB's investment in iXAfrica](https://itweb.africa/article/rmbs-investment-in-ixafrica-signals-faith-in-kenyan-dc-market-growth/DZQ58vV81eNMzXy2), ITWeb Africa, 2025; [Microsoft's $1 billion Kenya data center stalls](https://www.tomshardware.com/tech-industry/microsofts-1-billion-kenya-data-center-stalls-over-disagreements-on-power-capacity), Tom's Hardware, 2026.

**6. Cloud — `r` — Ask: AWS, Microsoft — Confidence: medium**
Evidence: No hyperscaler region operates in Kenya; Kenyan workloads are served from regions abroad. Safaricom's own data-centre capacity is about 9.1 MW; Oracle's Nairobi region is announced.
Sources: [Kenya market](https://baxtel.com/regions/kenya), Baxtel; [Kenya tag](https://www.datacenterdynamics.com/en/tags/kenya/), DatacenterDynamics.

**7. Data — `s` — Ask: Mozilla Foundation, Google, Lacuna Fund (foreign collectors and funders) — Confidence: medium**
Evidence: Kenya has legal control through the Data Protection Act 2019 and makes data a pillar of its 2025–2030 AI strategy. But Swahili data is thin: Common Voice Swahili has 1,064 hours, only 6,487 clips tagged Kenyan, and much of it is foreign-funded.
Sources: [Kenya AI Strategy 2025–2030](https://www.data4sdgs.org/sites/default/files/2025-06/Kenya_AI_Strategy_2025_2030.pdf), Government of Kenya, 2025; [Common Voice 25.0 Swahili](https://datacollective.mozillafoundation.org/datasets/cmn3ailbd008nmb07mjyu3xro), Mozilla Data Collective, 2026.

**8. Models — `r` — Ask: Meta (Llama); OpenAI — Confidence: medium-high**
Evidence: UlizaLlama, a Swahili maternal-health assistant, is a Llama 3 fine-tune serving 12,000–15,000 queries a day. No Kenyan foundation model exists.
Sources: [UlizaLlama demo](https://neurips.cc/virtual/2025/124945), NeurIPS, 2025; [AI chatbot for pregnancy](https://www.npr.org/2026/09/17/nx-s1-5962840/artificial-intelligence-ai-chatbot-pregnancy-maternal-health), NPR, 2026.

**9. Applications — `r` — Ask: OpenAI — Confidence: high**
Evidence: DataReportal ranked Kenya first globally for ChatGPT use in July 2025, with 42.1% of internet users aged 16+ using it in the past month.
Sources: [Kenyans top global rankings for ChatGPT use](https://www.businessdailyafrica.com/bd/corporate/technology/kenyans-top-global-rankings-for-chatgpt-use-5131796), Business Daily Africa, 2025.

## Ten calls where a reasonable reader would land elsewhere

**China's chips (`s`, not `o`).** This is the call the brief itself flags. Domestic accelerators are what Chinese AI now runs on — Nvidia's share is zero and Huawei expects about $12 billion in AI chip revenue ([Tom's Hardware](https://www.tomshardware.com/tech-industry/huawei-expects-12-billion-in-ai-chip-revenue-this-year-as-nvidias-china-market-share-hits-zero)) — which clears the "adequate, not frontier" bar for at least `s`. It stops short of `o` because HBM and advanced-node output still trace to Korean stockpiles and pre-control ASML tools, with a 73x HBM gap ([Epoch AI](https://epoch.ai/publications/huaweis-roadmap-to-2031)). Scoring `o` would lift China to 89.

**The EU countries' cloud, and the cloud rule behind it.** Germany and France are `r` because US hyperscalers hold about 70% of Europe ([Synergy](https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15)). The original India and Brazil notes scored `s` on the "foreign infrastructure on its soil and under its law" clause despite higher US shares; read literally, that clause would make every Frankfurt region shared and contradict rule 1. The reconciled threshold (domestic share of roughly a quarter, or a domestic operator running the bulk of public-sector workloads) moves India and Brazil to `r` and keeps Korea at `s`. France is the closest to flipping: SecNumCloud steers sensitive state workloads to French providers, and country-level share data would settle it.

**The UAE's compute (`s`, not `r`) and cloud (`s`, not `r`).** The UAE is the purest case of "who you have to ask": its chip access has been granted, conditioned on security assurances and reclassified within two years ([Al-Monitor/Reuters](https://www.al-monitor.com/originals/2026/07/us-makes-it-easier-export-nvidia-ai-chips-and-military-equipment-uae)). The compute is nonetheless Emirati-owned and already installed, so the chip dependence is scored once, in Chips; the US conditions on use keep Compute at `s` rather than `o`. Cloud is `s` because an Emirati operator (Core42) runs the government's sovereign cloud, though on Microsoft's platform. A reader who carries the chokepoint upward would score both `r`, dropping the UAE to 33.

**India's models (`o`, changed from `s`).** Sarvam's 105B and BharatGen's Param 2 are domestic, from-scratch foundation models ([TechCrunch](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/)), which matches the evidence behind the UAE's and Korea's `o`. The original note held India at `s` because use is unproven, but the UAE and Korea were scored `o` with equally unproven use. The reconciled rule scores capability in Models and use in Applications, where all three are `r`. A reader who wants Models to reflect use would score all three `s`.

**Mining without refining (India and Brazil now `r`).** Brazil has the second-largest rare-earth reserves but ships its concentrate to China, and its only producing mine is now US-owned ([Bloomberg](https://www.bloomberg.com/news/articles/2026-04-23/serra-verde-to-boost-output-of-scarce-rare-earths-amid-us-deal)). India does separate some oxide through IREL, which makes it the closer of the two, but China's 2025 licensing freeze cut India's magnet supply within months ([Business Standard](https://www.business-standard.com/economy/analysis/rare-earth-crisis-india-firms-hopeful-amid-global-panic-125060501099_1.html)) — exactly the brief's test for a gatekeeper. Restoring `s` would lift each by about 6 points.

**Chip tools: the US and Germany `s`, France `r`.** The US holds most EDA ([TrendForce](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/)) and Germany supplies irreplaceable optics and lasers to ASML ([IGCC](https://ucigcc.org/wp-content/uploads/2022/12/kleinhans-working-paper_-IGCC-2022-1.pdf)), so each holds part of the chokepoint and has leverage back. France holds no piece of it, and the US EDA gatekeeper is not inside the EU, so the bloc rule does not rescue it. A reader applying the EU rule more generously would give France `s` (back to 44); a strict reader of rule 3 would give the US `r`, tying it lower with China.

**Taiwan's chips (`s`, not `o`).** TSMC makes about 70% of the world's foundry output ([TrendForce](https://www.trendforce.com/presscenter/news/20260312-12965.html)), so `o` feels natural, and it would show the asymmetry more vividly (Taiwan to 28). The rubric asks whether the country can supply its own AI, and Taiwan's data centres run on Nvidia designs with Korean HBM. Taiwan is the "who" for everyone else's chips without owning its own.

**South Korea's applications (`r`, changed from `s`).** ChatGPT holds about 90% of Korean AI-app users ([Money Today](https://www.mt.co.kr/index.php/en/tech/2026/10/06/2026100609523398124)). The original `s` rested on Naver's dominant search engine adding an AI tab, but Germany's DeepL — a domestic AI tool used by about one in five AI users — did not earn Germany an `s`, and neither did France's Le Chat. Applying one rule puts Korea at `r`; a Naver AI usage figure could reverse it.

**Germany's and Kenya's energy (`s`).** Germany generates most of its own power, but it imports fuel and electricity from several neighbours ([SMARD](https://www.smard.de/page/en/topic-article/217400/219038)); the US, India and Brazil all face grid queues of their own and stay `o`, so the queue alone cannot be the reason. Kenya's `s` is about scale: its head of state said one 100 MW site would black out half the country ([Semafor](https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center)). A reader focused on domestic control would score both `o`.

**China above the United States (83 vs 78).** This is the counter-intuitive result. It comes entirely from Minerals, where the rubric weights refining that China holds and the US rents ([USGS](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf)). Moving US Chip tools to `o`, or China's Compute to `s`, ties them. The defensible framing is that the poles are near-equal with mirror-image gaps: the US rents the ground, China rents the tools.

## The essay's three claims against the real data

**"Nobody holds all nine layers" — confirmed, and more strongly than the illustration suggests.** The best stack in the set, China's, owns seven; the US owns six. More striking, **no country owns Chip tools or Chips**: every one of the ten asks ASML, and every one asks someone abroad for some part of its chips. The illustrative "High" profile in `src/data/stackStory.js` (`srooooooo`) shows a country owning Chips and Chip tools; no real country does, so that illustration overstates the ceiling.

**"Most countries keep their rules and data but rent the machinery" — half right.** Data is owned in **8 of 10** countries (Taiwan and Kenya are `s`), and the machinery at the bottom is rented: Chip tools in 8 of 10, Chips in 6, Minerals in 9. But the claim misses the top. **Applications are rented in 8 of 10**, and four countries that own their models (France, South Korea, India, the UAE) still rent the assistant their people use. The illustrative profiles in the figure give `o` for Applications to the Low and Middle stacks (`rrrsrrsro`, `rrrsrsoso`), which the real data contradicts: no country outside the two poles owns its applications. A more accurate line would be that countries keep their data, increasingly build their own models, and rent both the chips beneath and the assistants on top.

**"The spread from lowest to highest is wide" — confirmed, with a crowded middle.** Scores run from **11 (Kenya) to 83 (China)**, a 72-point range. But six countries sit between 33 and 44, so the figure will show two poles, one floor and a dense middle, not a smooth ladder. Germany and Brazil score the same (33), as do France and India (39) and South Korea and the UAE (44), which is itself a point worth making: very different economies end up asking the same handful of firms.

## Conclusion

The reconciliation matters more than any single call. Applied loosely, the "foreign infrastructure on its soil" clause and the "real but partial" clause can lift almost any layer to shared, which is how four countries (France, India, the UAE and Brazil) originally landed on an identical 44 by different readings of the same rubric. Applied with one threshold per layer, the middle of the ranking spreads out and the pattern becomes legible: the layers that matter most for leverage — tools, chips, cloud, apps — resolve to a short list of names. ASML appears in every country's Chip tools; Nvidia in eight countries' Chips; AWS, Microsoft or Google in eight countries' Cloud; OpenAI in eight countries' Applications. "Who you have to ask" turns out to be a handful of firms, almost all of them American, plus China for minerals and the Netherlands for lithography.

That concentration is the essay's strongest material, and it argues for one change in framing. The illustrative stacks treat the top of the stack as the part countries keep; the real data shows the top is as rented as the bottom. The sovereignty that countries actually hold is in the middle — power, data and, increasingly, models — squeezed between a hardware chain and a consumer layer that both route through the same few gatekeepers. Before publication, verify the snippet-sourced figures (especially Epoch's compute shares, India's and Brazil's cloud shares, and the UAE's licence expiry), since four of the ten hard calls turn on them.

## Figure data

Ready to paste into `src/data/stackStory.js`. States run Minerals → Applications. The `ask` array gives, for each of the nine layers, who the country has to ask (for `o` layers, the main domestic holder). The figure computes and sorts scores itself; listed here in ascending score for readability.

```js
export const COUNTRIES = [
  {
    name: 'Kenya',
    states: profile('rrrsrrsrr'), // 11
    ask: ['China', 'ASML', 'Nvidia', 'KenGen', 'Microsoft', 'AWS', 'Mozilla Foundation', 'Meta', 'OpenAI'],
  },
  {
    name: 'Taiwan',
    states: profile('rrsssrsrr'), // 22
    ask: ['China', 'ASML', 'Nvidia', 'LNG suppliers', 'Nvidia', 'AWS', 'Google', 'Meta', 'OpenAI'],
  },
  {
    name: 'Germany',
    states: profile('rsrssrosr'), // 33
    ask: ['China', 'ASML', 'Nvidia', 'EU neighbours', 'US hyperscalers', 'AWS', 'German institutions', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'Brazil',
    states: profile('rrrosrosr'), // 33
    ask: ['China', 'ASML', 'Nvidia', 'Brazilian grid', 'AWS', 'AWS', 'Brazilian state', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'France',
    states: profile('rrrosroor'), // 39
    ask: ['China', 'Synopsys', 'Nvidia', 'EDF', 'US hyperscalers', 'AWS', 'French institutions', 'Mistral AI', 'OpenAI'],
  },
  {
    name: 'India',
    states: profile('rrrosroor'), // 39
    ask: ['China', 'ASML', 'Nvidia', 'Indian grid', 'Nvidia', 'AWS', 'MeitY', 'Sarvam AI', 'OpenAI'],
  },
  {
    name: 'South Korea',
    states: profile('rrssssoor'), // 44
    ask: ['China', 'ASML', 'Nvidia', 'LNG suppliers', 'Nvidia', 'AWS', 'Naver', 'LG AI Research', 'OpenAI'],
  },
  {
    name: 'United Arab Emirates',
    states: profile('rrrossoor'), // 44
    ask: ['China', 'ASML', 'US government', 'ADNOC', 'US government', 'Microsoft', 'TII', 'TII', 'OpenAI'],
  },
  {
    name: 'United States',
    states: profile('rssoooooo'), // 78
    ask: ['China', 'ASML', 'TSMC', 'US grid', 'US hyperscalers', 'AWS', 'US platforms', 'OpenAI', 'OpenAI'],
  },
  {
    name: 'China',
    states: profile('orsoooooo'), // 83
    ask: ['Chinese state refiners', 'ASML', 'SK Hynix', 'State Grid', 'Alibaba', 'Alibaba Cloud', 'Chinese state', 'DeepSeek', 'ByteDance'],
  },
];
```

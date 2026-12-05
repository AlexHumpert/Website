# AI sovereignty scores: United States and China (as of December 2026)

As-of note: these notes use the most recent full-year data (2025), plus 2026 data where a reliable 2026 figure exists. Announced capacity that is not built yet is labelled and does not count toward the score.

| Country | Code (Minerals→Applications) | Points /18 | Score /100 | One-line verdict |
|---|---|---|---|---|
| United States | `rssoooooo` | 14 | 78 | Owns everything from the power plant up, but asks China for minerals, ASML for EUV and TSMC for packaging |
| China | `orsoooooo` | 15 | 83 | Owns the ground and the top of the stack, but still asks ASML and US EDA vendors for the tools to make chips |

Note: China scores slightly above the US on this rubric. This comes from the minerals layer, where the rubric weights refining and China holds it while the US rents it. See the hard calls below; two close calls on either side would tie or flip the result.

---

## Q1. United States: state of each layer, and who it has to ask

### Takeaway
The US holds every layer from Energy up to Applications outright. It shares Chip tools (ASML and EUV) and Chips (TSMC/Taiwan for leading-edge fabrication and all CoWoS packaging; SK Hynix for most HBM). It rents Minerals from China, which controls about 99% of primary gallium and 85–90% of rare-earth refining.

### Cited Findings

**1. Minerals: `r`. Who to ask: China. Confidence: high**
- Evidence: USGS's 2026 summary puts China at 99% of world primary (low-purity) gallium production. The US has 100% net import reliance for gallium and about 50% for germanium; China supplied 41% of US germanium imports in 2021–24. China also refines more than 90% of magnet rare earths (IEA), or about 84–85% by 2025 estimates. MP Materials' Mountain Pass is the only large US rare-earth mine, producing about 51,000 t of concentrate in 2025, and heavy-rare-earth separation there is still being built.
- Recent shift: China's unwrought gallium exports fell 94% in 2025 from 2024. China's direct share of US gallium imports is now below 5% (down from about 38% in 2022), but the supply is rerouted rather than replaced. China's ban on gallium and germanium exports to the US is suspended only until 27 January 2027.
- Sources:
  - USGS, *Mineral Commodity Summaries 2026: Gallium*, 2026 — https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf
  - USGS, *Mineral Commodity Summaries 2026: Germanium*, 2026 — https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-germanium.pdf
  - IEA, *Rare earth elements: executive summary*, 2025/26 — https://www.iea.org/reports/rare-earth-elements/executive-summary
  - Also used: CSIS, "The U.S.-China Trade Truce Has Not Solved the Gallium Problem", 2026 — https://www.csis.org/analysis/us-china-trade-truce-has-not-solved-gallium-problem (search snippet only; the page returned 403); S&P Global on MP Materials output — https://www.spglobal.com/energy/en/news-research/blog/metals/033126-rare-earths-unpacked-5-things-to-know-about-global-supply-chain-shakeup; BOFIT Weekly 32/2026 (84% refining share) — https://www.bofit.fi/en/monitoring/weekly/2026/vw202632_2/

**2. Chip tools: `s`. Who to ask: ASML (Netherlands). Confidence: medium (hard call)**
- Evidence: Synopsys and Cadence hold 31% and 30% of the global EDA market, and Siemens (Germany) holds 13% (TrendForce, 2024 data). That puts chip design software mostly in US hands. US firms also hold large shares of deposition, etch and inspection (Applied Materials, Lam, KLA), but I did not retrieve a sourced 2025 share figure for them. All EUV lithography, which every leading-edge node needs, comes from one Dutch firm, ASML. Arm core IP is UK-based and SoftBank-owned (Japan).
- Sources:
  - TrendForce, "China revenue at risk as U.S. curbs slam EDA giants", 2025 — https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/

**3. Chips: `s`. Who to ask: TSMC (Taiwan); SK Hynix and Samsung (South Korea) for HBM. Confidence: medium (hard call)**
- Evidence: US firms design nearly all leading AI accelerators (Nvidia, AMD, Google TPU). TSMC's Arizona Fab 21 has made Blackwell wafers on 4NP since October 2025 and has since moved to volume output. However, all of TSMC's CoWoS packaging is in Taiwan, so every Arizona Blackwell die is shipped back for assembly. Amkor's Arizona packaging plant is not due to start production until early 2028 (announced, does not count).
- HBM: SK Hynix held 57–62% of HBM in Q2–Q3 2025 and Samsung about 17–22%. US-based Micron held about 21%.
- Intel: Intel 18A entered production at Fab 52 in Arizona in late 2025, but at sub-margin yields, and I found no named external AI-accelerator customer.
- Sources:
  - Tom's Hardware, "Nvidia and Intel tout chips built in America, but every Arizona-made Blackwell die is still packaged in Taiwan", 2026 — https://www.tomshardware.com/tech-industry/nvidia-and-intel-tout-chips-built-in-america-but-every-arizona-made-blackwell-die-is-still-packaged-in-taiwan
  - Counterpoint Research, "2025 Q2 HBM market shipments share", 2025 — https://counterpointresearch.com/cn/insights/2025-q2-hbm-market-shipments-share
  - Nvidia blog, "NVIDIA and TSMC celebrate first NVIDIA Blackwell wafer produced in the US", 2025 — https://blogs.nvidia.com/blog/tsmc-blackwell-manufacturing/

**4. Energy: `o`. Holder: US utilities and generators (domestic gas, nuclear and renewables). Confidence: high on control, medium on adequacy**
- Evidence: The US was the largest data-centre electricity consumer in 2024, at about 45% of global data-centre consumption (IEA). The binding constraint is domestic, not foreign. Grid connection queues can stretch to years; in northern Virginia, the wait for a grid connection can reach a decade. Developers are working around it with on-site gas, with about 180 GW of gas capacity planned to serve data centres directly (S&P Global). No foreign actor can cut this layer off.
- Sources:
  - IEA, *Energy and AI: executive summary*, 2025 — https://www.iea.org/reports/energy-and-ai/executive-summary
  - IEA, "Data centre electricity use surged in 2025, even with tightening bottlenecks…", 2026 — https://www.iea.org/news/data-centre-electricity-use-surged-in-2025-even-with-tightening-bottlenecks-driving-a-scramble-for-solutions
  - S&P Global, "AI boom set to double data center power demand by 2030: IEA", 2026 — https://www.spglobal.com/energy/en/news-research/latest-news/electric-power/111926-ai-boom-set-to-double-data-center-power-demand-by-2030-iea

**5. Compute: `o`. Holder: US hyperscalers (Microsoft, Google, Amazon, Meta, Oracle) and neoclouds. Confidence: high**
- Evidence: Epoch AI's customs-based estimates credit the US with about 72% of the world's AI chip compute delivered since 2022, up from 57.5% in Q3 2023. The US took about 78% of new compute in H1 2026. Epoch also estimates that over 70% of global AI compute is owned by five US hyperscalers. Note: I could not reach Epoch's own page and relied on secondary reports of its data.
- Sources:
  - Epoch AI, *Geopolitics of AI* / AI Chip Owners Explorer, 2026 — https://epoch.ai/topics/geopolitics ; https://epoch.ai/latest/introducing-the-ai-chip-owners-explorer
  - Dealroom, "US holds 72% of global AI compute, EU trails at 5%", 2026 — https://dealroom.co/news/167570-us-holds-72-of-global-ai-compute-eu-trails-at-5

**6. Cloud: `o`. Holder: AWS, Microsoft Azure, Google Cloud. Confidence: high**
- Evidence: In Q3 2026, Amazon held 26%, Microsoft 19% and Google 16% of a global cloud infrastructure market of about $168 billion (Synergy). That is 61% for three US firms, and US neoclouds such as CoreWeave are growing fastest. The US is the "who" for most other countries at this layer.
- Sources:
  - Synergy Research / TechInsights, "Cloud Infrastructure Services Market: Q3 2026 Update", 2026 — https://techinsights.com/blog/global-cloud-market-q3-2026-growth

**7. Data: `o`. Holder: US platforms, publishers and federal open data; legal right to train is settled in practice (fair use). Confidence: medium**
- Evidence: Two June 2025 federal rulings found that training LLMs on lawfully acquired books is fair use: *Bartz v. Anthropic* (Alsup J.) and *Kadrey v. Meta* (Chhabria J.). This gives US developers a working legal right to train on domestic text, though both are district-level rulings and the judges split on market harm. English is about half of web content (commentary cited by The Next Web), so national-language data is abundant.
- Sources:
  - Skadden, "Fair Use and AI Training: Two Recent Decisions Highlight the Complexity of This Issue", 2025 — https://www.skadden.com/insights/publications/2025/07/fair-use-and-ai-training
  - The Next Web, "China Chinese-language AI training data shortage", 2026 — https://thenextweb.com/news/china-chinese-language-ai-training-data-shortage

**8. Models: `o`. Holder: OpenAI, Google DeepMind, Anthropic, Meta, xAI. Confidence: high**
- Evidence: US organisations produced 50 notable models in 2025, against China's 30 (Stanford AI Index 2026). The top US model led on benchmarks by 2.7% as of March 2026, and top US Arena scores were 1,503 against 1,464 for the top Chinese model. US private AI investment was $285.9 billion in 2025.
- Sources:
  - Stanford HAI, *AI Index Report 2026*, 2026 — https://hai.stanford.edu/ai-index/2026-ai-index-report
  - The Next Web, "Stanford AI Index 2026: China–US performance gap", 2026 — https://thenextweb.com/news/stanford-ai-index-2026-china-us-performance-gap

**9. Applications: `o`. Holder: OpenAI (ChatGPT), Google (Gemini), Microsoft (Copilot), Anthropic, Meta. Confidence: high**
- Evidence: Leading US assistants are domestic products, and the US is the dominant AI app supplier for most non-Chinese markets. Same Stanford AI Index source as Models. I did not retrieve a sourced 2026 US user-share figure (see Gaps).
- Sources:
  - Stanford HAI, *AI Index Report 2026*, 2026 — https://hai.stanford.edu/ai-index/2026-ai-index-report

### Inferences
- **Code `rssoooooo`.** The US dependence sits entirely at the bottom three layers, and two of the three dependencies are on close allies: ASML/Netherlands and TSMC/Taiwan. The minerals dependence is on the strategic rival, China.
- **Leverage cuts both ways at Chip tools.** ASML's EUV source is made by its US subsidiary Cymer, and US export rules (FDPR) bind ASML. So "asking ASML" is not the same as asking an independent gatekeeper. That leverage is why Chip tools is `s` rather than `r`. (The Cymer detail is from general knowledge; I did not source it this session.)
- **Energy is a self-imposed constraint, not a dependence.** The grid bottleneck is real and slows growth, but it is domestic. Under the rubric ("who you have to ask") it is `o`.

### Gaps
- I did not get a sourced 2025 share for Applied Materials, Lam and KLA in global wafer-fab equipment. SEMI or TechInsights would be the place to check.
- I found no figure for the share of US AI accelerator output fabricated or packaged domestically in 2026.
- No sourced 2026 figure for US assistant usage (ChatGPT weekly users, etc.) was retrieved.
- High-purity quartz is not covered. Spruce Pine, North Carolina is widely cited as the dominant source, which would favour the US, but it was not sourced here.
- I found no confirmed named external customer for Intel 18A for AI accelerators.

---

## Q2. China: state of each layer, and who it has to ask

### Takeaway
China holds Minerals, Energy, Compute, Cloud, Data, Models and Applications at home. It shares Chips: Huawei Ascend is deployed at scale, but HBM is the binding constraint and comes from stockpiled Korean supply plus small CXMT output. It rents Chip tools: lithography is less than 5% localised and ASML is the gatekeeper, and US EDA vendors hold about 80% of China's EDA market.

### Cited Findings

**1. Minerals: `o`. Holder: Chinese state-backed refiners (e.g. China Northern Rare Earth, Chinalco). Confidence: high**
- Evidence: China produces 99% of the world's primary gallium (USGS 2026) and is the leading producer and exporter of germanium metal. It accounts for about 60% of mined magnet rare earths and more than 90% of their refining (IEA), and about 95% of magnet production. China has used this position as leverage, with heavy-rare-earth export controls in April and October 2025 that were suspended for one year in November 2025.
- Minor dependence: some heavy-rare-earth feedstock comes from Myanmar, but refining stays in China.
- Sources:
  - USGS, *Mineral Commodity Summaries 2026: Gallium*, 2026 — https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf
  - IEA, "With new export controls on critical minerals, supply concentration risks become reality", 2025 — https://www.iea.org/commentaries/with-new-export-controls-on-critical-minerals-supply-concentration-risks-become-reality
  - IEA, *Rare earth elements: executive summary*, 2025/26 — https://www.iea.org/reports/rare-earth-elements/executive-summary

**2. Chip tools: `r`. Who to ask: ASML (Netherlands), plus Synopsys and Cadence (US) for EDA. Confidence: medium-high (hard call)**
- Evidence: Estimates of China's domestic share of fab equipment purchases in 2025 vary: 35% per China's industry association (CSIA, via TrendForce) and 23.2% per Yole. Etch and deposition exceed 40% localisation.
- Lithography is the chokepoint. It is less than 5% localised (Yole). SMEE's most advanced scanner in production is a 90 nm-class ArF tool, and its 28 nm immersion tool is still in verification. China has no EUV access.
- EDA: Synopsys, Cadence and Siemens held about 80–82% of China's EDA market in 2024 (Morgan Stanley via TrendForce), with domestic firms such as Empyrean under 10%. The US briefly cut off EDA sales from May to July 2025, which shows a one-country gatekeeper exists.
- Announced, not counted: a 70% localisation target for mature-node tools by 2027.
- Sources:
  - TrendForce, "China's domestic chip equipment adoption beats 2025 target at 35%, led by Naura, AMEC", Jan 2026 — https://www.trendforce.com/news/2026/01/12/news-chinas-domestic-chip-equipment-adoption-beats-2025-target-at-35-led-by-naura-amec/
  - Yole Group, *Mainland China Semiconductor Equipment Industry 2026*, 2026 — https://www.yolegroup.com/product/report/mainland-china-semiconductor-equipment-industry-2026/
  - Caixin, "US lifts export ban on chip design software to China amid trade thaw", 2025 — https://www.caixinglobal.com/2025-07-03/us-lifts-export-ban-on-chip-design-software-to-china-amid-trade-thaw-102337708.html
  - Also used: CSET, "Inside Beijing's chipmaking offensive, one year on" — https://cset.georgetown.edu/article/inside-beijings-chipmaking-offensive-one-year-on/

**3. Chips: `s`. Who to ask: SK Hynix and Samsung (South Korea) for HBM, and ASML-dependent capacity at SMIC. Domestic holders: Huawei (Ascend), SMIC, Cambricon, CXMT. Confidence: medium (hard call)**
- Evidence: Huawei expects about $12 billion in AI chip revenue in 2026, up from $7.5 billion in 2025, on orders from Alibaba, ByteDance and Tencent. Nvidia's CEO says its share of China's AI accelerator market has fallen to zero, and Nvidia's FY2026 10-K says it is "effectively foreclosed" from China's data-centre market. That makes domestic accelerators the de facto supply.
- Constraints: Epoch AI projects Huawei will produce less than 4% as much AI compute as Nvidia in 2026, even after counting stockpiled foreign HBM. Epoch puts the usable-HBM gap at 73x in 2026.
- CXMT HBM: CXMT began small-scale HBM3E production only in August 2026. The Ascend 950PR uses Huawei's in-house HiBL memory, developed with CXMT.
- Imports: Beijing has largely blocked H200 imports. Limited shipments through Hong Kong began in August 2026, about 10,000 chips each to Tencent and ByteDance.
- Sources:
  - Tom's Hardware, "Huawei expects $12 billion in AI chip revenue this year as Nvidia's China market share hits zero", May 2026 — https://www.tomshardware.com/tech-industry/huawei-expects-12-billion-in-ai-chip-revenue-this-year-as-nvidias-china-market-share-hits-zero
  - Epoch AI, "Huawei's roadmap to 2031", 2026 — https://epoch.ai/publications/huaweis-roadmap-to-2031
  - SCMP, "Nvidia ships first H200s to China…", Aug 2026 — https://www.scmp.com/tech/big-tech/article/3365383/nvidia-ships-first-h200s-china-forecasts-no-data-centre-computing-revenue

**4. Energy: `o`. Holder: State Grid, China Southern Grid, state generators. Confidence: high**
- Evidence: China added about 445 GW of generating capacity in the first 11 months of 2025, reaching about 3.99 TW installed, up 19.2% year on year. Wind and solar reached 1,760 GW. Power consumption topped 10 trillion kWh for the first time in 2025.
- Data centres: China used about 25% of global data-centre electricity in 2024 (IEA). Reported data-centre power prices are about 3 US cents per kWh, roughly a third of US prices. The fuel base is domestic coal and renewables.
- Sources:
  - SCMP, "AI boom needs electricity: Western grids are strained, China's power…", 2025/26 — https://www.scmp.com/economy/china-economy/article/3339668/ai-boom-needs-electricity-western-grids-are-strained-power-chinas-power
  - S&P Global, "China's 2025 power consumption tops 10 trillion kWh for first time: NEA", Jan 2026 — https://www.spglobal.com/energy/en/news-research/latest-news/energy-transition/011926-chinas-2025-power-consumption-tops-10-trillion-kwh-for-first-time-nea
  - IEA, *Energy and AI: executive summary*, 2025 — https://www.iea.org/reports/energy-and-ai/executive-summary

**5. Compute: `o`. Holder: Alibaba, ByteDance, Tencent, Baidu, state and telecom data centres. Confidence: medium (hard call)**
- Evidence: Epoch estimates China holds about 9.6% of world AI chip compute delivered since 2022. That share is falling, but absolute capacity is still rising, to about 2.6 million H100-equivalents. The installed base is Chinese-owned, on Chinese soil and under Chinese law, and new builds increasingly run on domestic chips (e.g. Zhipu's reported 1 GW facility on non-Nvidia chips). Military and classified compute is likely undercounted.
- Sources:
  - Epoch AI, *Geopolitics of AI* / AI Chip Owners Explorer, 2026 — https://epoch.ai/topics/geopolitics
  - Crypto Briefing (reporting Epoch data), "US has acquired 72% of the world's AI compute since 2022", 2026 — https://cryptobriefing.com/us-dominates-global-ai-compute-share/
  - BGR, "Nvidia finally breaks back into the Chinese market, but there's a catch", 2026 — https://www.bgr.com/2250274/china-drops-nvidia-ban-small-shipments/

**6. Cloud: `o`. Holder: Alibaba Cloud, Huawei Cloud, Tencent Cloud (and ByteDance's Volcano Engine for AI cloud). Confidence: high**
- Evidence: In Q4 2025, Alibaba Cloud held 37% of China's $14.7 billion quarterly cloud infrastructure market, Huawei 17% and Tencent about 10% (Omdia). In the AI-cloud segment in H1 2025, Alibaba held 35.8% and Volcano Engine 14.8%. Foreign hyperscalers are marginal and can operate only through local partners.
- Sources:
  - Omdia, "Mainland China cloud infrastructure spending rises 26% in Q4 2025…", Apr 2026 — https://omdia.tech.informa.com/pr/2026/apr/mainland-china-cloud-infrastructure-spending-rises-26percent-in-q4-2025-driven-by-ai-and-agent-growth
  - SCMP, "Alibaba holds wide lead over rivals ByteDance, Huawei, Tencent in China's AI cloud market", 2025 — https://www.scmp.com/tech/big-tech/article/3325034/alibaba-holds-wide-lead-over-rivals-bytedance-huawei-tencent-chinas-ai-cloud-market

**7. Data: `o`. Holder: the state (National Data Administration) and domestic platforms. Confidence: medium**
- Evidence: The National Data Administration reports about 120,000 "high-quality datasets" built by mid-2026. Chinese-language data makes up more than 60% of training data for most domestic models, and up to 80% for some (Xinhua, Aug 2025). The state controls public data and its licensing.
- Weakness: Chinese is only about 1.3% of global web content, so raw web text is thin. The state dataset programme is the response.
- Sources:
  - Xinhua, "国内多数AI模型训练使用的中文数据占比已超60%", Aug 2025 — https://www.news.cn/tech/20250821/ae337c0865a242429477ebd658e33565/c.html
  - Hunan Today / Xinhua, "China builds around 120,000 high-quality datasets", Jul 2026 — https://www.hunantoday.cn/news/xhn/202607/33206745.html
  - The Next Web, "China Chinese-language AI training data shortage", 2026 — https://thenextweb.com/news/china-chinese-language-ai-training-data-shortage

**8. Models: `o`. Holder: DeepSeek, Alibaba (Qwen), ByteDance (Doubao/Seed), Moonshot, Zhipu, MiniMax. Confidence: high**
- Evidence: Chinese organisations produced 30 notable models in 2025, double the 15 in 2024. Stanford calls the US–China performance gap "effectively closed": 2.7% in March 2026, with the lead changing hands several times since early 2025. These models are trained by domestic organisations, increasingly on domestic chips.
- Sources:
  - Stanford HAI, *AI Index Report 2026*, 2026 — https://hai.stanford.edu/ai-index/2026-ai-index-report

**9. Applications: `o`. Holder: ByteDance (Doubao), Alibaba (Qwen), DeepSeek, Tencent (Yuanbao). Confidence: high**
- Evidence: China's AI-native apps reached 499 million monthly active users by May 2026, up 85% year on year (QuestMobile). The leaders were Doubao at 382 million, Qwen at 167 million and DeepSeek at 130 million. Foreign assistants (ChatGPT, Claude, Gemini) are not officially available on the mainland.
- Sources:
  - TechNode, "QuestMobile: China's AI-native apps reach 499 million monthly active users", Jul 2026 — https://technode.com/2026/07/14/questmobile-chinas-ai-native-apps-reach-499-million-monthly-active-users/
  - Sina Finance, QuestMobile Q1 2026 data, Apr 2026 — https://finance.sina.com.cn/tech/roll/2026-04-21/doc-inhvfyth6884808.shtml

### Inferences
- **Code `orsoooooo`.** China's only rented layer is Chip tools, and specifically lithography and leading-edge EDA. That one layer caps the Chips layer above it: under Rule 3 it is why Chips is `s` and not `o`.
- **The essay's China example works.** Rule 2's example, "Chinese accelerators that are behind Nvidia but deployed at scale", is borne out. With Nvidia at roughly zero share and Huawei at about $12 billion in revenue, domestic chips are what Chinese AI actually runs on, so the layer is at least `s`. It is not `o`, because HBM and advanced-node capacity still trace back to Korean memory stockpiles and ASML DUV tools bought before the controls.

### Gaps
- No precise China grid reserve-margin or data-centre interconnection-wait figure was found.
- There is no reliable public figure for the share of China's installed AI compute that runs on domestic vs. Nvidia chips. Epoch's estimates are customs-based and have wide error bars.
- No 2026 data on China's EDA market shares; the latest is 2024.
- The size of China's stockpile of Korean HBM and pre-control ASML DUV tools is not public.
- High-purity quartz is not covered (China has domestic production, but the highest-purity crucible quartz has historically come from Spruce Pine, US). Not sourced here.

---

## Q3. Hard calls and check against the essay's claims

### Takeaway
Four of the eighteen calls are close: US Chip tools, US Chips, China Chips and China Compute. The rubric puts China (83) narrowly above the US (78). That is defensible but counter-intuitive, and the essay should either explain it or accept that the two are effectively tied.

### Cited Findings
- **US Chip tools, `s` vs `r`.** EUV comes only from ASML ([TrendForce](https://www.trendforce.com/news/2025/06/02/news-china-revenue-at-risk-as-u-s-curbs-slam-eda-giants-impact-on-synopsys-cadence-and-more/) for the EDA side). A strict reading of Rule 3 says `r`. I chose `s` because the US holds about 60% of global EDA and most non-lithography tools, and because US export law binds ASML. An argument for `o` exists (US leverage over ASML), but the rubric judges by who you have to ask.
- **US Chips, `s` vs `r`.** All CoWoS packaging is in Taiwan, and every Arizona Blackwell die returns there ([Tom's Hardware](https://www.tomshardware.com/tech-industry/nvidia-and-intel-tout-chips-built-in-america-but-every-arizona-made-blackwell-die-is-still-packaged-in-taiwan)). A strict chokepoint reading gives `r` (TSMC). I chose `s` because the US has real partial capability: design leadership, Arizona fabrication in volume, Micron's 21% HBM share ([Counterpoint](https://counterpointresearch.com/cn/insights/2025-q2-hbm-market-shipments-share)) and Intel 18A.
- **China Chips, `s` vs `o`.** Domestic chips are deployed at scale ([Tom's Hardware](https://www.tomshardware.com/tech-industry/huawei-expects-12-billion-in-ai-chip-revenue-this-year-as-nvidias-china-market-share-hits-zero)), but HBM output is constrained (a 73x gap per [Epoch](https://epoch.ai/publications/huaweis-roadmap-to-2031)). I scored `s`.
- **China Compute, `o` vs `s`.** Only about 10% of global AI compute is in China ([Crypto Briefing on Epoch data](https://cryptobriefing.com/us-dominates-global-ai-compute-share/)), and much of the installed base is Nvidia. I scored `o` because the bar is "adequate" and the capacity is domestically owned and controlled; the chip dependence is already counted in Chips.
- **US Minerals, `r`.** This is less close than it looks. Direct Chinese gallium imports into the US are now below 5%, but the global primary supply is 99% Chinese ([USGS](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-gallium.pdf)), so one country remains the gatekeeper.

### Inferences
- **Sensitivity of the ranking.** Moving US Chip tools to `o`, or China Compute to `s`, makes the two tie at 15 or 14. Moving US Chips to `r` drops the US to 13 (72). The ranking of the two poles is therefore not robust; the essay should present them as near-equal with mirror-image gaps. The US rents the ground (minerals) and China rents the tools.
- **"Nobody holds all nine layers."** Borne out: the US misses 3 layers and China misses 2.
- **"Most countries keep their rules and data but rent the machinery."** Partly borne out. China is the counter-example: it rents only the chip tools, not the machinery as a whole. The US rents no machinery above the fab.
- **"The spread is wide."** Not testable from two countries. Both sit at the top (78–83), so the low end must come from the other eight countries.

### Gaps
- The rubric does not say how to treat a dependence on a treaty ally that the country itself has legal leverage over (US over ASML via FDPR). This decides US Chip tools and should be settled consistently across all ten countries.
- Data for late 2026 (Q4) was not available. Most layer data is full-year 2025 plus mid-2026 snapshots.

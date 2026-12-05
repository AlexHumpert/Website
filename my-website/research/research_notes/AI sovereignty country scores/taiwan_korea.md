# AI sovereignty scores: Taiwan and South Korea (as of December 2026)

As-of note: most recent full year is 2025 (2024 for Korean cloud shares, the latest IDC release). Announced but unbuilt capacity is listed separately and not counted.

| Country | Code (bottom→top) | Score | One-line verdict |
|---|---|---|---|
| Taiwan | `rrsssrsrr` | 22 | Makes the world's AI chips, but rents the minerals, tools, cloud, models and apps around them |
| South Korea | `rrsssssos` | 50 | Owns its language and its models, shares memory, power and cloud, rents tools and minerals |

Score = (2×o + 1×s) / 18 × 100. Korea alternative if Applications were `r`: `rrsssssor` = 44. Taiwan alternative if Chips were `o`: `rrossrsrr` = 28.

## Taiwan: layer by layer

### Takeaway
Taiwan holds the fab and packaging step that everyone else depends on, but almost nothing else at home: rare earths come from China, tools from ASML and US EDA vendors, energy is ~97% imported, cloud is US hyperscalers, its "sovereign" models are fine-tunes of Meta's Llama, and over 90% of AI-assistant use is ChatGPT or Gemini.

### Cited Findings

**1. Minerals: `r`. Who: China. Confidence: high.**
- An ANZCham Taiwan white paper (Dec 2025) says more than 95% of Taiwan's rare earth imports come from China, calling it a single point of failure for chipmaking — [Focus Taiwan, 2025](https://focustaiwan.tw/business/202512040022)
- Taiwan imports roughly 3,000 tonnes of rare earths a year and produces none; a Taipei Times editorial puts import dependence ~90%, 95% of it from China — [Taipei Times, 2026](https://www.taipeitimes.com/News/editorials/archives/2026/02/04/2003851724)
- Taiwan's economy ministry said China's Oct 2025 rare earth curbs would have no significant impact on chip processes (covered elements differ); TSMC says supply is adequate short-term — [Reuters via AOL, 2025](https://www.aol.com/articles/taiwan-sees-no-significant-impact-090020442.html); [Tom's Hardware, 2025](https://www.tomshardware.com/tech-industry/manufacturing/tsmc-says-chinas-rare-earth-export-restrictions-will-have-limited-short-term-impact-on-company-concern-lies-in-transitioning-away-from-china-supply)
- Global gallium supply depends on Chinese primary gallium — [CSIS, "Beyond Rare Earths: China's Growing Threat to Gallium Supply Chains"](https://www.csis.org/analysis/beyond-rare-earths-chinas-growing-threat-gallium-supply-chains)

**2. Chip tools: `r`. Who: ASML (EUV), plus Synopsys/Cadence (US EDA). Confidence: medium-high.**
- No Taiwan-specific tool localization figure was found (see Gaps). The call rests on the chokepoint rule: TSMC's leading-edge nodes need EUV lithography, which only ASML makes, and leading-edge chip design runs on US EDA tools. Supply comes from the US, Netherlands and Japan, but the EUV input has a single gatekeeper.
- Comparable data point for the region: Korea's equipment localization is ~20%, with 80% of chip capex going to foreign tool makers (ASML, Applied, Lam, Tokyo Electron) — [FN News, 2026](https://en.fnnews.com/news/202609071457314017). Taiwan's domestic tool industry is not believed to be larger in the critical segments, but I did not find a sourced figure.

**3. Chips: `s` (hard call; `o` is defensible). Who: Nvidia (accelerator design), SK hynix/Samsung (HBM). Confidence: medium.**
- TSMC held ~70% of global foundry revenue in 2025 (70.4% in Q4 2025, TrendForce) — [TrendForce, 2026](https://www.trendforce.com/presscenter/news/20260312-12965.html); [Taipei Times/CNA, 2026](https://news.ltn.com.tw/news/focus/breakingnews/5369655)
- Taiwan fabricates and packages (CoWoS) the AI accelerators, but the leading accelerator designs belong to Nvidia/AMD (US), and the HBM stacked on them comes from Korea. Domestic designers (MediaTek, ASIC houses) exist but Taiwan's own AI compute runs on Nvidia GPUs (see Compute). Inference from the chokepoint rule and the compute evidence below.

**4. Energy: `s`. Who: imported LNG/coal (Australia, Qatar, US); no single gatekeeper, but blockade-exposed. Confidence: medium.**
- Taiwan imports ~97% of its energy (Energy Administration); EIA says over 94% in 2024 — [EIA country analysis, Taiwan](https://www.eia.gov/international/content/analysis/countries_short/Taiwan/Taiwan.pdf); [AmCham Taiwan, 2026](https://topics.amcham.com.tw/2026/04/taiwan-grapples-with-energy-policy-travails/)
- Only ~11 days of spare LNG; night-time reserve margin projected to bottom at 7.1% in 2029; Taiwan halted approvals for data centres above 5 MW north of Taoyuan; Taipower has 75 transmission-level data-centre requests totalling 4,523 MW — [Taipei Times, 2026](https://www.taipeitimes.com/News/feat/archives/2026/08/29/2003863315); [Eco-Business, 2026](https://eco-business.com/news/taiwan-raises-power-demand-forecast-on-ai-chip-industry-growth)
- Foxconn's AI factory is phased "depending on electricity availability" (20 MW, then +40 MW) — [Nvidia newsroom, 2025](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia)

**5. Compute: `s`. Who: Nvidia. Confidence: low-medium.**
- NCHC's new AI supercomputer (ASUS-built): HGX H200 with 1,700+ GPUs, two GB200 NVL72 racks and one HGX B300 system; it supports TAIDE — [Nvidia blog, 2025](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/)
- Taiwan opened its first national cloud computing centre in Dec 2025 on Nvidia hardware — [Taipei Times, 2025](https://www.taipeitimes.com/News/front/archives/2025/12/13/2003848799)
- Announced, not confirmed operational: Foxconn/Big Innovation 10,000-Blackwell-GPU AI factory (target H1 2026, 27 MW first phase) — [Nvidia newsroom, 2025](https://nvidianews.nvidia.com/news/foxconn-builds-ai-factory-in-partnership-with-taiwan-and-nvidia); [The Standard/Reuters, 2025](https://www.thestandard.com.hk/finance/article/317480/Foxconn-Nvidia-US14-billion-Taiwan-supercomputing-cluster-to-be-ready-by-H1-2026-Foxconn-says). NSTC targets 480 PF national supercomputing by 2029.
- Capacity is domestically operated (state, Foxconn, Chunghwa) but modest and 100% Nvidia.

**6. Cloud: `r`. Who: AWS, Google Cloud, Microsoft (US). Confidence: medium (market-share data weak).**
- AWS opened a Taipei region in 2025 aimed at regulated sectors; Google Cloud has a full production region; Microsoft's is rolling out — [AWS](https://aws.amazon.com/local/taipei/)
- Taiwan's national cloud computing centre (Dec 2025) is the sovereign alternative; Chunghwa Telecom (hicloud) is the main domestic provider and also partners with AWS — [Taipei Times, 2025](https://www.taipeitimes.com/News/front/archives/2025/12/13/2003848799); [ASPI Strategist](https://www.aspistrategist.org.au/states-vulnerable-to-foreign-aggression-embrace-the-cloud-lessons-from-taiwan/)
- No reliable market-share source found (blog estimates of AWS ~32%, Azure ~28%, Google ~15%, Chunghwa ~8% are unverified and internally inconsistent; do not cite).

**7. Data: `s` (hard call). Who: Google/Meta hold most Traditional Chinese web and platform data. Confidence: low-medium.**
- MODA's Taiwan Sovereign AI Training Corpus (launched Dec 2025): 200+ agencies, grew from 600M to 1.1B tokens by Jan 2026 and 2.2B by Sep 2026, under its own licence — [MODA](https://moda.gov.tw/en/digital-affairs/plural-innovation/operations/18874); [Taipei Times, Jan 2026](https://www.taipeitimes.com/News/taiwan/archives/2026/01/28/2003851350); [Taipei Times, Sep 2026](https://www.taipeitimes.com/News/feat/archives/2026/09/24/2003864793)
- The Taipei Times notes Gemma 3 12B alone used ~12 trillion tokens, framing Taiwan's corpus as a compromise — [Taipei Times, 2026](https://www.taipeitimes.com/News/feat/archives/2026/09/24/2003864793)
- Taiwan controls its public-sector data and its right to use it (real domestic capability), but the corpus is small by training standards, hence `s` not `o`.

**8. Models: `r`. Who: Meta (Llama). Confidence: medium-high.**
- TAIDE offers Llama 3.1-TAIDE models and is building further services on Nvidia Nemotron — [Nvidia blog, 2025](https://blogs.nvidia.com/blog/taiwan-research-supercomputer/)
- TAIDE adapted existing open-weight models; no Taiwanese model trained from scratch was found as of 2026 — [Taipei Times, 2026](https://www.taipeitimes.com/News/feat/archives/2026/09/24/2003864793). Llama-3-Taiwan-70B is a fine-tune of Llama 3 — [Nvidia NIM listing](https://build.nvidia.com/yentinglin/llama-3-taiwan-70b-instruct)
- Open-weights note: fine-tuning Llama locally gives Taiwan a working capability, but the base weights are not domestically trained, so it fails the brief's "trained, or substantially trained" test.

**9. Applications: `r`. Who: OpenAI (ChatGPT), Google (Gemini). Confidence: high.**
- Fair Trade Commission survey (Oct 2026): of generative-AI users, 56.6% named ChatGPT and 34.6% Gemini as primary tool, >90% combined — [Focus Taiwan, 2026](https://focustaiwan.tw/business/202610290010)
- TWNIC 2025: 43.19% of Taiwanese have used generative AI; 8.54% would pay — [TWNIC Taiwan Internet Report 2025](https://report.twnic.tw/2025/assets/download/TWNIC_TaiwanInternetReport_2025_EN_summary.pdf)

### Inferences
- Taiwan scores below Korea despite being the chip chokepoint for the world. That fits the brief's description of "the sharpest asymmetry": it is the "who" for everyone else's Chips layer, yet asks others at almost every layer of its own stack.
- Energy is the hidden weakness: the grid already caps data-centre growth in the north, so even owned chips cannot become owned compute at scale.

### Gaps
- No sourced Taiwan-specific figure for equipment localization or EDA share; the Chip tools call rests on ASML's EUV monopoly and US EDA dominance (well known, not sourced here).
- No reliable Taiwan cloud market-share data (MIC/IDC reports not reached).
- Foxconn 10k-GPU AI factory operational status in late 2026 unconfirmed.
- No Taiwan-specific gallium/germanium import shares.

## South Korea: layer by layer

### Takeaway
Korea is the most complete mid-sized stack in the set: it owns its language data and trains its own models from scratch, holds the world's HBM, and has domestic cloud firms with a real share. But it rents minerals from China and tools from ASML and the US, runs its AI data centres on Nvidia, and its people mostly use ChatGPT.

### Cited Findings

**1. Minerals: `r`. Who: China. Confidence: high.**
- China's share of Korea's gallium imports rose from 43% (2020) to 98% (2024); Korea relies on China for over half of imports of 14 of 33 rare metals — [Korea JoongAng Daily](https://www.koreajoongangdaily.com/business/supply-chain-diversification-lags-despite-koreas-critical-mineral-challenges/12044351)
- 99.3% of rare-earth magnet imports from China (KITA); rare-earth import figures range 47.5%–~90% depending on definition — [Korea JoongAng Daily, 2025](https://www.koreajoongangdaily.com/news/2025-08-07/opinion/columns/How-long-can-Korea-rely-on-the-private-sector-for-strategic-rare-earth-supplies/2369943); [Korea Times, 2025](https://www.koreatimes.co.kr/business/companies/20250414/chinas-control-of-rare-earth-exports-weighs-on-korean-industries)
- Exception: germanium imports diversified after China's 2023 controls; Canada is now dominant — [Argus Media, 2026](https://www.argusmedia.com/en/news-and-insights/market-opinion-and-analysis-blog/south-korea-critical-minerals-strategy-global-partnerships)

**2. Chip tools: `r`. Who: ASML (EUV); also Applied, Lam, Tokyo Electron, US EDA. Confidence: high.**
- Equipment localization ~20% (KSIA); ~80% of Korean chip investment goes to foreign tool makers — [FN News, 2026](https://en.fnnews.com/news/202609071457314017)
- ASML completed a plant and remanufacturing centre in Hwaseong in late 2025 (foreign-operated on Korean soil, still ASML-controlled) — [Korea Times, 2025](https://www.koreatimes.co.kr/business/20251112/asml-completes-construction-of-chip-equipment-plant-in-korea)

**3. Chips: `s`. Who: Nvidia (accelerators), TSMC (CoWoS packaging for HBM-based accelerators). Confidence: medium.**
- SK hynix took the top DRAM spot with 38.7% share in Q2 2025; Samsung second — [TrendForce/DRAMeXchange, 2025](https://www.trendforce.com/presscenter/news/20250902-12694.html). Samsung holds ~7.2% of foundry (2025) — [TrendForce, 2026](https://www.trendforce.com/presscenter/news/20260312-12965.html)
- Domestic NPUs are in real but small deployments: KT Cloud's public-sector NPU service on Rebellions ATOM; SKT runs Rebellions ATOM-Max serving up to 50M daily requests; FuriosaAI targets 20,000 NPU shipments in 2026 (target, not result) — [Seoul Economic Daily, 2026](https://en.sedaily.com/news/2026/06/04/kt-cloud-launches-public-sector-npu-server-using-rebellions); [Korea Times, 2026](https://www.koreatimes.co.kr/business/tech-science/20260805/korean-npu-makers-seek-track-records-ahead-of-potential-ipos)
- Korea owns memory/HBM but its training compute runs on Nvidia GPUs (see Compute), so the layer is partial.

**4. Energy: `s`. Who: imported LNG/coal/uranium (multiple suppliers; none dominant). Confidence: medium.**
- ~98% of fossil fuel consumed is imported; fossil is ~85% of primary energy — [US ITA Country Commercial Guide](https://www.trade.gov/country-commercial-guides/south-korea-energy)
- Nuclear was 31.1% of generation in Jan–Nov 2025 (169.3 TWh), the largest single source, run by domestic KHNP — [World Nuclear Association](https://world-nuclear.org/information-library/country-profiles/countries-o-s/south-korea.aspx)
- Grid: nuclear growth has caused transmission constraints; the power plan is being revised for AI/data-centre demand — [Power Technology](https://www.power-technology.com/analyst-comment/south-korea-nuclear-power-energy-supply-security/)
- Stronger than Taiwan (larger nuclear base, bigger grid), but still import-dependent for fuel; three-state rubric places both at `s`.

**5. Compute: `s`. Who: Nvidia. Confidence: medium.**
- Domestic operators (Naver, KT, SKT, Samsung, NHN, Kakao) run Korea's AI data centres; Naver's GAK Sejong starts at 55 MW — [TechRepublic, 2026](https://www.techrepublic.com/article/news-nvidia-ai-deals-apac-south-korea/)
- Announced, mostly unbuilt: 260,000 Nvidia GPUs by 2030 (52,000 government, 50,000 each Samsung/SK/Hyundai, 60,000 Naver); government initial wave of ~13,000 Blackwell GPUs via NHN, Kakao and Naver; National AI Computing Center (+15,000 GPUs by 2028) not confirmed operational — [Nvidia newsroom, 2025](https://nvidianews.nvidia.com/news/south-korea-ai-infrastructure); [Korea Herald, 2026](https://www.koreaherald.com/article/10678398)

**6. Cloud: `s`. Who: AWS. Confidence: medium-high.**
- IDC (2024 data, released Apr 2026): AWS ~22% of public cloud, Samsung SDS 11.3%, Microsoft 9.6%, Naver 5.0%, KT 2.0%; in IaaS AWS 52.6%, Samsung SDS 15.3%, Naver 7.8%, KT 6.0% — [Asia Economy, 2026](https://www.asiae.co.kr/en/article/2026041310361946313); [Digital Today, 2026](https://www.digitaltoday.co.kr/en/view/47333/samsung-sds-ranks-no-2-in-south-korea-public-cloud-market-overtakes-microsoft-idc)
- OECD's 2025 competition paper also documents Naver's rise in IaaS/PaaS — [OECD, 2025](https://one.oecd.org/document/DAF/COMP/WD(2025)23/en/pdf)
- AWS holds half of IaaS, but domestic firms hold roughly a third of IaaS and the public sector leans domestic, so real but partial capability → `s`.

**7. Data: `o`. Who: Naver (domestic web), plus government data. Confidence: medium.**
- Naver holds 67.5% of Korean search, KakaoTalk dominates messaging — the largest Korean-language corpora sit with domestic firms — [Asia Economy, 2026](https://view.asiae.co.kr/en/article/2026060312274429360)
- Korean consortia trained national foundation models from scratch on Korean data, which demonstrates adequate domestic data supply (see Models).
- Gap: no sourced figure for the size of government (AI Hub) Korean datasets.

**8. Models: `o`. Who: LG AI Research (Exaone), SK Telecom, Upstage (Solar), Naver (HyperCLOVA X). Confidence: medium.**
- National AI foundation model project: MSIT picked Naver Cloud, Upstage, SKT, NC AI and LG AI Research (Aug 2025) — [Korea Times, 2025](https://www.koreatimes.co.kr/amp/business/tech-science/20250804/5-consortia-selected-to-carry-out-koreas-national-ai-foundation-model-project)
- Jan 2026 first round: LG, SKT and Upstage advanced; Naver Cloud and NC AI eliminated on originality grounds; MSIT requires training weights from initialization. LG topped the ranking — [Inven Global, 2026](https://www.invenglobal.com/articles/20098/lg-ai-tops-koreas-sovereign-ai-project-as-naver-cloud-fails-to-advance-msit-confirms); Motif added Feb 2026 — [Korea Times, 2026](https://www.koreatimes.co.kr/amp/business/tech-science/20260220/motif-led-consortium-joins-national-ai-foundation-model-project)
- Several from-scratch Korean models exist from multiple firms, so no single foreign actor gates this layer. Usage at national scale is weaker (see Applications), which is why confidence is medium.

**9. Applications: `s` (hard call; `r` is defensible). Who: OpenAI. Confidence: low-medium.**
- ChatGPT averaged 23M+ monthly users in H1 2026 (WiseApp) — [Seoul Economic Daily, 2026](https://en.sedaily.com/technology/2026/07/16/chatgpt-tops-koreas-fastest-growing-apps-with-23-million); 90.27% of AI-app users by Sep 2026 (Claude 8.57%) — [Money Today, 2026](https://www.mt.co.kr/index.php/en/tech/2026/10/06/2026100609523398124)
- Government survey: ChatGPT used by ~42% of gen-AI users, well ahead of Gemini, Copilot and Naver's Clova X — [Asia Economy, 2026](https://view.asiae.co.kr/en/article/2026033115131651304)
- But Naver keeps 67.5% of search and has launched an AI tab in search; Kakao, the dominant messenger, partnered with OpenAI — [Asia Economy, 2026](https://view.asiae.co.kr/en/article/2026060312274429360)

### Inferences
- Korea's AI-assistant market is now rented (OpenAI), but the platforms Koreans use daily (Naver search, KakaoTalk) are domestic. That is why the layer is `s` with low confidence. If the essay counts only standalone assistants, it should be `r`.
- Korea's ownership is concentrated at the top (data, models) and in memory, which partly bears out the essay's "keep rules and data, rent machinery".

### Gaps
- No full-year 2025 Korean cloud share (IDC 2024 is latest).
- No sourced HBM-specific 2025 share (commonly cited as SK hynix majority, Samsung second; not verified in this pass).
- Korea total energy import dependence figure (~93% often cited) not confirmed.
- Final national model winners (two, by end-2026) not confirmed at time of research.

## Hard calls (Taiwan and Korea)

1. **Taiwan Chips (`s` vs `o`).** TSMC fabricates ~70% of the world's foundry output and does the CoWoS packaging, so `o` is a natural reading. I chose `s` because Taiwan's own AI compute runs on Nvidia-designed accelerators with Korean HBM. Under the chokepoint rule, Taiwan cannot equip its own data centres from domestic chips. If the writer wants the figure to show the asymmetry vividly, `o` gives Taiwan 28 and is defensible.
2. **Taiwan Energy (`s` vs `r`).** ~97% imported, 11 days of LNG, and caps on northern data centres. There is no single supplier gatekeeper (Australia, Qatar, US), so the rubric gives `s`. But the practical chokepoint is a blockade, and grid adequacy is already binding. `r` is arguable.
3. **Taiwan Data (`s` vs `o`).** The state controls public data and has a licensed sovereign corpus, but at 2.2B tokens it is tiny. Most Traditional Chinese web and social data sits with US platforms.
4. **Korea Applications (`s` vs `r`).** ChatGPT holds ~90% of AI-app users, but Naver dominates search and embeds its own AI.
5. **Korea Models (`o` vs `s`).** Several from-scratch domestic models exist, but people do not use them at scale yet. Under the "adequate" bar, `o` holds.
6. **Compute for both (`s`).** The capacity is domestically operated, but every large cluster is Nvidia. Korean NPUs (Rebellions, Furiosa) slightly reduce Korea's dependence.

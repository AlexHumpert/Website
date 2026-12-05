# AI sovereignty scores: India and the United Arab Emirates (as of December 2026)

Research date: 5 December 2026. Most-recent-full-year data is 2025, with 2026 updates where a primary or near-primary source exists. Announced but unbuilt capacity is listed in the evidence and not counted. Search snippets were relied on for many figures; the sources named were not all fetched in full. Treat exact numbers as approximate where noted.

## Summary: codes and verdicts

### Takeaway
Both countries come out at 8/18 (44/100), by opposite routes. India holds energy and data and has partial models, compute and cloud, but rents chips and apps. The UAE holds energy, data and models and has partial compute and cloud on US chips, but rents everything below energy and the apps on top.

| Country | Code (Minerals→Applications) | Score | One-line verdict |
|---|---|---|---|
| India | `srrossosr` | 44 | Owns its power and its languages, builds its own models, but asks Nvidia for chips and OpenAI/Google for the apps people use |
| United Arab Emirates | `rrrossoor` | 44 | Buys a seat with gas and capital: own power and Arabic models, but every chip runs at Washington's pleasure |

Per-layer states, who they have to ask (abbreviated "Who" below), and confidence:

| Layer | India | Who (India) | Conf. | UAE | Who (UAE) | Conf. |
|---|---|---|---|---|---|---|
| Minerals | s | China (magnets, gallium); IREL at home | low | r | China | medium |
| Chip tools | r | ASML / US toolmakers and EDA (Synopsys, Cadence) | high | r | ASML / US toolmakers and EDA | high |
| Chips | r | Nvidia (made by TSMC) | high | r | Nvidia / US Commerce Dept | high |
| Energy | o | Indian grid (NTPC, state utilities, Tata Power, Adani) | medium | o | EWEC/TAQA, ENEC (Barakah), ADNOC gas | high |
| Compute | s | Nvidia (chips); Indian operators Yotta, Jio, E2E, Tata Comms | medium | s | US government (licence) / Nvidia; Microsoft, OpenAI, Oracle | low |
| Cloud | s | AWS, Microsoft Azure, Google Cloud | medium | s | Microsoft (Azure under Core42); AWS, Oracle | medium |
| Data | o | MeitY / Bhashini / AIKosh | medium | o | UAE state (TII, MBZUAI, G42) | medium |
| Models | s | OpenAI, Google (plus open weights Llama/Qwen); Sarvam, BharatGen at home | medium | o | TII (Falcon), MBZUAI/G42 (Jais, K2) | medium |
| Applications | r | OpenAI (ChatGPT), Google (Gemini) | high | r | OpenAI, Microsoft | medium |

### Cited Findings
- See each layer section below; every number there carries its source.

### Inferences
- The identical scores hide different shapes. India's weak layers are the hardware chain (minerals, tools, chips); the UAE's weakness is the same chain plus a political licence condition on its compute. The UAE's strength is concentrated, state-funded models; India's is scale in data and public compute.
- Both countries fit the essay's claim that countries keep their rules and data but rent the machinery. Both also rent the top layer (apps), which the essay may want to note: the user-facing layer is rented even where models exist.

### Gaps
- No Synergy Research or IDC country-level provider shares were found for either India or the UAE (see Cloud).
- No usage figures for domestic models or apps (Sarvam Indus, Falcon, Jais) were found.

## India — 1. Minerals

### Takeaway
**State: s (low confidence, hard call). Who: China** (magnets, gallium, germanium); domestic holder of what exists is IREL. India mines and separates some rare earths through state-owned IREL, which is more than most countries can do, but it imports roughly 80–93% of its rare earth magnets from China and was hit when China tightened export licensing in April 2025. An equally defensible score is `r`.

### Cited Findings
- India gets a reported 93% of its rare earth magnets from China in FY24-25 (other reports say 80–90%) — [The rare earth magnets supply conundrum that has India in a chokehold, YourStory, 2025](https://yourstory.com/2025/06/rare-earth-magnet-supply-conundrum-india); [How realistic is India's quest for magnets made of rare earths, AFP via AOL, 2026](https://www.aol.com/news/realistic-indias-quest-magnets-made-010859058.html)
- After China's April 2025 licensing rules, about 30 Indian import requests endorsed by New Delhi had not been approved by Beijing by end-May 2025; Bajaj Auto flagged disrupted EV production — [Business Standard, 2025](https://www.business-standard.com/economy/analysis/rare-earth-crisis-india-firms-hopeful-amid-global-panic-125060501099_1.html); [Mongabay India, 2025](https://india.mongabay.com/short-article/2025/06/india-races-to-secure-rare-earth-minerals-as-china-restricts-exports/amp/)
- Rare earth mining is restricted to IREL, which produces about 1,500 tonnes of NdPr a year with limited downstream magnet capacity; in June 2025 India reportedly directed IREL to halt rare earth exports to Japan — [Outlook Business, 2025](https://www.outlookbusiness.com/explainers/why-indias-lone-rare-earth-miner-irel-isnt-helping-domestic-automakers); [Mining Technology, 2025](https://www.mining-technology.com/news/india-rare-earths-halt-japan-exports)
- November 2025: Cabinet approved a ₹7,280 crore (about $800m) scheme to make rare earth magnets in India (announced, not built) — [Dawn/Reuters, 2025](https://www.dawn.com/news/1957703); [Ministry of Heavy Industries Rajya Sabha answer, 2025](https://www.heavyindustries.gov.in/sites/default/files/2025-08/rsauq_1563.pdf)

### Inferences
- The 2025 episode is direct evidence that China can cut a material input "in a way that matters within a year", which argues for `r` under the chokepoint rule. I scored `s` because India has real domestic mining and oxide separation (IREL) and large reserves, which the rubric's "real domestic capability, but partial" describes. A reviewer preferring strict chokepoint logic should score `r`; this flips India to 7/18 (39).

### Gaps
- No source found on India's gallium, germanium or high-purity quartz supply; I assume these are imported (mostly from China, which dominates gallium and germanium refining per USGS), but did not verify India-specific figures.
- USGS reserve figures for India were not fetched in this session.

## India — 2. Chip tools

### Takeaway
**State: r (high). Who: ASML (lithography) and US toolmakers and EDA firms (Applied Materials, Lam, KLA; Synopsys, Cadence); Arm for IP.** India makes no lithography or major fab equipment and has no domestic EDA suite at scale; its large chip-design workforce works on US EDA tools.

### Cited Findings
- India's first fab (Tata-PSMC, Dholera) is still under construction and targeted for 2028, so there is no domestic fab-tool demand being met at home — [India: where the semiconductor program stands, Site Selection, 2026](https://siteselection.com/asia-india-where-the-semiconductor-program-stands-among-asian-hubs/)

### Inferences
- Scored on the global structure of the tool market (ASML's EUV monopoly; US dominance of EDA), which is uncontested. The gatekeeper is effectively the US government via export controls on EDA and tools, with the Netherlands (ASML) second.

### Gaps
- No India-specific source was fetched on EDA licensing or domestic tool efforts; this entry rests on well-known global market structure and should cite SEMI or the Stanford AI Index/CSET chip supply chain work in the final report.

## India — 3. Chips

### Takeaway
**State: r (high). Who: Nvidia** (fabricated by TSMC in Taiwan). India's AI accelerators are imported Nvidia GPUs. The first India Semiconductor Mission plant running is Micron's Sanand assembly-and-test (ATMP) site, opened 28 February 2026, which packages memory and makes no wafers or AI accelerators. Tata-PSMC's Dholera fab (about $10.7bn, mature nodes) targets 2028.

### Cited Findings
- PM Modi inaugurated Micron's Sanand ATMP facility on 28 February 2026; Micron expects to assemble and test tens of millions of chips in 2026, scaling to hundreds of millions — [PMIndia, 2026](https://www.pmindia.gov.in/en/news_updates/pm-inaugurates-micron-technologys-semiconductor-assembly-test-and-packaging-atmp-facility-in-sanandgujarat/); [TrendForce, 2026](https://trendforce.com/news/2026/03/04/news-inside-look-at-microns-newly-opened-sanand-plant-10-of-global-output-key-products-and-clients/)
- The Sanand plant assembles, tests and packages; it does not fabricate wafers. Tata-PSMC Dholera is under construction, targeted for 2028 — [Business Today, 2026](https://www.businesstoday.in/technology/story/microns-sanand-plant-puts-india-on-the-chip-map-but-the-hard-part-begins-now-519149-2026-03-05); [Site Selection, 2026](https://siteselection.com/asia-india-where-the-semiconductor-program-stands-among-asian-hubs/)
- The IndiaAI flagship model (Sarvam 105B) was trained on 4,096 Nvidia H100s — [TechCrunch, 2026](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/)

### Inferences
- Even when Dholera runs, mature-node logic will not make AI accelerators or HBM. The chips layer stays `r` for the foreseeable future.

### Gaps
- Did not verify whether any Indian-designed AI accelerator is deployed at scale (none found).

## India — 4. Energy

### Takeaway
**State: o (medium). Who (domestic): the Indian grid (NTPC, state utilities, Tata Power, Adani).** Installed data-centre capacity was about 1.57 GW in August 2026 (up from about 375 MW in 2020), powered by a domestically controlled grid mostly on domestic coal plus fast-growing renewables. The constraint is speed of grid connection, not a foreign gatekeeper.

### Cited Findings
- Government data puts installed data-centre power capacity at 1.57 GW as of August 2026; KPMG puts it at about 1.9 GW in FY26 — [India's data centre capacity crosses 1.5 GW, CRN Asia, 2026](https://www.crnasia.com/india/news/2026/india-s-data-centre-capacity-crosses-1-5-gw-as-metro-hubs-drive-growth); [KPMG India, 2026](https://assets.kpmg.com/content/dam/kpmgsites/in/pdf/2026/07/india-data-centre-opportunity-from-emerging-demand-hub-to-integrated-data-centre-powerhouse.pdf)
- The 2026 Economic Survey flagged power, water and GPU bottlenecks against a target of about 4 GW by 2030; an industry source said the issue is "time to deliver", not availability — [Business Today, 2026](https://www.businesstoday.in/union-budget/news/story/economic-survey-flags-power-water-gpu-bottlenecks-as-india-targets-4gw-data-centre-capacity-513522-2026-01-29); [The Star, 2026](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/08/indias-data-centre-boom-is-straining-its-power-grid)

### Inferences
- `o` because control is domestic and the current fleet is powered. A stricter reading of "reliable power with room to build" could give `s` given grid strain; I did not, because the rubric asks about foreign dependence and no foreign actor can cut India's power.

### Gaps
- Did not fetch IEA figures on India's electricity mix or import dependence for LNG/coal; India imports some thermal coal and LNG but from multiple countries.

## India — 5. Compute

### Takeaway
**State: s (medium). Who: Nvidia** (chips); domestic operators are Yotta, Jio Platforms, E2E Networks, Tata Communications, CtrlS and NxtGen. The IndiaAI compute portal lists over 38,000 GPUs, run by Indian companies in Indian data centres and subsidised by the state, which meets the "adequate at national scale" bar for most domestic training. But the GPUs are Nvidia's, and the target of about 100,000 by end-2026 has not been met.

### Cited Findings
- Over 38,000 GPUs have been onboarded to the IndiaAI compute portal through empanelled providers including Jio Platforms, E2E Networks, Tata Communications, CtrlS, Yotta and NxtGen — [IndiaAI Mission release, Digital India / MeitY, 2026](https://www.digitalindia.gov.in/press_release/indiaai-mission-expands-ai-ecosystem-with-affordable-compute-and-startup-support/); [Business Standard, July 2026](https://business-standard.com/technology/artificial-intelligence/india-ai-compute-race-subsidised-gpu-capability-gap-126062900734_1.html)
- Utilisation is uneven: one analysis says about 15,000 GPUs were in use and the portal had just over 300 users (February 2026) — [Takshashila Institution, 2026](https://takshashila.org.in/content/blogs/20260207-democratising-compute-in-india.html)
- Sarvam's 105B model was trained on 4,096 H100s through Yotta's Shakti Cloud under IndiaAI — [TechCrunch, 2026](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/)

### Inferences
- Domestic ownership and operation are real (unlike the UAE, there is no US security-assurance condition attached to India's GPUs since the AI diffusion rule was rescinded in 2025), but the chokepoint is the chip supply, so `s` not `o`.
- 38,000 GPUs is small next to US hyperscaler clusters; it is adequate for national models of 100B-class, not frontier.

### Gaps
- Figures conflict (38,000 vs about 62,000 GPUs across the broader ecosystem). Chip mix (H100/H200/B200/AMD MI300) not verified in a primary source.

## India — 6. Cloud

### Takeaway
**State: s (medium). Who: AWS, Microsoft Azure, Google Cloud** (all US). Global hyperscalers dominate Indian cloud; an industry executive estimates over 85% share. There are real domestic platforms (Jio, Yotta, Tata Communications, E2E, NxtGen, CtrlS) that carry the government's sovereign AI compute, and the US regions operate under Indian law with local data residency.

### Cited Findings
- IDC: India's public cloud services market was $10.9bn in 2024, with the top two vendors holding more than 40% — [IDC, 2025](https://www.idc.com/resource-center/press-releases/indian-public-cloud-services-market-to-reach-30-4-billion-by-2029-growing-at-22-6-cagr-idc/)
- An NxtGen executive says global hyperscalers hold over 85% of the Indian market (executive estimate, not a study) — [MIT Sloan Management Review Middle East, 2025](https://www.mitsloanme.com/?p=9363)
- The IndiaAI portal's GPU capacity is rented out by Indian providers — [Digital India / MeitY, 2026](https://www.digitalindia.gov.in/press_release/indiaai-mission-expands-ai-ecosystem-with-affordable-compute-and-startup-support/)

### Inferences
- If the 85% figure holds, a strict reading gives `r` (one country, the US, is the gatekeeper). I gave `s` because domestic clouds are real and carry the state's AI compute, and the rubric's "foreign-operated infrastructure on its soil and under its law" clause applies. This should match how Germany and France are scored.

### Gaps
- No Synergy Research India-specific split by provider found. The 85% figure is weakly sourced.

## India — 7. Data

### Takeaway
**State: o (medium). Who (domestic): MeitY, through Bhashini and the AIKosh datasets platform.** India controls the public data and the law on its use (Digital Personal Data Protection Act 2023), and the state is building Indic-language datasets. AIKosh hosted over 15,000 datasets by August 2026.

### Cited Findings
- AIKosh hosts over 15,000 datasets, 300 AI models and 30 toolkits — [PIB, Ministry of Electronics & IT, 2026](https://pib.gov.in/PressReleasePage.aspx?PRID=2301666)
- Bhashini datasets and models are publicly accessible through Bhashini or the Digital India Bhashini Division account on AIKosh — [Lok Sabha unstarred question AU1604, 2026](https://eparlib.sansad.in/bitstream/123456789/3021754/1/AU1604_j6HJy8.pdf)
- BharatGen's Param 2 is trained for 22 Indian languages — [Digit, 2026](https://www.digit.in/features/general/indian-llm-models-ai-rise-india.html)

### Inferences
- Indic web text is scarce compared with English, so "most needs" is met by state-built corpora plus English data that is globally available. No foreign actor controls this layer.

### Gaps
- No count of Bhashini-specific datasets or token volumes for Indic languages found.

## India — 8. Models

### Takeaway
**State: s (medium, hard call). Who: OpenAI and Google** for the models most used; domestic holders are Sarvam AI, BharatGen (IIT Bombay) and the 12 IndiaAI-funded labs. Sarvam's 105B mixture-of-experts model (Feb 2026, Apache 2.0, trained from scratch in India) and BharatGen's Param 2 (17B, 22 languages) are real domestic foundation models. But they are recent, small next to frontier models, and their use is unproven.

### Cited Findings
- Sarvam launched 30B and 105B models at the India AI Impact Summit in February 2026; 105B has 10.3B active parameters, open weights on Hugging Face and AIKosh; Sarvam claims it beats Gemini 2.5 Flash on Indian-language tasks (company benchmarks) — [TechCrunch, 2026](https://techcrunch.com/2026/02/18/indian-ai-lab-sarvams-new-models-are-a-major-bet-on-the-viability-of-open-source-ai/); [Business Today, 2026](https://www.businesstoday.in/tech-today/story/sarvam-ai-launches-30b-and-105b-open-source-models-516729-2026-02-18)
- IndiaAI's foundation-model programme funds 12 organisations; BharatGen is the largest beneficiary (about ₹989–1,058 crore; sources conflict) — [Analytics India Magazine, 2025](https://analyticsindiamag.com/ai-news-updates/bharatgen-tech-mahindra-and-fractal-selected-for-phase-2-of-indiaai-mission/); [Business Today, 2025](https://www.businesstoday.in/tech-today/story/indiaai-mission-grants-rs-1500-cr-boost-bharatgen-bags-largest-share-of-rs-989-cr-494774-2025-09-19)
- BharatGen's Param 2 is a 17B mixture-of-experts model for 22 Indian languages — [Digit, 2026](https://www.digit.in/features/general/indian-llm-models-ai-rise-india.html)

### Inferences
- `s`: real domestic capability that is partial. Most Indian use runs on US models. Open weights (Llama, Qwen) are a fallback, so no single foreign firm could cut India off; that keeps this from being `r`.
- An argument for `o`: the bar is "adequate, not frontier", and Sarvam 105B is adequate for many national uses. I held at `s` because there is no evidence of national-scale use yet. Compare with the UAE, scored `o` (see UAE Models).

### Gaps
- No adoption figures found for Sarvam or BharatGen models. Krutrim (Ola) status not verified.

## India — 9. Applications

### Takeaway
**State: r (high). Who: OpenAI (ChatGPT), with Google (Gemini) second.** India is now reported as ChatGPT's largest market by weekly users. Domestic apps (Sarvam Indus, launched in limited beta February 2026) are marginal.

### Cited Findings
- February 2026: Sam Altman said India had 100 million weekly ChatGPT users, second only to the US; in November 2026 OpenAI's India MD said India had become the largest market — [TechCrunch, 2026](https://www.techcrunch.com/2026/02/15/india-has-100m-weekly-active-chatgpt-users-sam-altman-says/); [Inc42, 2026](https://inc42.com/buzz/india-becomes-chatgpts-largest-market-globally-user-base-doubles-since-january/)
- Sensor Tower, January 2026: ChatGPT 180m monthly active users in India, Gemini 118m, Perplexity 19m, Meta AI 12m — [Digit, 2026](https://www.digit.in/features/general/chatgpt-is-king-of-ai-in-india-gemini-perplexity-lag-far-behind-in-daily-users.html)
- Sarvam's Indus chat app opened in limited beta on 20 February 2026 — [TechCrunch, 2026](https://techcrunch.com/2026/02/20/indias-sarvam-launches-indus-ai-chat-app-as-competition-heats-up/)

### Inferences
- Two US firms (OpenAI, Google) between them dominate; the gatekeeper country is the US.

### Gaps
- The "largest market" claim is OpenAI's own; not independently audited.

## UAE — 1. Minerals

### Takeaway
**State: r (medium). Who: China.** The UAE has no meaningful mining or refining of gallium, germanium, rare earths or high-purity quartz; it relies on world markets where China dominates refining.

### Cited Findings
- USGS Mineral Commodity Summaries show China as the dominant producer of refined gallium, germanium and rare earths (not fetched in this session; verify country tables) — [Mineral Commodity Summaries 2025, USGS, 2025](https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf)

### Inferences
- The UAE's sovereign funds (e.g. via ADQ/IRH) have bought into overseas mining, which could argue for `s`, but owning stakes abroad is not domestic refining capacity, and refining counts more.

### Gaps
- No UAE-specific source found; this is an absence-of-evidence call. Confidence medium.

## UAE — 2. Chip tools

### Takeaway
**State: r (high). Who: ASML and US toolmakers / EDA (Synopsys, Cadence).** The UAE has no chip fabrication and no tool or EDA industry.

### Cited Findings
- None found specific to the UAE; the call follows from the UAE having no fabs (see Chips).

### Inferences
- Uncontested. Same gatekeeper structure as India.

### Gaps
- No source fetched; should cite SEMI or CSET in the final report.

## UAE — 3. Chips

### Takeaway
**State: r (high). Who: Nvidia, and behind it the US Commerce Department.** Every AI accelerator in the UAE is imported from the US under US export rules. Late-2025 licences let G42 buy Nvidia GB300s after giving security assurances; in July 2026 Commerce moved the UAE into Country Group A:5 so the government, G42, Core42 and US firms there can receive AI chips without individual licences. MGX still needs case-by-case review.

### Cited Findings
- In July 2026 the UAE was moved to Country Group A:5 (removed from D:3 and D:4); the UAE government, G42, Core42 and US companies operating there no longer need individual licences for advanced AI chips and servers; MGX applications will be "favorably reviewed" — [Al-Monitor/Reuters, July 2026](https://www.al-monitor.com/originals/2026/07/us-makes-it-easier-export-nvidia-ai-chips-and-military-equipment-uae); [TechRepublic, 2026](https://www.techrepublic.com/article/news-uae-license-free-ai-chip-access-us-export-controls/)
- G42's CEO said the company had to give security assurances to the US government to secure export licences — [DatacenterDynamics, 2025](https://www.datacenterdynamics.com/en/news/g42-ceo-says-company-will-receive-first-ai-chip-shipments-within-months-to-support-initial-200mw-of-capacity-for-planned-stargate-cluster/)
- The National reports the licence-free access runs until about April 2027 — [The National, October 2026](https://www.thenationalnews.com/future/2026/10/27/uaes-ai-power-advantage-faces-its-biggest-test-yet/)

### Inferences
- This is the clearest "who you have to ask" case in the set: the UAE's access is a US policy decision that has been granted, conditioned and reviewed in turn, and it may lapse.

### Gaps
- The April 2027 expiry is from one secondary source; not confirmed in a Commerce/BIS primary document.

## UAE — 4. Energy

### Takeaway
**State: o (high). Who (domestic): EWEC and TAQA (grid and generation), ENEC (Barakah nuclear), ADNOC (gas).** The UAE has about 44 GW of gas-fired capacity on domestic gas, 5.6 GW of nuclear at Barakah, and 6.8 GW of renewables (end-2024). Data centres used about 3 TWh of about 173 TWh in 2025 (about 2%).

### Cited Findings
- Gas-fired capacity about 44.4 GW in 2025; Barakah's four reactors total 5.6 GW (about 40 TWh/yr, about 20–25% of supply); renewables 6.8 GW at end-2024 — [Khaleej Times, 2026](https://www.khaleejtimes.com/business/energy/barakah-nuclear-plant-give-uae-head-start-powering-ai-infrastructure); [Chambers Global Practice Guides, 2026](https://gpg-pdf.chambers.com/power-generation-transmission-and-distribution-2026/351/)
- Wood Mackenzie: data centres used about 3 TWh of about 173 TWh in 2025 and will double by 2030; the energy minister has warned data-centre demand is outpacing supply — [Wood Mackenzie, 2025](https://www.woodmac.com/zh/press-releases/uae-data-centre-power-demand-to-double-by-2030-as-regulatory-gaps-constrain-clean-energy-procurement/); [Argus, 2025](https://www.argusmedia.com/en/news-and-insights/latest-market-news/2692573-uae-warns-of-power-crunch-as-data-demand-soars)
- Masdar/EWEC 5.2 GW solar plus storage (1 GW round-the-clock) due 2027 (announced, not counted) — [The National, 2025](https://www.thenationalnews.com/business/energy/2025/12/16/uaes-clean-energy-capacity-to-exceed-22gw-by-2031-to-power-data-centre-surge)

### Inferences
- Barakah was built by Korea's KEPCO, which still has an operating role, and fuel is imported, but gas alone covers national load; no single foreign actor could cut UAE power. The planned 5 GW Stargate campus would strain supply, but it is unbuilt.
- Physical risk: Iranian strikes damaged two AWS data centres in the UAE in March 2026 ([The National, 2026](https://www.thenationalnews.com/future/2026/10/27/uaes-ai-power-advantage-faces-its-biggest-test-yet/)). This is a security risk, not a dependency.

### Gaps
- No IEA primary figure fetched; capacity numbers are from secondary sources.

## UAE — 5. Compute

### Takeaway
**State: s (low, hard call). Who: the US government (export licence) and Nvidia; major operators include Microsoft, OpenAI and Oracle alongside G42/Khazna.** The UAE has roughly 400 MW of live data-centre capacity, much of it built by Khazna (G42). The 200 MW first phase of Stargate UAE (G42, OpenAI, Oracle, Nvidia, Cisco, SoftBank) was targeted for 2026 but is not confirmed live. The capacity is domestic in ownership and location, but every GPU is US-supplied on US terms, and key AI clusters are partly run by US firms.

### Cited Findings
- UAE live data-centre capacity was over 360–400 MW in 2025–26 (Khazna alone over 360 MW across 25 facilities) — [S&P Global Market Intelligence, 2025](https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/coverage-initiation-khazna-set-to-build-out-the-largest-ai-ready-hyperscale-facility-in-uae); [Data Center Knowledge, 2025](https://www.datacenterknowledge.com/data-center-site-selection/uae-data-centers-powering-the-middle-east-s-ai-and-cloud-revolution)
- Stargate UAE's first 200 MW was targeted for Q3 2026; Epoch AI's directory listed it as under construction in mid-2026 — [The National, 2025](https://www.thenationalnews.com/business/2025/12/05/stargate-uaes-first-phase-to-be-completed-in-third-quarter-of-2026); [Epoch AI Data Centers Hub, 2026](https://epoch.ai/data/ai-data-centers/directory/openai-stargate-uae)
- Microsoft and G42 announced 200 MW of new capacity through Khazna, due before end-2026, within Microsoft's $15.2bn UAE investment — [Microsoft, November 2025](https://news.microsoft.com/source/emea/2025/11/microsoft-and-g42-accelerate-uaes-digital-future-with-major-data-centre-expansion/)

### Inferences
- Rule 3 (chokepoint) argues for `r`: the US has shown it can condition and review UAE chip access, and US firms co-operate the largest clusters. I landed on `s` because the data centres are owned by UAE entities, sit under UAE law, and are already full of installed GPUs that could not be recalled within a year. The chip dependence is scored once, in Chips. A reviewer who prefers to carry the chokepoint up would score `r` (UAE to 7/18, 39).
- India compute is `s` for a similar reason, but the UAE's is weaker: India's GPUs carry no security-assurance conditions.

### Gaps
- Live AI-capable GPU count in the UAE is not public. Whether Stargate UAE's first 200 MW is energised by December 2026 is unconfirmed.

## UAE — 6. Cloud

### Takeaway
**State: s (medium). Who: Microsoft** (Core42's sovereign public cloud runs on Azure, and Microsoft invested $1.5bn in G42 in 2024); AWS and Oracle also run UAE regions. The UAE government's sovereign cloud is a Core42–Microsoft joint product: Emirati-controlled, but built on Microsoft's platform.

### Cited Findings
- Core42's sovereign public cloud runs on Microsoft Azure with Core42's Insight sovereign controls; Abu Dhabi's Department of Government Enablement signed a multi-year deal with Microsoft and Core42 to build a sovereign cloud handling over 11 million daily digital interactions — [Microsoft, 2025](https://news.microsoft.com/en-xm/2025/05/27/microsoft-and-core42-present-comprehensive-whitepaper-on-the-critical-role-of-sovereign-public-clouds-in-the-ai-era/); [Abu Dhabi Media Office, 2025](https://www.mediaoffice.abudhabi/en/technology/abu-dhabi-government-accelerates-digital-strategy-with-landmark-microsoft-g42-partnership/)
- UAE public cloud spending was about $2.95bn in 2024 — [Gulf Business, 2025](https://gulfbusiness.com/?p=311308)

### Inferences
- Software stack controlled by Microsoft, operator and data residency controlled by the UAE: a textbook `s`. Not `o` because the platform itself is Azure.

### Gaps
- No provider market shares for the UAE (Synergy/IDC) found.

## UAE — 7. Data

### Takeaway
**State: o (medium). Who (domestic): the UAE state and its labs (TII, MBZUAI, G42/Inception).** The UAE controls its public-sector data and data law (Federal PDPL 2021), and its labs have assembled some of the largest Arabic training corpora: Jais 2 was trained on 600 billion Arabic tokens.

### Cited Findings
- Jais 2, a 70B open-weight Arabic-first model released December 2025, was trained on 600 billion Arabic tokens — [Khaleej Times, 2025](https://www.khaleejtimes.com/uae/largest-arabic-ai-model-jais-2-what-it-can-do)
- Abu Dhabi's government data runs on a UAE-controlled sovereign cloud with data residency — [Abu Dhabi Media Office, 2025](https://www.mediaoffice.abudhabi/en/technology/abu-dhabi-government-accelerates-digital-strategy-with-landmark-microsoft-g42-partnership/)

### Inferences
- Arabic is shared with over 20 countries and much Arabic web text originates outside the UAE, so the language data is regional, but no single foreign actor gates it. Most residents are expatriates; English-language data is globally available.

### Gaps
- No primary source found on UAE public-sector data-sharing for AI training or on PDPL's AI training provisions.

## UAE — 8. Models

### Takeaway
**State: o (medium). Who (domestic): TII (Falcon), MBZUAI's Institute of Foundation Models (K2 Think, K2 Horizon, Jais with G42/Inception).** The UAE has several labs releasing competitive open models: Falcon-H1 and Falcon-H1 Arabic (January 2026), Jais 2 (70B, December 2025), K2 Think V2 (70B, January 2026) and K2 Horizon (up to 375B, 2026). Counterpoint's sovereign AI index ranked Falcon H1 first for H1 2026.

### Cited Findings
- TII released Falcon-H1 Arabic in 3B, 7B and 34B sizes and Falcon-H1R 7B in January 2026 — [TII, 2026](https://www.tii.ae/node/3961); [HPCwire, 2026](https://www.hpcwire.com/off-the-wire/uaes-tii-launches-falcon-h1-arabic-models-in-3b-7b-and-34b-configurations/)
- MBZUAI's K2 Horizon is a six-model family from 0.9B to 375B parameters; Jais 3 is built on it; K2 Think V2 (70B) released January 2026 — [Zawya, 2026](https://zawya.com/en/press-release/companies-news/mbzuais-institute-of-foundation-models-launches-k2-horizon-the-worlds-largest-fully-open-ai-models-in-history-477351); [PYMNTS, 2026](https://www.pymnts.com/artificial-intelligence-2/2026/uaes-mbzuai-launches-fully-sovereign-ai-model/)
- Counterpoint's H1 2026 sovereign AI index ranked Falcon H1 first, with Jais 2 and K2 Think V2 among the leaders — [Middle East AI News, 2026](https://www.middleeastainews.com/p/falcon-h1-tops-new-global-sovereign)

### Inferences
- For a country of about 10 million, several domestically trained open models up to 375B parameters meet the "adequate" bar. This is a hard call against India's `s`: the UAE has more and larger domestic models relative to need, but neither country shows national-scale use. A reviewer wanting strict parity could score both `s` (UAE to 7/18) or both `o` (India to 9/18).
- All were trained on US chips; that dependency is scored in Chips and Compute, not here.

### Gaps
- No usage figures for Falcon, Jais or K2 in UAE government or consumer use found. Exact release date of Jais 3 not confirmed.

## UAE — 9. Applications

### Takeaway
**State: r (medium). Who: OpenAI and Microsoft (Copilot).** The UAE leads the world in AI adoption, 70.1% of the working-age population in Q1 2026 per Microsoft, but the measure covers mostly foreign products. No domestic consumer assistant with comparable reach was found.

### Cited Findings
- Microsoft AI Diffusion Report, Q1 2026: the UAE ranks first at 70.1% of the working-age population using generative AI (US 31.3%, 21st) — [Microsoft On the Issues, May 2026](https://blogs.microsoft.com/on-the-issues/2026/05/07/the-state-of-global-ai-diffusion-in-2026/); [Gulf News, 2026](https://gulfnews.com/uae/uae-ranks-first-globally-in-ai-adoption-among-working-age-population-at-701-per-cent-1.500706244)

### Inferences
- Adoption measured by Microsoft telemetry is dominated by US products; Jais has a chat interface but no evidence of mass use.

### Gaps
- No Similarweb or Sensor Tower split by app for the UAE found; the `r` rests on the absence of evidence for domestic apps at scale. Confidence medium.

## Hard calls (for the cross-country note)

### Takeaway
Five calls could reasonably go the other way. Each would move a country by one point (about 5–6 on the 100 scale).

### Cited Findings
- See the sections above for the evidence behind each.

### Inferences
1. **India Minerals (s vs r).** IREL is real domestic refining capacity, but the 2025 magnet shock showed China can cut supply within a year. Scored `s`; strict chokepoint logic gives `r`.
2. **UAE Compute (s vs r).** Domestically owned and located, but every GPU is US-licensed (security assurances, A:5 status possibly lapsing around April 2027) and partly operated with Microsoft/OpenAI/Oracle. Scored `s` to avoid double-counting the chip dependency; flag as the sharpest "who you have to ask" case.
3. **India Models (s vs o) and UAE Models (o vs s).** Both have real domestic foundation models; I split them on depth relative to national need. Consider scoring them the same for consistency.
4. **India Cloud (s vs r).** Hyperscalers may hold over 85% (weak source). `s` relies on domestic providers carrying the state's AI compute and on the "foreign infrastructure under national law" clause.
5. **India Energy (o vs s).** Domestic control is clear, but grid connection speed is a real bottleneck for data centres.

### Gaps
- Not checked against other researchers' calls for Germany/France cloud or Brazil minerals; consistency on calls 3 and 4 should be checked in synthesis.

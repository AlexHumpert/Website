# AI sovereignty scores: Brazil and Kenya (nine layers)

As of: December 2026 (most recent full year of data is 2025; some items are 2026 reporting). Research method: web search across primary (USGS, IEA, EPRA, company and government releases) and trade/press sources. Most numbers came through search-result summaries rather than full-page reads, so they should be spot-checked before publication. Flags are marked **HARD CALL**.

Proposed codes (Minerals → Applications):

| Country | Code | Score (2/1/0, /18 → /100) | One-line verdict |
|---|---|---|---|
| Brazil | `srrossosr` | 8/18 = 44 | Holds its power and its language, digs the minerals, rents the chips and the apps |
| Kenya | `rrrsrrsrr` | 2/18 = 11 | Green power and a Swahili-speaking user base, but rents nearly every layer of machinery |

## Brazil: layer-by-layer

### Takeaway
Brazil holds Energy and Data, has partial positions in Minerals, Compute, Cloud and Models, and rents Chip tools, Chips and Applications from US firms. Its two strongest raw assets (rare-earth reserves, a ~90% renewable grid) are held back by Chinese refining dependence and transmission bottlenecks respectively.

### Cited Findings

**1. Minerals — `s` — who: China (rare-earth refining); domestic holder for niobium: CBMM. Confidence: medium. HARD CALL.**
- USGS lists Brazil's rare-earth reserves at 21,000,000 t (second only to China) but mine production of only 140 t (2023) and 20 t (2024) — [USGS, Mineral Commodity Summaries 2025: Rare Earths, 2025](https://pubs.usgs.gov/periodicals/mcs2025/mcs2025-rare-earths.pdf). Brazil's mining agency gives a lower figure of ~11.5 Mt TREO for 2025 — [ANM, Brazilian Mineral Summary 2026: Rare Earths, 2026](https://www.gov.br/anm/en/brazilian-mineral-summary-2026/rare-earths.pdf) (conflict unresolved; basis differs).
- Serra Verde (Pela Ema mine, Minaçu, Goiás) is the only commercial rare-earth producer; it ships concentrate to China for processing. China took >60% of Brazil's rare-earth exports in H1 2025. In Dec 2025 Serra Verde shortened its Chinese offtake contracts — [Reuters via Kitco, "Serra Verde cuts short China offtake deals", 2025](https://www.kitco.com/news/off-the-wire/2025-12-04/serra-verde-cuts-short-china-offtake-deals-approached-western-firms). In 2026 Serra Verde was acquired by USA Rare Earth with ~$2.7bn of US-government-agency backing and a 15-year US-backed offtake — [Bloomberg, "Serra Verde to Boost Output of Scarce Rare Earths Amid US Deal", 2026](https://www.bloomberg.com/news/articles/2026-04-23/serra-verde-to-boost-output-of-scarce-rare-earths-amid-us-deal). So the only producing rare-earth mine is now foreign (US) owned.
- Researchers say Brazil's rare earths will not loosen China's magnet grip this decade; Brazil lacks separation/magnet plants — [SCMP, 2026](https://www.scmp.com/news/china/article/3365504/brazils-rare-earths-will-not-loosen-chinas-magnet-grip-decade-researchers-say).
- Brazil produces ~93% of world niobium and holds ~66% of reserves — [USGS MCS 2026: Niobium](https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-niobium.pdf); [ANM, Brazilian Mineral Summary 2026: Niobium](https://www.gov.br/anm/en/brazilian-mineral-summary-2026/niobium.pdf). Niobium is processed domestically (ferroniobium), but it is not a core AI-chip input like gallium, germanium or rare earths.

**2. Chip tools — `r` — who: ASML (lithography); Synopsys/Cadence (EDA); Arm (IP). Confidence: high.**
- Brazil has no lithography or fab-equipment industry and has "given up the notion of building fabs for now", focusing on design, memory modules and packaging — [Semiconductor Engineering, "Brazil paves new semiconductor path"](https://semiengineering.com/brazil-paves-new-semiconductor-path). All advanced tools and EDA are imported.

**3. Chips — `r` — who: Nvidia (accelerators; TSMC for fabrication). Confidence: high.**
- Domestic activity is back-end only: HT Micron (assembly, packaging, test; BNDES funding to expand LPDDR5X memory packaging) and Smart Modular memory modules — [Dealroom/BNDES report on HT Micron](https://dealroom.co/news/156247-ht-micron-lands-16m-from-brazils-development-bank-for-memory-chips/). State-owned CEITEC designs chips but wafer fabrication is offshore — [Pesquisa FAPESP, "Brazil's chip-making dream"](https://revistapesquisa.fapesp.br/en/brazils-chip-making-dream/). No domestic AI accelerator; all GPUs imported (Santos Dumont upgrade used Eviden/Nvidia hardware — see Compute).

**4. Energy — `o` — who (domestic holder): Brazil's own grid (ONS-operated; Eletrobras and private generators); constraint is transmission. Confidence: medium-high.**
- Grid is roughly 90% renewable (hydro, wind, solar) — [Mongabay, "Brazil's unique data center boom rides on clean power", 2026](https://news.mongabay.com/2026/08/brazils-unique-data-center-boom-rides-on-clean-power-despite-social-burden/).
- Brazil has surplus generation: curtailment averaged 13.7% of real-time availability Jan–Aug 2025 (vs 9.7% Apr–Dec 2024); losses ~$370m in 2025 — [US ITA, "Brazil Energy Curtailment", 2025/26](https://www.trade.gov/market-intelligence/brazil-energy-curtailment); [pv magazine, 2025](https://www.pv-magazine.com/2025/09/12/brazilian-solar-sector-faces-rising-curtailment-grid-limits/).
- But transmission is the bottleneck: ONS has acknowledged rejecting data-centre connection requests in the Northeast and São Paulo; EPE counts 26.3 GW of data-centre connection requests to 2038 vs 105 GW peak demand (Feb 2025) — [Convergência Digital, "ONS admite fila e recusa..."](https://convergenciadigital.com.br/governo/ons-admite-fila-e-recusa-a-novos-pedidos-de-data-centers-no-nordeste-e-em-sao-paulo/); [US ITA, "Brazil Energy – Data Center"](https://www.trade.gov/market-intelligence/brazil-energy-data-center).

**5. Compute — `s` — who: Nvidia (chips) and US hyperscalers (AWS, Microsoft) who operate most GPU capacity. Confidence: medium. HARD CALL.**
- The public anchor is LNCC's Santos Dumont supercomputer, upgraded in 2025 with Eviden hardware as the first PBIA investment (fourfold capacity jump; ~575% above 2015 spec) — [Eviden/Atos press release, 2025](https://atos.net/en/2025/press-release_2025_07_09/santos-dumont-lncc-supercomputer-receives-fourfold-upgrade-as-the-first-step-in-the-brazilian-artificial-intelligence-plan). The bigger PBIA supercomputer (tender expected Oct 2025) was postponed for lack of infrastructure — [Gazeta do Povo](https://www.gazetadopovo.com.br/republica/compra-supercomputador-plano-estatal-ia-atrasa-falta-infraestrutura/). PBIA total: R$23bn over 2025–2028.
- Commercial capacity is large but mostly foreign-operated: Brazil holds ~48% of Latin America's operating DC capacity and 71% of capacity under construction (JLL) — [Forbes Brasil, 2026](https://forbes.com.br/forbes-money/forbes-real-estate/2026/03/brasil-lidera-expansao-data-centers-america-latina-ia/). Microsoft committed R$14.7bn (2024, 3 yrs), AWS R$10.1bn to 2034 — [CETIC.br, "Data centers in Brazil", 2025](https://www.cetic.br/media/docs/publicacoes/6/en-us/20251209175206/iso-y17-n4-data_centers_in_brazil.pdf).
- Some domestic GPU capacity exists (Magalu Cloud, Claro GPUaaS as an Nvidia Cloud Partner) — [Claro GPUaaS](https://www.claro.com.br/empresas/cloud-e-data-center/claro-gpu-aas).
- Announced, not built (does not count): TikTok/ByteDance data centre at Pecém, Ceará, >R$200bn, 200 MW first phase — [TikTok Newsroom, Dec 2025](https://newsroom.tiktok.com/tiktok-anuncia-seu-primeiro-data-center-na-america-latina-com-investimento-superior-a-200-billhoes?lang=pt-BR). Redata tax regime lapsed in Congress (early 2026) — [Dialogue Earth](https://dialogue.earth/en/energy/ai-for-whom-inside-brazils-data-centre-boom/).

**6. Cloud — `s` — who: AWS (market leader), then Microsoft Azure, Google Cloud. Confidence: medium (market-share data is weak). HARD CALL.**
- AWS is estimated at ~40–48% of the Brazilian cloud market (weak, non-primary source); domestic players (Locaweb, Magalu Cloud) trail — [PDP Spectra, "Cloud Adoption in Brazil", 2026](https://pdpspectra.com/blog/brazil-cloud-aws-azure-gcp-sovereign-2026). No Synergy figure for Brazil was found.
- All three US hyperscalers run São Paulo regions; Google committed $1.2bn to a three-zone region — [Mordor Intelligence, Brazil cloud market](https://www.mordorintelligence.com/industry-reports/brazil-cloud-computing-market).
- The state has domestic sovereign-cloud options: Serpro and Telebras; GSI directive bars private public-cloud operators like AWS from hosting classified data; but the government is also testing a federal sovereign cloud with Microsoft — [TechPolicy.Press, "Brazil is learning achieving tech sovereignty is easier said than done"](https://techpolicy.press/brazil-is-learning-achieving-tech-sovereignty-is-easier-said-than-done). Magalu Cloud (five DCs, 10x external revenue growth since 2025) — [DCD Brasil](https://www.datacenterdynamics.com/br/not%C3%ADcias/magalu-cloud-registra-crescimento-de-mais-de-dez-vezes-na-receita-externa-e-amplia-portf%C3%B3lio-de-ia/).

**7. Data — `o` — who (domestic holder): Brazilian state (gov data, LGPD) and Portuguese-language corpus builders (SoberanIA, Maritaca). Confidence: medium-high.**
- Portuguese is a high-resource language; domestic organisations have assembled large native corpora: SoberanIA's Soberano 1 was trained on a curated all-Portuguese dataset of ~500bn tokens (earlier reported 350bn) — [Teletime, 19 May 2026](https://teletime.com.br/19/05/2026/soberania-lanca-ia-generativa-em-portugues-com-foco-no-setor-publico/). Maritaca's Sabiá-4 used continued pre-training on a large Portuguese corpus plus a Brazilian legal corpus — [Sabiá-4 technical report, arXiv 2026](https://arxiv.org/html/2603.10213v1).
- Public-sector data (e.g. Serpro-run tax and identity systems) is held by the state; Serpro is building an LLM platform for government — [Mobile Time, "Serpro IA soberana", 2026](https://www.mobiletime.com.br/noticias/07/08/2026/serpro-ia-soberana/).

**8. Models — `s` — who: OpenAI (dominant model actually used); Meta/Qwen (open-weight bases). Confidence: medium.**
- Maritaca AI's Sabiá-3 (2024) claims frontier-level Portuguese performance at 3–4x lower token cost — [Sabiá-3 Technical Report, arXiv](https://arxiv.org/html/2410.12049v3); Sabiá-4 (2026) builds by continued pre-training — [arXiv 2603.10213](https://arxiv.org/html/2603.10213v1).
- SoberanIA (Piauí state) launched Soberano 1 (30B parameters) on 19 May 2026; MoU with Serpro to add it to the federal LLM platform; self-reported benchmarks only — [Teletime, 2026](https://teletime.com.br/19/05/2026/soberania-lanca-ia-generativa-em-portugues-com-foco-no-setor-publico/); [TI Inside, 2026](https://tiinside.com.br/en/19/05/2026/soberania-lanca-ecossistema-brasileiro-de-solucoes-de-ia/). Serpro said a from-scratch federal model depends on buying a supercomputer.
- Real domestic capability exists but adoption is small next to US models (see Applications).

**9. Applications — `r` — who: OpenAI (ChatGPT); Meta (Meta AI in WhatsApp). Confidence: high.**
- OpenAI says Brazil is in the top three countries for weekly ChatGPT usage, ~140m messages a day — [OpenAI, "Brazil's AI moment is here", 2025](https://openai.com/global-affairs/brazil-ai-moment-is-here).
- 52% of Brazilian smartphone users had talked to Meta AI on WhatsApp (present on 99% of phones) — [Mobile Time, Feb 2025](https://www.mobiletime.com.br/noticias/13/02/2025/meta-ai-chatgpt/).

### Inferences
- Minerals `s` vs `r`: "refining counts more than mining" and the chokepoint rule push toward `r` (rare-earth refining is in China; the only producing mine is now US-owned). I kept `s` because Brazil mines at scale, dominates niobium and refines it at home, and has real optionality; a strict reviewer could score `r` (dependency: China). If the cross-country scorer treats any China-refining dependence as `r`, change Brazil to `r`.
- Compute and Cloud are `s` under the brief's clause "foreign-operated infrastructure sits on its soil and under its law", plus genuine domestic actors (LNCC, Serpro, Magalu, Claro). Without that clause both would be `r` (US gatekeeper).
- Energy `o` despite transmission queues: the constraint is domestic (grid build-out), not foreign supply.

### Gaps
- No primary (Synergy/IDC) Brazil cloud market-share figure found; AWS ~40–48% is from a weak secondary source.
- No count of GPUs or AI-capable MW in Brazil; Santos Dumont post-upgrade petaflops not verified from primary source.
- CBMM ownership structure (partial Japanese/Korean/Chinese consortium stakes) not sourced here.
- No evidence found of gallium, germanium or high-purity quartz refining in Brazil.
- Usage share of Sabiá/Soberano vs ChatGPT not measured anywhere I found.

## Kenya: layer-by-layer

### Takeaway
Kenya rents almost every layer. Its strongest assets are a ~90% renewable grid (scored `s` because it is too small to host a large data centre) and legal control over its data, with Swahili corpora still thin and largely foreign-funded. The flagship Microsoft–G42 geothermal data centre has stalled and does not count.

### Cited Findings

**1. Minerals — `r` — who: China (global rare-earth refining); prospective developer at Mrima Hill is a US-linked consortium. Confidence: high.**
- Mrima Hill (Kwale) holds 48.7 Mt at 4.4% TREO and 5.8 Mt at 1.41% Nb2O5 per government tender documents; Cortec's 2013 licence was revoked and Kenya won the case — [Mining.com, "Kenya wins case against Cortec Mining"](https://mining.com/web/kenya-wins-case-cortec-mining-rare-earths-niobium-licence); [Zawya/Reuters, "Scramble on for $62bln rare earths, niobium in Kenya's Mrima Hill"](https://www.zawya.com/en/economy/scramble-on-for-62bln-rare-earths-niobium-in-kenyas-mrima-hill-1249930).
- In Nov 2026 Kenya picked a US consortium (reported as including ReElement Technologies) to develop it; no mining licence has been issued — [TimesLive/Reuters, 19 Nov 2026](https://www.timeslive.co.za/news/africa/2026-11-19-kenya-picks-us-consortium-for-critical-minerals-project/); [Nation, "Mrima Hill has not been licensed for mining"](https://nation.africa/kenya/blogs-opinion/blogs/mrima-hill-has-not-been-licensed-for-mining-here-is-what-happens-next-5635268). No production, no refining.

**2. Chip tools — `r` — who: ASML; Synopsys/Cadence; Arm. Confidence: high.**
- No fab-equipment, EDA or chip-IP industry found. (Absence of evidence; no specific source needed beyond the absence of any fab.)

**3. Chips — `r` — who: Nvidia. Confidence: high.**
- No chip design, fabrication or packaging of note; all accelerators imported.

**4. Energy — `s` — who (domestic): KenGen (~57% of supply); constraint is scale, with growing imports (Ethiopia, Uganda). Confidence: medium. HARD CALL.**
- Renewables supplied ~90% of generation (geothermal ~47% per IEA) in a ~3.3 GW system — [IEA, Kenya 2024: Executive Summary](https://www.iea.org/reports/kenya-2024/executive-summary). EPRA puts installed capacity at 3,192 MW — [AllAfrica, citing EPRA, Oct 2025](https://allafrica.com/stories/202510230129.html). EPRA data show geothermal's share fell to 39.8% in 2024 (from 44.6%) as imports rose sharply — [Business Daily Africa](https://www.businessdailyafrica.com/bd/corporate/industry/geothermal-dominance-shrinks-to-three-year-low-on-shut-plant-4981610) (conflicts with IEA's 47%; different period/method).
- Not adequate for large AI data centres: President Ruto said switching on the planned Microsoft–G42 data centre would require shutting off power for "half the country" — [Semafor, 6 May 2026](https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center).

**5. Compute — `r` — who: Nvidia (chips) and foreign clouds abroad (Microsoft/AWS regions in South Africa/Europe). Confidence: medium-high.**
- Largest local operator iXAfrica had ~2.25 MW IT capacity in use (NBOX1 campus designed for 22.5 MW; RMB financing to add 20 MW); Safaricom partnered with iXAfrica (May 2025) for "AI-ready" capacity — [ITWeb Africa, 2025](https://itweb.africa/article/rmbs-investment-in-ixafrica-signals-faith-in-kenyan-dc-market-growth/DZQ58vV81eNMzXy2); [Safaricom press release, 2025](https://www.safaricom.co.ke/media-center-landing/press-releases/safaricom-and-ixafrica-data-centres-enter-strategic-partnership-to-deliver-kenyas-first-ai-ready-infrastructure-for-enterprise-innovation). No public count of GPUs.
- Announced, not built (does not count): Microsoft–G42 $1bn Olkaria geothermal DC (100 MW initial, to 1 GW, Azure East Africa region), announced May 2024 — [Microsoft, 2024](https://news.microsoft.com/2024/05/22/microsoft-and-g42-announce-1-billion-comprehensive-digital-ecosystem-initiative-for-kenya/). Missed its May 2026 target and stalled over power capacity and capacity-payment guarantees; government says "not failed or withdrawn" — [Semafor, 2026](https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center); [Tom's Hardware, 2026](https://www.tomshardware.com/tech-industry/microsofts-1-billion-kenya-data-center-stalls-over-disagreements-on-power-capacity).

**6. Cloud — `r` — who: AWS and Microsoft Azure (served from out-of-country regions). Confidence: medium.**
- No hyperscaler cloud region in Kenya found: the Azure East Africa region depends on the stalled Olkaria project; Oracle plans a Nairobi region hosted by iXAfrica (announced) — [DCD, Kenya tag](https://www.datacenterdynamics.com/en/tags/kenya/); [Baxtel, Kenya market](https://baxtel.com/regions/kenya). Safaricom's own DC capacity ~9.1 MW (plans to 35 MW) — [Baxtel](https://baxtel.com/regions/kenya). Domestic cloud exists but is small.

**7. Data — `s` — who: Mozilla Foundation / Google / Lacuna Fund (foreign funders and collectors of Swahili data). Confidence: medium.**
- Kenya has legal control via the Data Protection Act 2019 (cross-border transfer obligations) — [DLA Piper, Data Protection in Kenya](https://www.dlapiperdataprotection.com/?c=KE&t=law). The National AI Strategy 2025–2030 makes data one of three pillars (governance framework, training datasets, local languages) — [Kenya AI Strategy 2025–2030 (PDF)](https://www.data4sdgs.org/sites/default/files/2025-06/Kenya_AI_Strategy_2025_2030.pdf).
- Swahili data is thin: Mozilla Common Voice 25.0 Swahili has 1,064 hours (392 validated), with only 6,487 clips tagged Kenyan Kiswahili — [Mozilla Data Collective, Common Voice 25.0 Swahili, 2026](https://datacollective.mozillafoundation.org/datasets/cmn3ailbd008nmb07mjyu3xro). Lacuna Fund financed Kenyan text/speech datasets — [Lacuna Fund](https://lacunafund.org/?p=6651).

**8. Models — `r` — who: Meta (Llama base weights); OpenAI for the models actually used. Confidence: medium-high.**
- Jacaranda Health's UlizaLlama is a Swahili maternal-health model fine-tuned on Meta's Llama 3, not a domestically trained foundation model; it serves 12,000–15,000 queries/day — [NeurIPS 2025 demo](https://neurips.cc/virtual/2025/124945); [NPR, Sept 2026](https://www.npr.org/2026/09/17/nx-s1-5962840/artificial-intelligence-ai-chatbot-pregnancy-maternal-health). No Kenyan foundation model found.

**9. Applications — `r` — who: OpenAI (ChatGPT). Confidence: high.**
- DataReportal/Meltwater (July 2025) ranked Kenya first globally for ChatGPT use; 42.1% of internet users 16+ used it in the past month — [Business Daily Africa, 2025](https://www.businessdailyafrica.com/bd/corporate/technology/kenyans-top-global-rankings-for-chatgpt-use-5131796). Microsoft's diffusion data give much lower general AI use (8.1% H2 2025) — [Citizen Digital](https://citizen.digital/article/kenya-leads-ai-use-in-east-africa-but-still-below-global-average-microsoft-n375744) (different methodology).

### Inferences
- Energy `s` rather than `o`: generation is domestic and green, but the bar is "power for large data centres", and the head of state said one 100 MW site would overload the grid. Rising imports add a modest foreign dependency. A reader could argue `o` (domestic control) — flag.
- Compute `r` rather than `s`: there are colocation facilities on Kenyan soil, but AI accelerator capacity is negligible; if the scorer counts colocation as compute, it could move to `s`.
- Data `s`: legal control is domestic, but usable Swahili and local-language corpora are small and mostly built with foreign funding; English data is foreign-produced.

### Gaps
- No public count of GPUs or AI-capable MW in Kenya.
- No primary EPRA 2025 figure on geothermal capacity or power imports from Ethiopia was read in full.
- Whether AWS or Google operate any in-country edge/Local Zone in Nairobi was not confirmed.
- Composition of the Mrima Hill winning consortium differs between reports (Frontier Minerals vs ReElement Technologies group).

## Hard calls (summary)
1. **Brazil Minerals (`s`, could be `r`)** — huge reserves and niobium dominance vs. Chinese refining and a now US-owned mine.
2. **Brazil Compute and Cloud (`s`, could be `r`)** — depends on applying the "foreign infrastructure on its soil under its law" clause; US hyperscalers dominate, but Serpro, LNCC, Magalu and Claro are real domestic actors.
3. **Brazil Models (`s`)** — Sabiá and Soberano are genuinely domestic (Soberano trained on ~500bn Portuguese tokens) but little used compared with ChatGPT.
4. **Kenya Energy (`s`, could be `o`)** — green and domestic but too small for large data centres.
5. **Kenya Compute (`r`, could be `s`)** — colocation exists, accelerator capacity does not; Microsoft–G42 stalled.

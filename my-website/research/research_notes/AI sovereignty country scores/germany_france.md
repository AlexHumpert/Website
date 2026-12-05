# AI sovereignty scores: Germany and France (nine layers)

As of December 2026, using the most recent full year (2025) where possible. Announced but unbuilt capacity is listed but does not count. Under the brief's rule, EU-pooled capacity makes a member's layer shared (`s`), not owned.

**Summary (codes run from Minerals to Applications)**

| Country | Code | Score (o=2, s=1, r=0; /18 scaled to 100) | One-line verdict |
|---|---|---|---|
| Germany | `rsrssrosr` | 6/18 = 33 | Builds the machines that make the chips, but rents the chips, cloud and assistants |
| France | `rsrossoor` | 8/18 = 44 | Has its own power and its own model maker (Mistral), but rents the chips, cloud and the assistant people use |

Per-layer quick view:

| Layer | Germany | Who (DE) | Conf. | France | Who (FR) | Conf. |
|---|---|---|---|---|---|---|
| Minerals | r | China | high | r | China | high |
| Chip tools | s | ASML (NL, which depends on Zeiss and Trumpf in DE); US EDA (Synopsys, Cadence) | medium | s | ASML (NL); US EDA (Synopsys, Cadence) | medium |
| Chips | r | Nvidia (made by TSMC) | high | r | Nvidia (made by TSMC) | high |
| Energy | s | EU grid and imports, France among them | medium | o | EDF (domestic nuclear) | high |
| Compute | s | Nvidia hardware; EuroHPC (EU) | medium | s | Nvidia hardware; EuroHPC (EU) | medium |
| Cloud | r | AWS, Microsoft, Google (US) | medium (hard call) | r | AWS, Microsoft, Google (US) | medium (hard call, closest to s) |
| Data | o | German public institutions and publishers | low–medium | o | French public institutions and publishers | low–medium |
| Models | s | OpenAI, Google (US) and Mistral (FR, EU peer) | low–medium (hard call) | o | Mistral AI | medium |
| Applications | r | OpenAI (ChatGPT) | high | r | OpenAI (ChatGPT) | high |

---

## Layer 1: Minerals (gallium, germanium, rare earths, and their refining)

### Takeaway
Both countries rent this layer from China (`r`, high confidence). Neither has meaningful domestic refining of gallium, germanium or rare earths, and the EU as a whole draws most of its supply of these materials from China.

### Cited Findings
- The European Court of Auditors' 2026 report lists China as the source of 71% of EU gallium supply and 45% of EU germanium supply — [ECA Special Report 04/2026, European Court of Auditors, 2026](https://www.eca.europa.eu/ECAPublications/SR-2026-04/SR-2026-04_EN.pdf). A Commission page gives 77% for gallium instead, so the two sources conflict — [Critical raw materials, European Commission](https://commission.europa.eu/topics/competitiveness/critical-raw-materials_en).
- The EU gets 100% of its heavy rare earths from China — [Critical raw materials infographic, Council of the EU](https://consilium.europa.eu/en/infographics/critical-raw-materials/).
- A Commission RESourceEU table gives about 90% current dependence for permanent magnets, with a target of 80% — [RESourceEU document, European Commission](https://single-market-economy.ec.europa.eu/document/download/e9ac2181-0dc7-4e61-a964-ba0a39c2aea8_en).
- China accounts for over 90% of global rare-earth refining. The EU sources more than 20% of its imports of twelve critical raw materials from China, and more than 50% for five — [EUISS Chaillot Paper 189, EU Institute for Security Studies, 2026](https://www.iss.europa.eu/sites/default/files/2026-05/CP_189_0.pdf).
- The CRMA's 2030 targets are 10% EU extraction, 40% processing and 25% recycling. These are targets, not current capacity — [The Critical Raw Materials Act, Council of the EU](https://www.consilium.europa.eu/policies/the-critical-raw-materials-act/).
- China's October 2025 rare-earth export controls further escalated its practice of denying critical-material exports for defence end use — [EUISS Chaillot Paper 189, 2026](https://www.iss.europa.eu/sites/default/files/2026-05/CP_189_0.pdf).

### Inferences
- Germany: `r`, who = China. Even with EU pooling, there is no EU capacity to pool for refined gallium, germanium or heavy rare earths, so the state is `r` and not `s`. Confidence: high.
- France: `r`, who = China. Same reasoning. Confidence: high.
- Rare-earth separation at La Rochelle (Solvay, Belgian-owned) and the Carester/Caremag project in Lacq may later move France slightly. They are not sourced here and are too small or unbuilt to change the call.

### Gaps
- I found no country-level (as opposed to EU-level) import shares for Germany or France for these materials.
- I did not source the status of Solvay La Rochelle, Caremag or any German germanium or gallium recovery projects. Germany's historical gallium production (Stade) is not sourced here either.
- High-purity quartz comes mostly from the US (Spruce Pine) and is not sourced here. It would reinforce `r`, but with a different "who".

## Layer 2: Chip tools (lithography, fab equipment, EDA, IP)

### Takeaway
Both are `s` through the EU pool. ASML (Netherlands) holds the EUV monopoly, and German firms are irreplaceable suppliers to it (Zeiss optics, Trumpf EUV laser). EDA is a US chokepoint (Synopsys, Cadence), partly offset by Siemens EDA, a unit of a German company. France contributes less (Soitec substrates, CEA-Leti research), so France is the weaker `s`.

### Cited Findings
- The Big 3 EDA vendors (Synopsys, Cadence, Siemens EDA) hold over 85% of the market combined. Estimated revenue for calendar 2025: Synopsys about $8B including Ansys, Cadence $5.3B, Siemens EDA about $2.2–2.5B. Synopsys Design Compiler holds about 84–85% of synthesis — [EDA Market Primer, SemiAnalysis, 2025](https://newsletter.semianalysis.com/p/eda-market-primer) (paid newsletter estimates).
- Siemens' Calibre has at least two-thirds of its market (physical verification for manufacturing) — [Inside the EDA growth story, SEMI](https://www.semi.org/en/blogs/inside-the-eda-growth-story-and-ai-impact-a-chat-with-jay-vleeschhouwer-of-griffin-securities).
- ASML's EUV steppers are the best-known example of a market controlled by "very few, ideally one" companies. ASML has about 5,000 suppliers, about 200 of them critical, including Zeiss (optics) and Trumpf (laser light source) — [Kleinhans, IGCC Working Paper, UC Institute on Global Conflict and Cooperation, 2022](https://ucigcc.org/wp-content/uploads/2022/12/kleinhans-working-paper_-IGCC-2022-1.pdf).
- In September 2025 ASML invested €1.3B in Mistral AI and became its largest shareholder (about 11%). This ties the Dutch tool monopoly to the French model maker — [ASML, Mistral AI enter strategic partnership, ASML, 2025](https://www.asml.com/en/news/press-releases/2025/asml-mistral-ai-enter-strategic-partnership?ppc=EML-15).

### Inferences
- Germany: `s`. Who = ASML (Netherlands) for lithography, and Synopsys and Cadence (US) for EDA. The dependence runs both ways: ASML cannot build EUV tools without Zeiss and Trumpf, so Germany holds a chokepoint inside the chokepoint. Siemens EDA is German-owned, though much of its engineering is the former US Mentor Graphics. Confidence: medium.
- France: `s`. Who = ASML (Netherlands) and Synopsys and Cadence (US). France has no lithography or EDA vendor of scale. Its `s` comes from EU pooling of ASML. Soitec (SOI wafers) is a materials input, not a tool. Confidence: medium, and a stricter reader could score `r` with the US as EDA gatekeeper.
- Hard call (both): under the chokepoint rule, US EDA licensing (the US used EDA export controls against China in 2025) could make this `r`. I kept `s` because EU-pooled ASML plus German optics and lasers is real, non-substitutable leverage, and Siemens EDA offers a partial non-US EDA alternative.

### Gaps
- No market-share figures were found for Zeiss SMT or Trumpf in EUV. Both are understood to be sole suppliers to ASML, but that is not confirmed by a primary source here.
- Arm-core IP dependence (UK/SoftBank) was not researched.

## Layer 3: Chips (AI accelerators, HBM, advanced packaging, fabs)

### Takeaway
Both rent this layer (`r`, high confidence). The gatekeeper is Nvidia (with TSMC behind it). German and French fabs make power, automotive and mature-node chips, not AI accelerators, HBM or advanced packaging.

### Cited Findings
- ESMC Dresden (TSMC 70%; Bosch, Infineon, NXP 10% each; about €10B, with €5B in German subsidies) targets 12/16 nm and 22/28 nm for automotive and industrial chips. Production is due in late or autumn 2027, at 40,000 wafers per month at full output — [TSMC Dresden fab wraps structural build, TrendForce, 2025](https://www.trendforce.com/news/2025/11/20/news-tsmc-dresden-fab-reportedly-wraps-structural-build-eyes-equipment-move-in-in-2h26/); [ESMC: 5 billion euros approved, heise, 2024](https://heise.de/-9841754).
- JUPITER, Germany's flagship system, runs on about 24,000 Nvidia GH200 Grace Hopper superchips — [JUPITER officially propels Europe into exascale era, EuroHPC JU, 2025](https://www.eurohpc-ju.europa.eu/jupiter-officially-propels-europe-exascale-era-2025-11-17_en).
- Telekom's Munich AI factory uses nearly 10,000 Nvidia Blackwell GPUs — [Germany's first AI factory for industry goes into operation, Deutsche Telekom, 2026](https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/2/germany-s-first-ai-factory-for-industry).
- Mistral's own data centre runs on Nvidia GB200/GB300 parts (reported as 13,800 to 18,000 GPUs) — [France Advances Europe's AI Future With NVIDIA Technologies, NVIDIA, 2025](https://blogs.nvidia.com/blog/france-advances-europes-ai-future/).

### Inferences
- Germany: `r`, who = Nvidia. Infineon, GlobalFoundries Dresden and Bosch are strong in power and mature-node chips, but none supply AI accelerators or HBM. ESMC is not built (2027) and will not make AI-class nodes anyway. Confidence: high.
- France: `r`, who = Nvidia. STMicroelectronics (Crolles, Franco-Italian) makes FD-SOI and mature-node chips, with no AI accelerators or HBM. Confidence: high.
- Every national AI system in both countries (JUPITER, Jean Zay, Telekom's AI factory, Mistral Compute) is Nvidia-based. That makes Nvidia, and through it TSMC and the US export-licensing regime, the single gatekeeper.

### Gaps
- I did not independently source GlobalFoundries Dresden or the status of Infineon's Dresden Smart Power Fab. Neither changes the call.
- European accelerator start-ups (for example SiPearl's Rhea CPU, used in Jupiter-class systems; Openchip; VSORA in France) were not researched. None is deployed at scale as far as I found.

## Layer 4: Energy

### Takeaway
France holds this layer (`o`): record nuclear output, a record net export balance and among the EU's lowest industrial prices. Germany is `s`: it has large domestic generation but saturated grid connections in its data-centre hub, long connection queues, higher prices, and it relies on imports (including from France) through the EU grid.

### Cited Findings
- France 2025: nuclear output of 373 TWh (68.1% of the mix), low-carbon generation at a record 521.1 TWh (95.2%), and a record net export balance of 92.3 TWh (CRE reports 92.5 TWh). Demand stayed flat, below pre-crisis levels — [Bilan électrique 2025, RTE, 2026](https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf); [Annual review 2025: trade, RTE](https://analysesetdonnees.rte-france.com/en/annual-review-2025/trade).
- German industrial power prices are around the European average, while France's are "significantly lower" (Prognos for the Bavarian government) — [Clean Energy Wire, 2025](https://www.cleanenergywire.org/news/german-industry-power-price-within-european-average-france-significantly-lower-report).
- The German 2025 average day-ahead wholesale price was €89.32/MWh. France was Germany's second-largest electricity supplier, at 13.7 TWh — [SMARD (Bundesnetzagentur), 2026](https://www.smard.de/page/en/topic-article/217400/219038).
- German data-centre operators pay about 23 ct/kWh, about a quarter more than in other EU states (eco study cited by Bitkom; industry-commissioned) — [heise, 2026](https://heise.de/-11196205).
- In the Frankfurt/Main region, data-centre operators have already secured all available power capacity (Frankfurt IHK). Rheinenergie cites 10–15 years for data-centre connections, and the IEA cites up to a decade in hubs like Frankfurt. Operators are building their own gas plants, for example CyrusOne's 61 MW plant in Frankfurt — [AlgorithmWatch, 2025](https://algorithmwatch.org/en/germany-data-center-boom/); [Clean Energy Wire](https://www.cleanenergywire.org/news/data-centres-germany-planning-own-fossil-fuel-plants-citing-slow-grid-connections-report).
- Germany is moving its grid queue from first-come to "first-ready" (the Reifegradverfahren) — [Freshfields, 2025](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/powering-the-ai-boom-germanys-reifegradverfahren-and-the-shift-from-first-come-102o0cw).

### Inferences
- France: `o`, holder = EDF (state-owned nuclear fleet) with RTE (grid). A surplus of about 92 TWh a year is roughly ten Mistral-scale campuses of headroom on paper. Confidence: high. Caveat: uranium is imported, but from diversified suppliers and with stockpiles, so no single country can cut it off within a year (not sourced here).
- Germany: `s`, who = EU grid and neighbours (France among them). Generation is mostly domestic and there is no single foreign gatekeeper. The problem is the bar ("room to build more" at national scale): grid connections in the main hub are exhausted, waits run to 10+ years, and prices are high. A reader focused on generation could score `o`. A reader focused on gas imports could argue the US (LNG) or Norway as "who", but neither is a single gatekeeper. Confidence: medium.

### Gaps
- I found no Eurostat or Bundesnetzagentur figure comparing German and French industrial prices in €/MWh for 2025.
- I did not source French grid-connection times for data centres (France designated fast-tracked "turnkey" data-centre sites in 2025, not verified here).

## Layer 5: Compute (AI-capable data centres in the country)

### Takeaway
Both are `s`. Each has real, nationally significant GPU capacity run by domestic operators (JUPITER, Telekom's AI factory, Jean Zay, Mistral Compute). But part of it is EU-pooled (EuroHPC co-owns JUPITER and runs the AI Factories), and all of it runs on Nvidia hardware.

### Cited Findings
- JUPITER (Jülich) is Europe's first exascale system: Eviden BullSequana XH3000 with about 24,000 Nvidia GH200, inaugurated September 2025 and procured through the EuroHPC Joint Undertaking — [EuroHPC JU, 2025](https://www.eurohpc-ju.europa.eu/jupiter-officially-propels-europe-exascale-era-2025-11-17_en).
- The JUPITER AI Factory was selected in March 2025 under the EuroHPC AI Factories programme — [Fraunhofer IAIS, 2025](https://www.iais.fraunhofer.de/en/press-events/press-releases/press-release-250312.html).
- Deutsche Telekom's Industrial AI Cloud in Munich went into operation in February 2026: nearly 10,000 Nvidia Blackwell GPUs, up to 0.5 exaFLOPS, about €1B with Nvidia and SAP's software stack. Telekom says it raises Germany's AI computing capacity by about 50% — [Deutsche Telekom, 2026](https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/2/germany-s-first-ai-factory-for-industry).
- France: Jean Zay (CNRS/IDRIS, GENCI) is the national public AI supercomputer and was used to pretrain the Lucie models. AI Factory France, led by GENCI, opens it to start-ups. Alice Recoque, Europe's second exascale system, is under construction at GENCI and is not counted — [NVIDIA, 2025](https://blogs.nvidia.com/blog/france-advances-europes-ai-future/).
- Mistral Compute: a 44 MW site at Bruyères-le-Châtel (Essonne) financed with an $830M loan from mostly French banks, plus a 10 MW inference site at Les Ulis. Sources conflict on chips (13,800 GB300 vs 18,000 GB200) and on timing (Q2 vs H2 2026). The 1.4 GW "Campus AI" with MGX and Bpifrance is announced, not built — [SiliconANGLE, 2026](https://siliconangle.com/2026/03/30/llm-developer-mistral-ai-raises-830m-debt-financing-add-data-center-capacity/); [NVIDIA, 2025](https://blogs.nvidia.com/blog/france-advances-europes-ai-future/).

### Inferences
- Germany: `s`, who = Nvidia (hardware) and EuroHPC (pooled ownership). Telekom's "+50%" claim implies a national AI base of only about 20,000 GPU-equivalents before 2026. That is small against national demand, which hyperscalers mostly serve from their own Frankfurt regions. Confidence: medium.
- France: `s`, who = Nvidia and EuroHPC. Mistral's own site is a genuine domestically controlled capacity step, though its operating status in late 2026 is not independently confirmed. Confidence: medium.
- Neither gets `o`, because a single foreign supplier (Nvidia, under US export licensing) controls the hardware refresh, and capacity is far below what each economy uses through US clouds.

### Gaps
- No Epoch AI or other independent tally of total GPU capacity by country was found for either country.
- Jean Zay's current GPU count (after the 2024 H100 extension) was not sourced.
- AI Gigafactory selections (EU) are announced or planned only.

## Layer 6: Cloud

### Takeaway
Both are `r`, with US hyperscalers as gatekeeper. This is a hard call, and France is closest to `s`. AWS, Microsoft and Google hold about 70% of the European market, and European providers hold about 15%. Domestic providers exist and are growing (SAP, Deutsche Telekom/T-Systems, STACKIT, IONOS; OVHcloud, Scaleway, Outscale) but serve niches.

### Cited Findings
- European providers' share of their home market fell from 29% (2017) to about 15% (2022) and has stayed there since. Amazon, Microsoft and Google hold about 70%. The largest European providers are SAP and Deutsche Telekom, at about 2% each. The European market was €61B in 2024 and €36B in H1 2025 — [European cloud providers' local market share now holds steady at 15%, Synergy Research Group, 2025](https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15).
- Synergy's chief analyst says European providers "are unlikely to move the needle much" on share and mostly serve local customers with specific needs, sometimes as partners of US hyperscalers — [Synergy Research Group, 2025](https://srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15).
- Germany: 78% of firms say Germany is too dependent on US hyperscalers and 82% want large German or European providers (Bitkom Cloud Report 2025, 604 firms). Only 8% would accept losing functions to switch — [Bitkom, 2025](https://www.bitkom.org/Presse/Presseinformation/Wirtschaft-ruft-nach-deutscher-Cloud); [heise, 2025](https://heise.de/-10440468).
- France: the Autorité de la concurrence found the sector dominated by AWS, Google Cloud and Microsoft Azure. It names OVHcloud, Scaleway and 3DS Outscale as French pure players — [Opinion 23-A-08 on cloud, Autorité de la concurrence, 2023](https://www.autoritedelaconcurrence.fr/sites/default/files/2023-06/Resume_Avis_Cloud%20EN_final_2023_2906.pdf).

### Inferences
- Germany: `r`, who = AWS, Microsoft, Google (US). Brief rule 1 applies: Frankfurt hyperscaler regions do not make Germany's cloud German. STACKIT (Schwarz), IONOS, T-Systems and SAP are real, but they cannot carry national AI workloads today. Confidence: medium.
- France: `r`, who = AWS, Microsoft, Google (US). OVHcloud is Europe's largest home-grown IaaS provider, and the SecNumCloud certification channels sensitive state workloads to French providers. That is why France is closer to `s` than Germany. Confidence: medium-low. A reader applying "real domestic capability but partial" could defensibly score both `s`. Scoring them differently would need France-specific share data that I could not find.
- Bleu (Orange/Capgemini running Microsoft) and S3NS (Thales running Google), and in Germany Delos (SAP running Microsoft), are hybrid "sovereign" clouds that run US stacks under local control. They fit the `s` bullet "foreign-operated infrastructure on its soil, under its law", but they are not yet significant in share.

### Gaps
- No country-level Synergy or Canalys share figures for Germany or France were found. Bitkom's Cloud Report 2026 may contain them but was not read in full. A web-tech ranking (wmtips) showing OVHcloud at 29.8% in France measures website hosting, not cloud spend, and is excluded.

## Layer 7: Data

### Takeaway
Both score `o`, at low to medium confidence. Each has large native-language corpora, national public-sector and cultural data, and domestic initiatives building open training sets (OpenGPT-X/Teuken in Germany, OpenLLM-France/Lucie in France). The rights to use data are set by EU law (GDPR, the copyright DSM directive), which is shared but is regulation and so outside the score.

### Cited Findings
- Teuken-7B (OpenGPT-X, led by Fraunhofer) was trained from scratch on 6 trillion tokens across all 24 official EU languages. Its data comes from FineWeb-Edu plus a private dataset that OpenGPT-X built itself — [Teuken-7B-Base & Teuken-7B-Instruct, arXiv, 2024](https://arxiv.org/html/2410.03730v3); [Fraunhofer IAIS, 2024](https://www.iais.fraunhofer.de/en/press-events/press-releases/press-release-241126.html).
- The Lucie Training Dataset (OpenLLM-France) collects texts in French, English, Spanish, German and Italian. It is published on Hugging Face under CC-BY-NC-SA-4.0, and Lucie-7B was trained on Jean Zay — [The Lucie-7B LLM and the Lucie Training Dataset, arXiv, 2025](https://arxiv.org/html/2503.12294v1).

### Inferences
- Germany: `o`, holder = German public institutions, publishers and research consortia (for example Fraunhofer/OpenGPT-X). No foreign actor can cut off German-language text. Confidence: low–medium.
- France: `o`, holder = French public institutions (BnF, INA, data.gouv.fr; not sourced here) and OpenLLM-France. Confidence: low–medium.
- Hard call: dependence on US-hosted web crawls (Common Crawl; FineWeb is Hugging Face) and on EU-level data law could argue for `s`. I kept `o` because the brief scores capability, not regulation, and native-language and public-sector data are domestically held.

### Gaps
- I found no source quantifying German- or French-language share of training corpora, nor any source on BnF or Gallica data being licensed for AI training.
- Public-sector data-access statistics (for example the EU Open Data Maturity index) were not researched.

## Layer 8: Models

### Takeaway
France holds this layer (`o`) through Mistral AI, which trains its own competitive general-purpose models and is Europe's most valuable AI lab. Kyutai and others add depth. Germany is `s`. Aleph Alpha has abandoned frontier LLMs and is merging into Canada's Cohere. Black Forest Labs is world-class but only in image and video. For general LLMs Germans rely on US models or France's Mistral.

### Cited Findings
- In September 2025 Mistral raised €1.7B at an €11.7B post-money valuation. ASML invested €1.3B (about 11%) and became its largest shareholder — [Mistral AI raises 1.7B€, Mistral AI, 2025](https://mistral.ai/fr/news/mistral-ai-raises-1-7-b-to-accelerate-technological-progress-with-ai); [ASML, 2025](https://www.asml.com/en/news/press-releases/2025/asml-mistral-ai-enter-strategic-partnership?ppc=EML-15).
- Aleph Alpha abandoned development of large language models to focus on specialised enterprise AI. In April 2026 it agreed to combine with Cohere, and a definitive agreement was signed on 16 September 2026. Cohere shareholders get about 90% of the combined company. There will be dual headquarters in Berlin and Toronto. Schwarz Group invests $600M in Cohere. The deal was still subject to regulatory approval when last reported — [TechCrunch, 2026](https://techcrunch.com/2026/04/25/why-cohere-is-merging-with-aleph-alpha/); [Baker McKenzie, 2026](https://www.bakermckenzie.com/en/newsroom/2026/09/cohere-business-combination-aleph-alpha).
- Black Forest Labs (Freiburg; FLUX image models) raised $300M at a $3.25B post-money valuation in December 2025. A reported $140M contract with Meta (September 2025) shows real foreign adoption — [TechCrunch, 2025](https://techcrunch.com/2025/12/01/black-forest-labs-raises-300m-at-3-25b-valuation); [Sacra](https://sacra.com/research/black-forest-labs).
- Teuken-7B is a German public research model. It is not in wide real-world use — [Fraunhofer IAIS, 2024](https://www.iais.fraunhofer.de/en/press-events/press-releases/press-release-241126.html).

### Inferences
- France: `o`, holder = Mistral AI. It meets the "adequate, not frontier" bar: domestically trained general-purpose LLMs used by French institutions and enterprises. Its largest shareholder is Dutch (ASML, EU), which does not change control. Confidence: medium. Caveat: training still runs on Nvidia hardware, which belongs to the Chips layer.
- Germany: `s`, who = OpenAI and Google (US) for general LLMs, with Mistral (France, EU peer) as the main European alternative. The partial domestic capability is Black Forest Labs (image) and research models (Teuken). After the Cohere deal, Aleph Alpha is part of a Canada-majority company. Confidence: low–medium. This is a hard call: a reader who scores only general-purpose LLMs would give `r`.
- Open weights (Llama, Qwen, Mistral) can be run locally in both countries. That softens dependence but is outside the score.

### Gaps
- I did not research Mistral's 2026 model releases or benchmark position (for example Mistral Large 3), or Kyutai and H Company.
- Usage of Mistral models via the API by German institutions was not quantified.

## Layer 9: Applications

### Takeaway
Both rent this layer from OpenAI (`r`, high confidence). ChatGPT dominates in both countries. Domestic apps (Le Chat in France, DeepL in Germany) are in real use but small, or narrow in what they do.

### Cited Findings
- France: in September 2025 about 38% of French people used a conversational AI. ChatGPT had 21.6M unique visitors, against Google Gemini 2.8M, Mistral's Le Chat 1.5M and Perplexity 1.3M. Le Chat's audience is about 7% of ChatGPT's — [Médiamétrie, 2025](https://www.mediametrie.fr/en/young-people-forefront-conversational-ai-revolution).
- Le Chat's February 2025 mobile launch drew 1M downloads in two weeks and briefly topped the French App Store. France is Mistral's strongest market, but Mistral still accounts for only 0.85% of AI-referred web visits there — [SE Ranking, 2026](https://seranking.com/blog/mistral-ai-traffic-research/).
- Germany: 85% of German generative-AI users use ChatGPT, against Gemini 33%, Copilot 26%, DeepL 20% and Meta AI 18% (TÜV Verband/Forsa, October 2025). In 2026 ChatGPT is at 76% and Gemini at 60%, with DeepL at 21% — TÜV Verband / Forsa AI studies 2025 and 2026, as reported in search results. The exact primary URL was not verified, and the heise link https://heise.de/-10792662 may cover a related shadow-AI story, so check before citing. In Bitkom's May 2025 survey of 1,005 people, 67% use generative AI, 43% ChatGPT, 39% Copilot and 28% Gemini — [Bitkom, 2025](https://www.bitkom.org/Presse/Presseinformation/KI-Nutzung-boomt-Angst-vor-Abhaengigkeit-Ausland-gross).

### Inferences
- Germany: `r`, who = OpenAI. DeepL (Cologne) is a genuinely domestic AI app used by about one in five AI users, but it does translation, not general assistance. No German general assistant appears in usage surveys. Confidence: high.
- France: `r`, who = OpenAI. Le Chat is real and French, but at about 7% of ChatGPT's reach it does not meet "most of the country's own needs". Confidence: high.
- The main US alternatives (Gemini, Copilot) are also US-based, so "the US" is the country gatekeeper even if OpenAI's share falls.

### Gaps
- No German usage figures for Le Chat were found. Neither TÜV nor Bitkom lists it.
- Enterprise and public-sector assistant use (for example Albert, the French administration's assistant, or Copilot inside German firms) was not quantified.

---

**Hard calls, collected:**
1. **Cloud (both, r vs s).** US hyperscalers hold about 70% of the European market, which points to `r`. Real domestic providers and SecNumCloud/Delos-style hybrid clouds point to `s`. I scored `r` for both to stay consistent. France is the closer one.
2. **Germany Models (s vs r).** The `s` rests on Black Forest Labs (image) and the EU-peer Mistral alternative. For general LLMs alone, the call is `r`.
3. **Germany Energy (s vs o).** Generation is domestic, but there is no room to connect large data centres in the main hub and prices are high.
4. **Chip tools (s vs r).** EU-pooled ASML, plus Germany's Zeiss and Trumpf chokepoints, versus US EDA dominance. France is the weaker `s`.
5. **Data (o vs s).** Native-language data is domestic, but corpora rely on US-hosted web crawls and the data rules are set at EU level.

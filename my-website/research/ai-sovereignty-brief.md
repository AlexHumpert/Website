# Research brief: scoring 10 countries on AI sovereignty

## What this is for

The scores go into an interactive figure in an essay, "How much of the AI stack does a country own?". The figure splits AI into nine layers, from the minerals in the ground to the apps people use. Each country gets one of three states for each layer. The essay's thesis is **"Sovereignty is about who you have to ask."** So for every layer a country does not hold, we also need to know who it depends on.

The audience is general but informed. Every call has to hold up when a specialist reads it, so sources and reasoning matter more than polish.

## The countries

| Country | Why it is in the set |
|---|---|
| United States | Sets the upper bound: it holds most layers and is the "who" for many other countries |
| China | The other pole: export controls are pushing it to build every layer itself |
| Germany | An industrial power inside the EU, with strong energy and engineering but little cloud or models |
| France | An EU peer of Germany, with nuclear power, Mistral and an explicit state push for sovereignty |
| Taiwan | Makes most of the world's advanced chips but rents most other layers, which makes it the sharpest asymmetry |
| South Korea | Has memory chips (Samsung, SK Hynix), its own platforms (Naver, Kakao) and its own models |
| India | A large market with a state compute programme (IndiaAI), domestic models and digital public infrastructure, but few chips |
| United Arab Emirates | Buys its way in with capital and energy (G42, Falcon, large US-partnered data centres) |
| Brazil | A large Global South democracy with critical minerals, a national AI plan and mostly foreign cloud |
| Kenya | Africa's tech hub, with geothermal power and new data-centre deals, but rents almost everything else |

If a country proves impossible to source, swap it for one that keeps the set diverse:
- Japan, for Asia
- Saudi Arabia, for the Gulf
- Nigeria or South Africa, for Africa
- Indonesia, for minerals
- the UK, for a non-EU European country

## The nine layers

Score the layers bottom to top. The names must match exactly, because the figure reads them.

| # | Layer | What it covers |
|---|---|---|
| 1 | Minerals | Gallium, germanium, rare earths, high-purity quartz, plus refining (refining counts more than mining) |
| 2 | Chip tools | Lithography and other fab equipment, EDA software, and chip IP such as Arm cores |
| 3 | Chips | AI accelerators and the memory and fabs behind them: design, fabrication, HBM and advanced packaging |
| 4 | Energy | Reliable power available for large data centres, including the grid and room to build more |
| 5 | Compute | AI-capable data centres in the country: GPU and accelerator capacity |
| 6 | Cloud | The platforms that rent that compute out: hyperscalers and national or sovereign clouds |
| 7 | Data | Training and fine-tuning data in the national language(s), public-sector data, and the right to use it |
| 8 | Models | Foundation models trained, or substantially trained, by domestic organisations |
| 9 | Applications | The assistants and AI tools people and institutions actually use |

## The three states

For each layer, give a country exactly one state.

- **Owned (`o`), held at home.** Domestic firms, institutions or the state can meet most of the country's own needs at this layer. No single foreign actor could cut it off in a way that matters within a year.
- **Shared (`s`).** One of these applies:
  - there is real domestic capability, but it is partial
  - supply comes from several countries, none of them dominant
  - the capacity is pooled in a treaty bloc the country belongs to (the EU counts here: EU capacity makes a member's layer shared, not owned)
  - foreign-operated infrastructure sits on its soil and under its law
- **Rented (`r`), rented from abroad.** The country depends on foreign suppliers, and one company or one country is the gatekeeper.

Rules for consistency across countries:

1. **Judge by control, not location.** For example, a hyperscaler region in Frankfurt does not make Germany's cloud owned.
2. **The bar is "adequate", not "frontier".** A country holds a layer if it can run AI at national scale with what it has today, not only if it leads the world. Example: Chinese accelerators that are behind Nvidia but deployed at scale can make China's chip layer owned or shared. Say which it is and why.
3. **Weigh the chokepoint, not the average.** If a layer depends on one irreplaceable input, the layer is no stronger than that input. Example: a country that designs chips but needs EUV tools from one supplier for them.
4. **Use the most recent full year**, and state the as-of date. Note announced but unbuilt capacity separately; it does not count yet.
5. **When the evidence is thin or the call is close, say so.** Give a confidence of high, medium or low. Don't round a guess into a certainty.

The figure scores 2 points for owned, 1 for shared and 0 for rented, out of 18, scaled to 100. You don't need to compute scores, but the states must be defensible on their own.

## What to deliver

### 1. A summary table

One row per country:

| Country | Code (bottom→top) | Score | One-line verdict |
|---|---|---|---|
| e.g. Exampleland | `rrrsrsoso` | 44 | Holds its data and rules, rents the machinery |

The code is nine letters, `o` / `s` / `r`, running from Minerals to Applications.

### 2. A layer-by-layer entry for each country

For each of the 9 layers × 10 countries:

- **State:** `o`, `s` or `r`
- **Who they have to ask:** for `s` and `r`, the main foreign company or country they depend on, named the way a reader would recognise it (e.g. "ASML", "Nvidia", "China", "AWS"). For `o`, the main domestic holder.
- **Evidence:** two to four sentences with the key numbers. Examples: share of domestic demand met at home, installed capacity, market share of foreign providers, or whether a domestic model is in real use.
- **Sources:** one to three per entry, as a title, publisher, year and URL. Primary sources come first:
  - USGS, IEA, SEMI, TrendForce
  - Synergy Research, Epoch AI, the Stanford AI Index, OECD.AI
  - government strategies, company filings
  - Avoid blogs and AI-generated summaries.
- **Confidence:** high, medium or low.

### 3. A note on the calls that were hard

Up to ten of them. These are the places where a reasonable person would score the layer differently, and why you landed where you did. Likely candidates:
- China's chips
- the EU countries' cloud
- the UAE's compute (built at home, but on US chips under US licence)
- India's models

### 4. A check against the essay's claims

The essay says, as illustrative claims:
- nobody holds all nine layers
- most countries keep their rules and data but rent the machinery
- the spread from lowest to highest is wide

Say whether the ten real countries bear these out, and flag any claim the data contradicts.

## Out of scope

- Regulation and policy quality. The figure is about capability and dependence, not how good the laws are.
- Open-source models and competition between suppliers. These are for Part 2 of the essay. Note where open weights change a call (e.g. a country running Llama or Qwen locally), but don't score it separately.
- Forecasts. Score what exists now; list announced projects only in the evidence.

## Format

Markdown, with the summary table first. Keep the layer entries in the order above, so that they can be turned straight into the figure's data file (`src/data/stackStory.js`, `COUNTRIES`).

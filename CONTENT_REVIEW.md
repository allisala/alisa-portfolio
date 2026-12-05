# Content review

This file is not part of the public website. It records what was verified, what was left unpublished, and what still needs a yes or no.

Nothing here should be treated as a new claim to paste onto the site without checking it.

## Left blank on purpose

- Email and LinkedIn. Add them in `src/data/site.ts`. Invalid or empty values are not rendered.
- Student ID numbers that appear in the GitHub READMEs.
- The Azure hostname, storage account and resource group from The Auction House README. The case study describes the architecture without publishing the endpoint.
- The full PDF decks. Curated slides only.

## Breathing

Verified against `GrandChallengeAccenture` and both supplied decks.

- Team of four: Alisa Lamina, Yelena Shabanova, Alena Seliutina, Luis Fernando Henriquez Patino. The title slide spells the third and fourth names slightly differently (Selutina, Luis Patiño). The site uses the README spelling.
- About 468,000 EEA observations, years 2015–2024. Sources: EEA, OpenAQ, Open-Meteo, CORINE, ISTAT, UN population.
- Models A (Random Forest and XGBoost), B (Random Forest with lags), C (Ridge). Time and spatial splits. The metrics table on the site is the summary table in the README.
- **Discrepancy.** One prose line in the README gives Model C a time-split MAE of about 5.21. The summary table gives 6.04. The site uses the table. Please confirm which figure you want if they should differ.
- The README suggests that adding 10 percentage points of green cover could reduce PM2.5. The site does not say that. It keeps the weaker, sourced statement: greener places in this dataset were associated with lower PM2.5.
- The product prototype is named RespiraBene and credits “Idea, Concept, and Design” to Alisa Lamina. It is labelled a Figma prototype, not a deployed service. Dashboard numbers are marked “estimate” inside the prototype (“Illustrative values for design”). The site repeats that warning.
- The prototype’s marketing lines about live ARPA data, open-source calculations and scientific validation are interface copy. They are not described as properties of a running system. The research stack is the one in the repository.
- The brief names a “Station Explorer” screen. The prototype that was opened has a city dashboard, a map and a proposal builder, not a separate station browser. Station types and areas are discussed as part of the research. Say if a station screen should be described anyway.
- The corridor photograph is captioned as a presentation, not an award.

## LEAF

Verified against `Prompt-Search-Engine-ft.-LEAF-`.

- Industry partner LEAF, PromptKaban, about 20,000 prompts and 20 fields. Course: AI Techniques at LUISS.
- The repository states that the product concept and interface were designed by Alisa Lamina, and its contribution table also lists her on conceptualisation, administration, methodology, software, visualisation, formal analysis and review editing, with Maiia Kopalina, Alice Rossi and Andrea Cipolla.
- Pipeline, as implemented: sentence-transformer embeddings, FAISS (scikit-learn fallback), BM25, cross-encoder `ms-marco-MiniLM-L-6-v2`, metadata score, 180-day freshness, optional query rewrite (Ollama, Flan-T5, or a heuristic), reciprocal rank fusion, MMR.
- Silver-benchmark and human-audit figures on the site are copied from the README. They are described as benchmark results, not production performance.
- Figma latencies are called illustrative, matching the repository note.

## Compliance Radar

Verified against `compliance-radar322391`.

- Team: Alisa Lamina, Maiia Kopalina, Filippa Gronberg, Evelina Ristovska.
- 424 departments after cleaning. Non-compliance defined as `compliance_score_final` at or below 55.
- Classifiers compared: logistic regression, support vector classification, histogram gradient boosting. Logistic regression was selected for interpretability.
- The README calls that model’s ROC-AUC high but does not publish one number for it. No ROC-AUC is shown for logistic regression.
- The random forest used for the composite risk index is reported with training accuracy 0.94, test accuracy 0.892 and ROC-AUC 0.862. Correlation between the two composite indices is given as −0.81. K-means centroids 0.05, 0.45, 0.90 and boundaries 0.27 and 0.69. All of these are on the site, labelled as this dataset, not real-world performance.
- Department-level recommendation tables from the repository images were not published. They name individual department records.
- The radar graphic is marked as a metaphor, not a result.
- The Figma prototype was not screenshotted. The link is live on the page.

## The Auction House

Verified against `auction-house`. Individual project, University of Leeds. Lots and bidders are fictional.

- Functions `receive_bid`, `process_bid`, `record_result`. Queues `incoming-bids` and `bid-results`. Blob container `auction`. Optimistic updates with ETags, up to 12 attempts.
- HTTP table (1 / 10 / 50 / 100 concurrent requests) and the 138.6-second median log-to-log interval are from the README, including the caveat that each Azure batch was run once and that the long interval is not an idle client-to-result time.
- The 1,000-bid table is explicitly the laptop model, with a different retry cap, and is not presented as an Azure measurement.
- The configured auction deadline of 3 November 2026 is a rule inside the experiment, not the date of the project, so it is not used as the project year.

## Cake & Sip

Taken from `Untitled copy.pdf` (51 pages) and the prototype photograph.

- Team name Kneading Change. Partner named in the deck: Northern Grain Co-op. University of Leeds, Innovation in Practice.
- Proposed, not launched. The photograph is captioned as prototype development.
- Base case on the site: £35, 16 guests, £560 revenue if full, £429.06 estimated costs, £130.94 estimated surplus, 23.4% estimated margin, break-even at 13 guests. £3 voucher, 14-day validity. Staffing: baker 4 hours, assistant 4 hours, coordinator 3 hours. All labelled as estimates from the presentation.
- Slide 23 (“We’ve already found one!”) was not published, in case it names a venue or a person you would rather confirm first.
- No email correspondence was found in the extracted text. The full PDF is still unpublished.

## How Opinions Spread

No repository, no results, no links. The network drawing is labelled “Illustrative network simulation — not research results.”

## TuteMe

From `PORTFOLIO_2024.pdf`, pages 2–10, plus the Figma link.

- Four people, role recorded as leader, about one year. The site does not name an award. The portfolio text does not give TuteMe a specific prize either.
- Tools written in that portfolio: Figma, Python, Microsoft Excel. The site mentions them as the portfolio’s own list and treats the visible work as the product design. Confirm whether Python and Excel should stay in the sentence.
- Interface language is Russian and was not redrawn.
- The Figma prototype was not screenshotted.

## Explore Me

From the same portfolio, pages 14–17, and the conference photograph.

- Described as interactive stories about characters, not a clinical tool. No effectiveness claim.
- Tools in the portfolio: Figma and Illustrator, about six months. Characters include Aristarch Romanovich, Little Mary and Antony. Some labels are Russian.
- Public claim matches your brief: Engineers of the Future, presented at 14.
- **Not published.** Portfolio page 18 also lists a Breakthrough prize at School No. 1575 (2021) and a performance at the MGK conference (2021), and dates Engineers of the Future to 2022. Say if those should be added.

## DGTAL

Portfolio pages 11–13.

- Independent, about two months. Tools: Figma, Fusion 360, Blender. These match your brief.
- The portfolio’s motivation text makes strong claims about fast fashion, extinction and labour. The site keeps the motivation as an interest in overconsumption and does not claim that the concept reduces environmental impact.
- Screens are the original Russian interface. No new garments were generated.

## Photographs

| File | Used as |
| --- | --- |
| `IMG_9202.webp` | `public/about/portrait.webp` |
| `3B31B7C2-….webp` | `public/projects/explore-me/photos/conference.webp` |
| `IMG_2909.webp` | `public/projects/accenture/photos/presentation-team.webp` |
| `C72A88A2-….webp` | `public/projects/cake-and-sip/photos/prototype-development.webp` |

Faces were not edited.

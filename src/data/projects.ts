import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "breathing",
    number: "01",
    title: "Breathing: Air Pollution Forecasting & Civic Platform",
    folderTitle: "RespiraBene: ML-Powered Civic Platform",
    subtitle: "Can we use historical air pollution data not only to predict future air quality, but also to improve the places where we live?",
    color: "#D8E4EC",
    categories: ["technology", "design"],
    categoryLabel: "Data science / Product design",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "XGBoost", "GeoPandas", "Plotly", "SHAP", "Geospatial Analysis", "Figma"],
    ticker: [
      "Data inspection & cleaning",
      "Dataset integration & merging",
      "Exploratory data analysis (EDA)",
      "Feature engineering & selection",
      "Geospatial data analysis",
      "Machine learning modelling",
      "Spatial & temporal model validation",
      "Interactive 3D data visualisation",
      "Product conceptualisation & UI design",
    ],
    meta: "November 2025 – April 2026",
    context: "LUISS University × Accenture — Grand Challenge",
    featured: true,
    summary:
      "Together with my team, I explored a decade of environmental data and developed machine learning models to forecast PM2.5 concentrations. I then turned our research into RespiraBene, a civic platform concept where citizens can propose urban interventions and explore their potential environmental impact. We won the Accenture Challenge!",
    archiveSummary:
      "A decade of European air pollution data, machine learning forecasts, and RespiraBene, a civic platform concept. Winner of the Accenture Grand Challenge.",
    intro: [
      "Can we use historical air pollution data not only to predict future air quality, but also to improve the places where we live?",
    ],
    facts: [
      { value: "10 years", label: "2015–2024" },
      { value: "468k", label: "Observations in the initial air quality dataset" },
      { value: "3", label: "Core experiences: risk mapping, exploration, and policy scenarios" },
    ],
    links: [
      { label: "Explore prototype", href: "https://sweat-warm-75493187.figma.site", kind: "prototype" },
      { label: "View source code", href: "https://github.com/yelenashabanova/GrandChallengeAccenture", kind: "code" },
      { label: "Accenture", href: "https://www.accenture.com/en", kind: "partner" },
    ],
    embedUrl: "https://sweat-warm-75493187.figma.site",
    slidesLabel: "Full slide deck",
    slides: Array.from({ length: 25 }, (_, index) => ({
      src: `/projects/breathing/deck/${String(index + 1).padStart(2, "0")}.jpg`,
      alt: `Breathing presentation, slide ${index + 1} of 25.`,
    })),
    hero: {
      src: "/projects/accenture/original/proposal-builder.png",
      alt: "RespiraBene proposal builder with an interactive map, intervention zones, and an estimated PM2.5 impact.",
    },
    side: [
      { src: "/projects/accenture/original/cover.png", alt: "Presentation cover: a Decade of Air Pollution and PM2.5 Risk." },
      { src: "/projects/accenture/original/landing.png", alt: "RespiraBene homepage with a blue hero, Let's Breathe Together Better Air." },
      {
        src: "/projects/accenture/photos/presentation-team.webp",
        alt: "The Breathing team in a university corridor, one person holding a laptop open on the blue project title.",
      },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The challenge",
        title: "How can complex environmental data support a real decision?",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Air pollution varies across geography, seasons, urban environments, and human activity. The challenge was to understand these relationships and present them in a way that supports exploration and informed decision-making.",
              "Breathing was a four-person Grand Challenge. The public repository lists Alisa Lamina, Yelena Shabanova, Alena Seliutina, and Luis Fernando Henriquez Patino. The modelling work studies PM2.5 across Italy. The interface is a product concept, not a deployed environmental service.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The product",
        title: "A concept for reading the air without reading the pipeline.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The interactive prototype is published as RespiraBene. Its own credit line attributes the idea, concept, and design to Alisa Lamina. It is a Figma prototype, not a production application.",
              "Inside the prototype, a city dashboard, a map, and a proposal builder let someone move from a place to a possible intervention. The interface states that displayed values are illustrative, and that impact estimates are scenarios rather than guarantees.",
            ],
          },
          {
            kind: "features",
            items: [
              { title: "Pollution risk map", text: "The proposal builder maps PM2.5 intensity and lets a visitor draw zones. It is a way to look at geographical differences, not a live regulatory map." },
              { title: "City exploration", text: "The dashboard opens on a chosen city, with an air-quality reading marked as an estimate. The research behind it also compared monitoring stations by type, area, and altitude." },
              { title: "Policy simulation", text: "Green areas, traffic zones, and airflow concerns can be placed on the map. The prototype describes the result as an expected scenario. It is not evidence of a proven causal policy effect." },
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/accenture/product/proposal-builder.webp",
              alt: "Interactive map in the RespiraBene proposal builder, with a PM2.5 colour scale and tools for green areas, traffic zones, and airflow.",
              caption: "Prototype screen. Estimates are labelled as scenarios.",
            },
          },
          {
            kind: "figure",
            image: {
              src: "/projects/accenture/product/city-dashboard.webp",
              alt: "Dashboard showing an illustrative Milan reading of 26 micrograms per cubic metre, marked estimate.",
              caption: "The interface itself says the figures are illustrative design values.",
            },
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "What the data revealed",
        title: "The same decade does not look the same everywhere.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Exploratory analysis of the European Environment Agency records, focused on Italy, drew out a few patterns that shaped both the models and the product.",
            ],
          },
          {
            kind: "bullets",
            items: [
              "Pollution levels differ substantially across Italian regions.",
              "Northern Italy, particularly the Po Valley, faces persistent pollution challenges.",
              "Pollution patterns changed during the 2020 lockdown.",
              "Greener environments were associated with lower PM2.5 concentrations in the analysed data.",
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/accenture/technical/map_who_eu.webp", alt: "Municipality map comparing annual median PM2.5 with the WHO annual guideline.", caption: "WHO-guideline exceedance, from the study maps." },
              { src: "/projects/accenture/technical/north_south_composite_pollution.webp", alt: "Chart comparing a composite pollution index between northern and southern Italy.", caption: "North–south comparison from the exploratory analysis." },
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/accenture/technical/yoy_change_in_median.webp", alt: "Year-over-year change in median pollution, including the 2020 shift.", caption: "Year-over-year change in median levels." },
              { src: "/projects/accenture/technical/green_ratio_vs_pm25.webp", alt: "Scatter of green-space ratio against PM2.5.", caption: "Green ratio and PM2.5 in the analysed stations." },
            ],
          },
          {
            kind: "note",
            text: "These are findings from this dataset and this exploratory analysis. A negative association between green space and PM2.5 is not, on its own, proof that a specific planting programme would cause a measured reduction.",
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "Behind the intelligence",
        title: "Three models, two ways of testing them.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The technical work combines environmental data integration, geospatial processing, feature engineering, and machine learning. The team compared models built for different jobs: prediction, interpretation, and policy-oriented exploration.",
              "Sources documented in the repository include EEA air quality statistics for 2015–2024, OpenAQ monthly PM2.5, Open-Meteo weather, ISTAT boundaries, UN and ISTAT population, and CORINE land cover for a green-space ratio. Missing cities were recovered with spatial joins. Physically impossible negative measurements were removed. Monthly models use lag features so the forecast can see the previous months.",
            ],
          },
          {
            kind: "features",
            items: [
              { title: "Model A — Random Forest and XGBoost", text: "Uses environmental, spatial, and contextual features, without co-pollutant history. It is the model aimed at policy-style exploration, because it does not depend on previous pollution levels a city cannot directly edit." },
              { title: "Model B — Random Forest with lags", text: "Adds PM2.5 history, rolling statistics, and lagged pollutants. On the spatial split it was the strongest predictor in the published comparison." },
              { title: "Model C — Ridge regression", text: "A linear baseline on the same features as Model A, kept for signed coefficients and a simpler point of comparison. SHAP was used to interpret the tree models." },
            ],
          },
          {
            kind: "paragraphs",
            text: [
              "Each model was checked with a time split, training on earlier months and testing on later ones, and a spatial split, testing on stations the model had not seen. The figures below are the repository’s reported test metrics. They describe this study. They are not a guarantee of real-world performance.",
            ],
          },
          {
            kind: "table",
            caption: "Reported test metrics from the project repository. RMSE and MAE refer to the PM2.5 target.",
            headers: ["Model", "Split", "RMSE", "MAE", "R²"],
            rows: [
              ["A · Random Forest, no co-pollutants", "Time", "10.47", "4.38", "0.289"],
              ["B · Random Forest, with lags", "Time", "10.46", "4.31", "0.290"],
              ["C · Ridge", "Time", "11.77", "6.04", "0.101"],
              ["A · Random Forest, no co-pollutants", "Spatial", "6.00", "3.86", "0.474"],
              ["B · Random Forest, with lags", "Spatial", "4.75", "2.90", "0.671"],
              ["C · Ridge", "Spatial", "7.02", "4.90", "0.282"],
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/accenture/technical/modela_modelc_metrics_comparison.webp", alt: "Comparison chart of Model A and Model C metrics.", caption: "Model A against the Ridge baseline." },
              { src: "/projects/accenture/technical/modelb_shap_beeswarm.webp", alt: "SHAP beeswarm for the lag-based random forest.", caption: "SHAP values for Model B. Lagged PM2.5 dominates." },
            ],
          },
          {
            kind: "paragraphs",
            text: [
              "The repository recommends a dual use: Model B when the question is forecasting, because pollution is temporally persistent, and Model A when the question is a what-if about variables such as green ratio, weather, and urban context. Those what-ifs are model scenarios.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/accenture/photos/presentation-team.webp",
              alt: "The Breathing team in a university corridor, one person holding a laptop open on the blue project title.",
              caption: "Behind the project — presenting Breathing as part of the Accenture Grand Challenge.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "leaf",
    number: "02",
    title: "LEAF: AI-Powered Prompt Search Engine",
    folderTitle: "PromptKaban: AI Behind Prompts",
    subtitle: "Finding the right AI prompt should be as intuitive as describing what you want to achieve.",
    color: "#D8E5B8",
    categories: ["technology", "design"],
    categoryLabel: "AI / Search systems / Product design",
    tags: ["Python", "PyTorch", "Hugging Face Transformers", "Sentence Transformers", "FAISS", "BM25", "Scikit-learn", "Ollama", "Flan-T5", "Streamlit", "Plotly", "Figma"],
    ticker: [
      "Text preprocessing",
      "Semantic embeddings",
      "Vector similarity search (FAISS)",
      "Keyword-based retrieval (BM25)",
      "LLM-powered query rewriting",
      "Hybrid search & rank fusion",
      "Cross-encoder reranking",
      "Search quality & latency evaluation",
      "Product design & interactive prototyping",
    ],
    meta: "2026",
    context: "AI Techniques course with industry partner LEAF",
    featured: true,
    summary:
      "Finding the right AI prompt shouldn't depend on knowing the right keywords. In collaboration with LEAF, we developed an intelligent search engine that understands the meaning and intent behind a user's request. Alongside developing and evaluating different search approaches, I designed PromptKaban, a product concept that makes complex AI retrieval technology accessible through a simple, intuitive interface.",
    archiveSummary:
      "A hybrid search engine for about 20,000 AI prompts, built with LEAF, and PromptKaban, the product concept for discovering and reusing them.",
    intro: ["Finding the right AI prompt should be as intuitive as describing what you want to achieve."],
    links: [
      { label: "Explore prototype", href: "https://floret-cage-69166833.figma.site", kind: "prototype" },
      { label: "View source code", href: "https://github.com/allisala/Prompt-Search-Engine-ft.-LEAF-", kind: "code" },
      { label: "LEAF", href: "https://leafsrls.com/", kind: "partner" },
    ],
    embedUrl: "https://floret-cage-69166833.figma.site",
    hero: {
      src: "/projects/leaf/original/search.png",
      alt: "PromptKaban search page asking what prompt you are looking for.",
    },
    side: [
      { src: "/projects/leaf/original/streamlit.png", alt: "Streamlit demo showing pipeline choice, query rewrites, latency, and retrieved prompts." },
      { src: "/projects/leaf/original/categories.png", alt: "Bar chart of the top prompt categories in the catalogue." },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The challenge",
        title: "Useful prompts are an information retrieval problem.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "As AI tools become more widely used, discovering useful prompts becomes an information retrieval problem. The project investigates how someone can move from a general intention to relevant prompt content with less unnecessary searching.",
              "LEAF, the industry partner, provided the PromptKaban dataset: about 20,000 prompts and 20 metadata fields. This was a four-person course project. The repository credits Alisa Lamina with the product concept and the interface design, and lists her across conceptualisation, project administration, methodology, software, visualisation, and formal analysis, alongside Maiia Kopalina, Alice Rossi, and Andrea Cipolla.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The experience",
        title: "From a sentence to a prompt worth reusing.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The Figma prototype shows the intended product: a search box, a choice of pipeline, and a view that compares how two pipelines treat the same query. The Streamlit application is the working demo of the research stack. Neither is a public production search engine. Latencies drawn inside the Figma file are illustrative; measured latencies are in the evaluation table below.",
            ],
          },
          {
            kind: "steps",
            items: [
              { title: "Start a search", text: "A natural-language query, such as a request for a professional cold email, is the entry point in both the prototype and the demo." },
              { title: "Read the results", text: "The engine returns ranked prompts from the catalogue, with scores that can be opened into semantic, popularity, quality, and freshness components." },
              { title: "Inspect the prompt", text: "Each result keeps the prompt text and the metadata used in ranking, so a person can judge it before reuse." },
              { title: "Compare pipelines", text: "The prototype’s A/B view and the demo’s pipeline selector show baseline, agentic without reranking, and the full agentic stack." },
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/leaf/figma_search_interface.webp", alt: "Original Figma search interface for LEAF.", caption: "Product concept." },
              { src: "/projects/leaf/streamlit_demo.webp", alt: "Streamlit implementation of the same search.", caption: "Technical demo of the pipeline." },
            ],
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "From concept to implementation",
        title: "The interface and the engine were designed as one system.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The dataset arrived as structured JSON, so the work went into exploration and retrieval rather than cleaning. Engagement fields were strongly correlated and collapsed into one popularity signal. Most prompts are short, which led to a cap on the text used for embeddings. The catalogue is mostly English, with a smaller multilingual tail.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/leaf/eda_top_categories.webp",
              alt: "Bar chart of the most common prompt categories in the PromptKaban dataset.",
              caption: "Category mix that motivated intent-adaptive ranking.",
            },
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "How it works",
        title: "Meaning, keywords, then a closer reading.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The repository implements a hybrid search stack in Python. A sentence-transformer embeds the query and the prompts. FAISS runs dense cosine search, with a scikit-learn fallback if FAISS is unavailable. BM25 supplies lexical matching. The two lists are fused. A cross-encoder, ms-marco-MiniLM-L-6-v2, reranks the candidates. A final score blends that relevance with popularity, a quality proxy, and an exponential freshness decay with a 180-day half-life.",
              "An optional rewriting layer can paraphrase the query through Ollama, a Flan-T5 model, or a heuristic fallback, then fuse the lists with reciprocal rank fusion. MMR removes near-duplicates. Intent detection changes the metadata weights for coding, marketing, data analysis, and creative writing.",
            ],
          },
          {
            kind: "table",
            caption: "200-query silver benchmark reported in the repository. Latency is end to end for that harness.",
            headers: ["Pipeline", "Mean P@10", "P@10 strict", "MRR", "nDCG@10", "Avg latency"],
            rows: [
              ["Agentic full", "0.797", "0.612", "0.887", "0.667", "~9.4 s"],
              ["Agentic, no rerank", "0.706", "0.275", "0.941", "0.443", "~4.2 s"],
              ["Baseline", "0.610", "0.343", "0.779", "0.431", "~4.7 s"],
            ],
          },
          {
            kind: "paragraphs",
            text: [
              "A separate human audit of 200 results across 20 queries reported precision at 10 of 0.645 when partial relevance counted, and 0.355 when only full relevance counted. A small reranker fine-tune moved holdout RMSE from 0.481 to 0.449. These are evaluation figures for this benchmark, not a claim about every future query.",
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/leaf/semantic_map_pca.webp", alt: "PCA map of prompt embeddings.", caption: "Semantic map of the catalogue." },
              { src: "/projects/leaf/strict_pipeline_quality_comparison.webp", alt: "Bar comparison of pipeline quality on the strict benchmark.", caption: "Strict benchmark comparison." },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "compliance-radar",
    number: "03",
    title: "Compliance Radar: Risk Analytics & Predictive Modelling",
    folderTitle: "Predictive Compliance Risk Intelligence",
    subtitle: "How can organisational data help identify risks, inconsistencies, and areas that require attention?",
    color: "#FFE52F",
    categories: ["technology"],
    categoryLabel: "Machine learning / Business intelligence",
    tags: ["Python", "SQL", "SQLite", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Statistical Analysis", "Feature Engineering", "Classification", "Clustering"],
    ticker: [
      "Relational database querying (SQL)",
      "Data inspection & cleaning",
      "Missing data analysis & imputation",
      "Data inconsistency detection",
      "Feature engineering",
      "Classification model development",
      "Model comparison & validation",
      "Risk scoring & segmentation",
      "Business intelligence dashboard design",
    ],
    meta: "2025",
    context: "Team project · Alisa Lamina, Maiia Kopalina, Filippa Gronberg, Evelina Ristovska",
    featured: true,
    summary:
      "Organisations collect enormous amounts of data, but knowing what deserves attention is a different challenge. My team and I explored organisational compliance data, investigated inconsistencies, and developed predictive models to identify departments at risk of non-compliance. I translated our analytical findings into a dashboard concept designed to help decision-makers understand, compare, and prioritise risks.",
    archiveSummary:
      "A collaborative study of departmental compliance data, from cleaning a relational database to interpretable risk models and a dashboard prototype.",
    intro: ["How can organisational data help identify risks, inconsistencies, and areas that require attention?"],
    links: [
      {
        label: "Explore prototype",
        href: "https://www.figma.com/proto/GnJryat65SNnaWi7gYcsVM/--PP---Compliance-Radar?node-id=64-2352&scaling=scale-down&content-scaling=fixed&starting-point-node-id=64%3A2352",
        kind: "prototype",
      },
      { label: "View source code", href: "https://github.com/allisala/compliance-radar322391", kind: "code" },
    ],
    embedUrl:
      "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/proto/GnJryat65SNnaWi7gYcsVM/--PP---Compliance-Radar?node-id=64-2352&scaling=scale-down&content-scaling=fixed&starting-point-node-id=64%3A2352",
    hero: {
      src: "/projects/compliance-radar/original/dashboard.png",
      alt: "Compliance risk dashboard listing departments, risk scores, and status.",
    },
    side: [
      { src: "/projects/compliance-radar/original/regression.png", alt: "Scatter plot of composite risk against compliance score, with a regression line." },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The question",
        title: "Which departments deserve a closer look?",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The project studies organisational compliance indicators: operational, structural, and behavioural signals around departments. The aim is not to replace human judgement. It is to help a decision-maker see where further attention may be needed.",
              "After cleaning, the working table held 424 departments. Non-compliance was defined from the distribution of the existing compliance score: a department at or below 55, the 25th percentile in this dataset.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The solution",
        title: "More than a single yes or no.",
        blocks: [
          {
            kind: "features",
            items: [
              { title: "Risk prediction", text: "Logistic regression estimates the probability that a department falls on the non-compliant side of the threshold. The score is a probability, not a verdict." },
              { title: "Risk profiling", text: "K-means groups those probabilities into low, medium, and high bands. A second experiment builds composite risk and compliance indices and compares them." },
              { title: "Recommendations", text: "The model’s coefficients are turned into possible next steps: which factors push risk up, and what a department might change. They are suggestions from the model, not prescribed policy." },
              { title: "Inconsistency detection", text: "A separate check flags departments that combine strong support conditions with a very high predicted risk. The repository describes this as an early-warning signal, not proof of unfair treatment." },
            ],
          },
          { kind: "custom", id: "radar" },
          {
            kind: "note",
            text: "The sweeping graphic is a visual metaphor for the project. It is not a chart of results.",
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "From prediction to decision",
        title: "A score is only useful if someone can act on it.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Preparation included standardising yes/no fields, dropping identifiers that would let a model memorise department names, checking that high-risk IDs existed in the main table, and resolving duplicate department rows. Rows with a completely missing division were dropped. Missing values that remained were filled with the median for numbers and the mode for categories, after two imputation procedures were compared.",
              "Twenty-two rows had audit scores without a final compliance score. Fourteen of the non-high-risk rows were removed. Eight high-risk rows were kept and flagged.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/compliance-radar/mutual_information_of_features.webp",
              alt: "Mutual information of features against the compliance score.",
              caption: "Feature relationship with the compliance score, used to narrow the model inputs.",
            },
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "The analytical approach",
        title: "Interpretability decided the model, not a leaderboard alone.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Three classifiers were compared: logistic regression, support vector classification, and histogram gradient boosting. The write-up says they performed similarly and selects logistic regression because its coefficients can be read. It describes that model’s ROC-AUC as high, but the repository summary does not publish a single ROC-AUC figure for the logistic regression itself, so none is shown here.",
              "The learning curve is described as showing moderate overfitting, with a gap of about 0.026 between training and test. Risk bands come from a three-group k-means on the predicted probability: centroids at 0.05, 0.45, and 0.90, with boundaries at 0.27 and 0.69.",
              "A second experiment trains a random forest to separate historically high-risk departments from the others, then turns feature importances into a composite risk index and a composite compliance strength factor. For that forest, the repository reports training accuracy of 0.94, test accuracy of 0.892, and a ROC-AUC of 0.862. A linear comparison of the two indices is reported with a correlation of −0.81. These numbers describe performance on this dataset and split. They are not guaranteed real-world performance.",
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/compliance-radar/confusion_matrices.webp", alt: "Confusion matrices for the classification models.", caption: "Model comparison on the classification task." },
              { src: "/projects/compliance-radar/noncomplaint_risks_clusters.webp", alt: "Three clusters of predicted non-compliance risk.", caption: "Low, medium, and high bands from k-means." },
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/compliance-radar/linear_regression_cri_ccsf.webp",
              alt: "Scatter showing the negative relationship between the composite risk index and the compliance strength factor.",
              caption: "Reported relationship between the two composite indices.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "auction-house",
    number: "04",
    title: "The Auction House: Serverless Distributed System",
    folderTitle: "Serverless Distributed System for Online Auctions",
    subtitle: "What happens when 100 people try to place a bid on the same item at the same time?",
    color: "#D6D6D6",
    categories: ["technology"],
    categoryLabel: "Cloud engineering / Distributed systems",
    tags: ["Python", "Microsoft Azure", "Azure Functions", "Azure Queue Storage", "Azure Blob Storage", "Application Insights", "HTTP APIs", "Serverless Architecture", "Optimistic Concurrency Control", "Matplotlib", "Figma"],
    ticker: [
      "Distributed system architecture",
      "Python backend development",
      "REST API development",
      "Azure Functions & Blob Storage",
      "Asynchronous message queues",
      "Concurrent request processing",
      "Optimistic concurrency control (ETags)",
      "Load testing & latency analysis",
      "Interactive pixel-art prototyping",
    ],
    meta: "Autumn 2026",
    context: "Individual project · a technical prototype, not a commercial auction",
    featured: true,
    summary:
      "I built a serverless auction system using Microsoft Azure to explore how distributed applications handle concurrency, scalability, and reliability. To make the technical architecture easier to understand, I also designed a pixel-art auction experience that visually illustrates what happens behind the scenes.",
    archiveSummary:
      "A serverless auction on Microsoft Azure that accepts concurrent bids, keeps one valid price, and shows the difference between acknowledging a request and finishing the work.",
    intro: ["What happens when 100 people try to place a bid on the same item at the same time?"],
    links: [
      { label: "Explore prototype", href: "https://taper-vest-51396545.figma.site/", kind: "prototype" },
      { label: "View source code", href: "https://github.com/allisala/auction-house", kind: "code" },
    ],
    embedUrl: "https://taper-vest-51396545.figma.site/",
    hero: {
      src: "/projects/auction-house/original/title.png",
      alt: "Pixel-art start screen for The Auction House, a serverless auction experiment.",
    },
    side: [
      { src: "/projects/auction-house/original/architecture.png", alt: "Diagram titled Behind the Auction: three Azure Functions, two queues, and blob storage." },
      { src: "/projects/auction-house/original/cas-clashes.png", alt: "Retro computer screen showing a contention experiment across different numbers of lots." },
      { src: "/projects/auction-house/original/http-latency.png", alt: "Graph of Azure HTTP latency as the number of simultaneous bids increases." },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The problem",
        title: "One price, many people, the same millisecond.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "If two requests read a price and both write a new one, one of the updates can disappear. An HTTP acknowledgement can also be mistaken for a winning bid. The Auction House is an individual University of Leeds project that separates those moments.",
              "The lots and bidders are fictional. The concurrency problem is not. The Figma prototype demonstrates the intended experience. The Python Azure Functions implement the workflow that was measured.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The experience",
        title: "A bid is a request, not yet a result.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "A visitor can look at an auction and submit a bid in the prototype. The interface is the experience. The backend is the path that request takes once it leaves the browser. The HTTP reply confirms that a bid was queued. It does not confirm that the bid won.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/auction-house/lots.webp",
              alt: "Fictional lots used in the experiment: Victorian pocket watch, unsigned painting, and a 1934 typewriter.",
              caption: "The three lots used in the study. Starting prices were £120, £500, and £80.",
            },
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "Behind the interface",
        title: "Four stages, none of them doing the whole job.",
        blocks: [
          {
            kind: "steps",
            items: [
              { title: "Receive the bid", text: "receive_bid is an HTTP-triggered function. It validates the JSON, stores the request in blob storage, and leaves a pointer on the incoming-bids queue." },
              { title: "Process and validate", text: "process_bid is triggered by that queue. It reads the lot, judges the offer, and tries to update the lot." },
              { title: "Update the auction state", text: "The write uses the blob’s ETag. If another invocation changed the lot first, the write fails and the function rereads the latest state. It tries the conditional write up to 12 times." },
              { title: "Record the result", text: "record_result writes one outcome file per bid. A repeated delivery overwrites the same path, so the record stays idempotent under at-least-once queue delivery." },
            ],
          },
          { kind: "custom", id: "bidflow" },
          {
            kind: "figure",
            image: {
              src: "/projects/auction-house/architecture.webp",
              alt: "Architecture diagram showing receive_bid, process_bid, record_result, two queues, and blob paths.",
              caption: "The deployed shape: one Function App, two queues, one blob container.",
            },
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "Testing the system",
        title: "Accepting a bid is quicker than finishing it.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The Azure measurements below come from the project write-up. Each workload was run once, so the figures describe those runs rather than a stable average. A separate laptop model explored larger contention. It uses a different retry cap and does not include Azure queue delay. The two experiments are not interchangeable.",
            ],
          },
          {
            kind: "table",
            caption: "Azure HTTP acknowledgement time for concurrent bids on the typewriter lot. This is the time until receive_bid responds, not the time until a decision is stored.",
            headers: ["Concurrent requests", "Batch duration", "Median", "95th percentile", "Slowest", "HTTP failures"],
            rows: [
              ["1", "2.757 s", "2.756 s", "2.756 s", "2.756 s", "0"],
              ["10", "2.920 s", "2.579 s", "2.901 s", "2.901 s", "0"],
              ["50", "1.193 s", "0.495 s", "0.918 s", "1.181 s", "0"],
              ["100", "1.580 s", "0.723 s", "1.400 s", "1.555 s", "0"],
            ],
          },
          {
            kind: "paragraphs",
            text: [
              "All 161 HTTP requests in that check were acknowledged. The first batches were sent while the app was idle. For 164 bids that had both a queue log and a result log, the median time from the queue log to the result log was 138.6 seconds, with a 95th percentile of 140.3 seconds. That interval was dominated by many functions competing to update one lot file. It is not a client-to-result measurement for an idle auction.",
            ],
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/auction-house/azure-http-latency.webp", alt: "HTTP latency chart for 1, 10, 50, and 100 concurrent bids.", caption: "Measured HTTP replies on Azure." },
              { src: "/projects/auction-house/azure-e2e-by-batch.webp", alt: "Log-to-log completion time for separated Azure batches.", caption: "Log interval from queued bid to recorded result." },
            ],
          },
          {
            kind: "table",
            caption: "Laptop model only: 1,000 bids, in-memory compare-and-swap, up to 80 attempts, seed 7, run once. Not Azure timings.",
            headers: ["Setting", "Time", "Clashes", "Abandoned"],
            rows: [
              ["1,000 bids, one lot", "15.072 s", "8,052", "81"],
              ["1,000 bids, 20 lots", "0.127 s", "265", "0"],
            ],
          },
          {
            kind: "note",
            text: "A failed Azure invocation was not the same thing as a lost bid. The write-up traces HTTP 412 responses when a conditional update lost the race, and shows at least one failed attempt later recorded as outbid. Five failed traces were inspected in detail, not all 106 failures counted in the portal.",
          },
        ],
      },
    ],
  },
  {
    slug: "cake-and-sip",
    number: "05",
    title: "Cake&Sip: Business Innovation & Customer Acquisition",
    folderTitle: "Cake&Sip: Business Innovation for a Bakery",
    subtitle: "How can an artisan bakery attract a younger audience without changing what makes it special?",
    color: "#FF91B5",
    categories: ["innovation", "design"],
    categoryLabel: "Business innovation / Experience design",
    tags: ["Business Strategy", "Customer Acquisition", "Market Research", "Financial Modelling", "Marketing", "Service Design", "Figma"],
    ticker: [
      "Customer interviews & observation",
      "Customer segmentation",
      "Market opportunity identification",
      "Business concept development",
      "Pricing strategy",
      "Cost & revenue forecasting",
      "Break-even analysis",
      "Customer acquisition & retention strategy",
      "Physical prototyping & pilot planning",
    ],
    meta: "September – December 2026",
    context: "University of Leeds — Innovation in Practice · Team Kneading Change",
    featured: true,
    summary:
      "How can an independent bakery reach a younger audience without a large marketing budget? Explore Cake&Sip and find out! The project received second prize at the University of Leeds.",
    archiveSummary:
      "A customer-acquisition concept for Northern Grain Co-op: a social cake-decorating evening, a bakery voucher, a financial model, and a physical prototype.",
    intro: ["How can an artisan bakery attract a younger audience without changing what makes it special?"],
    links: [],
    slidesLabel: "Full slide deck",
    slides: Array.from({ length: 51 }, (_, index) => ({
      src: `/projects/cake-and-sip/deck/${String(index + 1).padStart(2, "0")}.jpg`,
      alt: `Cake & Sip presentation, slide ${index + 1} of 51.`,
    })),
    hero: {
      src: "/projects/cake-and-sip/photos/prototype-development.webp",
      alt: "Students around a table with decorated cakes, cake boxes, and a Cake and Sip leaflet during prototype development.",
    },
    side: [
      { src: "/projects/cake-and-sip/slides/voucher.webp", alt: "Close view of a cake and a three-pound bakery voucher in the box.", caption: "Voucher prototype" },
      { src: "/projects/cake-and-sip/slides/concept.webp", alt: "Bright concept slide for the Cake and Sip evening.", caption: "Concept" },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The business challenge",
        title: "Reach new people without becoming someone else.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Northern Grain Co-op is an independent worker-owned bakery built around craftsmanship, quality, and community. The challenge was to attract new customers while keeping investment low, protecting staff capacity, and respecting the bakery’s values.",
              "The presentation frames about 80% of current customers as returning customers: people who discover the bakery have a reason to come back. The open question was how a younger audience discovers it in the first place.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The idea",
        title: "Stop scrolling. Start decorating.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Cake & Sip is a proposed two-hour social cake-decorating event, delivered by professional bakers in partnership with local venues. Participants decorate their own cakes, spend time with friends, and take their creations home. It was developed as a concept and a physical prototype. It is not presented here as a commercially launched programme.",
            ],
          },
          {
            kind: "steps",
            items: [
              { title: "Discover", text: "Student societies were proposed as the first channel, because they already gather the audience the bakery hopes to meet." },
              { title: "Participate", text: "The evening is the product: a social setting, a baker’s demonstration, and a cake that belongs to the guest." },
              { title: "Share", text: "The cakes and the branded packaging are meant to be photographed and talked about." },
              { title: "Visit", text: "Inside every cake box, the proposal places a £3 voucher for the bakery, valid for two weeks, so the night has a reason to continue at the counter." },
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/cake-and-sip/slides/voucher.webp",
              alt: "Open cake box with strawberries and a red three-pound gift voucher.",
              caption: "The voucher is the bridge from the event to the bakery. Proposed mechanic, not a measured redemption rate.",
            },
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "Making it real",
        title: "A table, a cake, a box, a leaflet.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The team built a physical prototype to explore how the experience could look and feel: decorated cakes, take-home packaging, printed promotional materials, bakery vouchers, and a proposed sequence for the guest.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/cake-and-sip/photos/prototype-development.webp",
              alt: "The project group seated around prototype cakes, boxes, and a pink Cake and Sip card.",
              caption: "From concept to physical prototype — developing the Cake & Sip experience.",
            },
          },
          {
            kind: "figure",
            image: {
              src: "/projects/cake-and-sip/slides/prototype.webp",
              alt: "Presentation slide arranging the prototype into decorate together, take it home, and discover a voucher.",
              caption: "How the prototype was explained in the presentation.",
            },
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "The business behind the experience",
        title: "Numbers from a proposal, not from a trading history.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The presentation works through a proposed session for 16 guests at £35. It estimates £560 of revenue at full capacity, £429.06 of session costs, and an estimated surplus of £130.94, or 23.4%. Break-even in that model is 13 paying guests. A £25 ticket was estimated to miss break-even. These are illustrative financial scenarios from the deck. They are not achieved revenue.",
              "Staffing in the same estimate is a baker for four hours, an assistant for four hours, and a coordinator for three hours. The co-op would bring cakes, tools, and expertise. A partner venue would bring the room and, where agreed, drinks. Reusable decorating equipment was estimated at £190, spread across ten sessions in the model.",
              "The risks the team named are the ones that move the margin: venue cost, staff time, and whether the tickets actually sell. Advance booking was proposed so ingredients could follow confirmed attendance. The recommended next step is a four-week pilot with a student society — four events, 64 places — to test demand, operations, and voucher redemption before any wider claim.",
            ],
          },
          {
            kind: "table",
            caption: "Proposed base case for one session, as printed in the presentation. Illustrative, not actual results.",
            headers: ["Indicator", "Estimate"],
            rows: [
              ["Ticket price", "£35"],
              ["Guests at capacity", "16"],
              ["Revenue if full", "£560"],
              ["Estimated session costs", "£429.06"],
              ["Estimated surplus", "£130.94"],
              ["Estimated margin", "23.4%"],
              ["Guests to break even", "13"],
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/cake-and-sip/slides/session-estimate.webp",
              alt: "Presentation slide summarising the proposed session surplus.",
              caption: "The estimate slide. The deck marks the margin as estimated.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "opinion-diffusion",
    number: "06",
    title: "How Opinions Spread: Social Network Analysis",
    folderTitle: "Computational Social Network Modelling",
    subtitle: "Does interacting with other people while consuming media change how opinions and content spread?",
    color: "#DAD5EC",
    categories: ["research"],
    categoryLabel: "Research / Network science",
    tags: ["Julia", "Python", "Network Science", "Graph Theory", "Hypergraphs", "Opinion Dynamics", "Mathematical Modelling", "Computational Simulation"],
    meta: "September 2026 – Present",
    context: "In progress",
    featured: false,
    summary:
      "I'm interested in how the opinions of others influence the way we think, particularly in online environments where people consume and discuss content together. In my ongoing bachelor's thesis, I explore these dynamics through social network analysis, mathematical modelling, and computational simulations, investigating the roles of homophily, conformity, and group interactions in opinion formation.",
    archiveSummary:
      "An ongoing bachelor’s thesis on whether social interaction around media changes how opinions and content spread.",
    intro: ["Does interacting with other people while consuming media change how opinions and content spread?"],
    links: [],
    hero: { src: "", alt: "" },
    side: [],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The research question",
        title: "Does social interaction change how media content spreads?",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The question at the centre of the thesis is whether social interaction around media consumption alters how media content spreads. People do not only meet a story. They meet each other’s reactions to it.",
            ],
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "Research direction",
        title: "Networks, influence, and the path of an idea.",
        blocks: [
          {
            kind: "bullets",
            items: [
              "Online discussions.",
              "Social influence.",
              "Network structure.",
              "Opinion formation.",
              "Information diffusion.",
            ],
          },
          {
            kind: "paragraphs",
            text: [
              "The research draws on social network analysis and computational models of opinion dynamics. Methods, implementation, and findings will be added as the work progresses. There is no dataset, experimental result, or performance figure to report yet.",
            ],
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "Work in progress",
        title: "A sketch of diffusion, not a finding.",
        blocks: [
          { kind: "custom", id: "network" },
          {
            kind: "note",
            text: "Illustrative network simulation — not research results. The animation shows a simple spreading process so the idea can be seen. It is not the thesis model and it does not use a real social graph.",
          },
        ],
      },
    ],
  },
  {
    slug: "tuteme",
    number: "07",
    title: "TuteMe: Peer-to-Peer Learning Platform",
    folderTitle: "TuteMe: Notes From Students To Students",
    subtitle: "Sometimes, the best explanation of a difficult subject comes from another student.",
    color: "#B5D8B9",
    categories: ["design", "innovation"],
    categoryLabel: "Edtech / Entrepreneurship / Product design",
    tags: ["Team Leadership", "Product Development", "Figma", "Python", "Microsoft Excel", "Interface Design"],
    meta: "2020 · 1 year",
    context: "Four-person team · Alisa Lamina, project lead · about one year",
    featured: false,
    summary:
      "Some of the most useful learning resources come from students themselves. With this idea in mind, I led a team of four to develop TuteMe, a platform concept where students could share, discover, and exchange study notes. It was my first experience bringing a team together around a product idea, exploring user needs, and turning a concept into an interactive prototype.",
    archiveSummary:
      "A peer-to-peer learning platform I led with a four-person team for a year, for sharing lectures, summaries, and explanations.",
    intro: ["Sometimes, the best explanation of a difficult subject comes from another student."],
    links: [
      {
        label: "Explore original prototype",
        href: "https://www.figma.com/proto/zqsItBqdt22KMEa4rIsIwv/tuteme?node-id=258-3&scaling=scale-down&content-scaling=fixed&starting-point-node-id=258%3A3",
        kind: "prototype",
      },
    ],
    embedUrl:
      "https://www.figma.com/embed?embed_host=share&url=https://www.figma.com/proto/zqsItBqdt22KMEa4rIsIwv/tuteme?node-id=258-3&scaling=scale-down&content-scaling=fixed&starting-point-node-id=258%3A3",
    slidesLabel: "Full slide deck",
    slides: Array.from({ length: 9 }, (_, index) => ({
      src: `/projects/tuteme/deck/${String(index + 1).padStart(2, "0")}.jpg`,
      alt: `TuteMe presentation, slide ${index + 1} of 9.`,
    })),
    hero: {
      src: "/projects/tuteme/spread-05.webp",
      alt: "TuteMe main page design from the early portfolio, with tutors, summaries, and filters.",
    },
    side: [
      { src: "/projects/tuteme/spread-06.webp", alt: "Tutor and summary cards from the TuteMe design." },
      { src: "/projects/tuteme/spread-08.webp", alt: "Summary preview screen from the TuteMe design." },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The concept",
        title: "A library built by the people who use it.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "TuteMe is a platform concept for discovering, sharing, and reviewing educational summaries and learning materials across subjects. The early portfolio describes it as a place to find a personal explanation of a topic, and to build a community around that exchange.",
              "I led a four-person team for about a year and worked on the product design. The project received recognition during my IB school years. The portfolio does not attach a specific award name to TuteMe, so none is added here.",
            ],
          },
          {
            kind: "features",
            items: [
              { title: "Profiles", text: "Registering makes someone a tutor, beginning as a beginner and becoming a pro after enough summaries and a sufficient rating." },
              { title: "Search and filtering", text: "The main page gathers top tutors, top summaries, and filters so a subject can be approached through people or through materials." },
              { title: "Previews, reviews, comments", text: "Every material has a preview and a conversation around it, so a reader can judge the explanation before committing." },
              { title: "Optional payment", text: "The concept keeps features free unless a tutor sets a price on viewing, saving, or downloading. A preview can stop at a paywall." },
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "Designing the experience",
        title: "The original boards, in their original language.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The interface drawings in the 2024 portfolio are in Russian. They are shown as they were designed. Sign-up, the main page, tutor and summary cards, search, the summary preview, and the account are the core of the flow.",
              "The same portfolio records the tools as Figma, Python, and Microsoft Excel. What is visible here is the product design. The Figma link opens the original prototype.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/tuteme/spread-05.webp",
              alt: "Portfolio board of the TuteMe main page, filters, top tutors, and top summaries.",
              caption: "Main page. Labels on the board mark filters, tutors, summaries, and the profile.",
            },
          },
          {
            kind: "pair",
            images: [
              { src: "/projects/tuteme/spread-06.webp", alt: "Cards for a tutor and a summary, annotated with grade, subject, rating, and status.", caption: "Tutor card and summary card." },
              { src: "/projects/tuteme/spread-09.webp", alt: "Summary preview with a price and comments, for tutors who charge to continue.", caption: "A preview that can ask for payment to continue." },
            ],
          },
          {
            kind: "note",
            text: "Copyright was part of the concept: material that is not the publisher’s own work needed the rights holder’s permission before it could be posted.",
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "An early entrepreneurial experience",
        title: "A product is also a reason to return.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "TuteMe was a chance to think about more than a set of screens. The free-to-use default, the optional price, the rating that unlocks a pro status, and the comments around each summary were all ways of asking how a student community might sustain itself.",
              "It did not become a launched company. It was the project where I first spent a year taking one educational idea through a team, a structure, and a designed service.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "explore-me",
    number: "08",
    title: "Explore Me: Interactive Mental Health Stories",
    folderTitle: "Explore Me: Mental Health App",
    subtitle: "The first project I researched, designed, and presented at the age of 14.",
    color: "#F2DFBD",
    categories: ["design"],
    categoryLabel: "Product concept / Mental wellbeing / Design",
    tags: ["Figma", "Adobe Illustrator", "User Research", "Illustration", "Interface Design", "Public Speaking"],
    meta: "2021 · 6 months",
    context: "First product concept · Engineers of the Future",
    featured: false,
    summary:
      "At 14, I wanted to make learning about mental health more approachable. I created Explore Me, an app concept that introduces psychological difficulties through interactive stories and illustrated characters. From initial research to storytelling, illustration, and interface design, I developed the project independently. What started as a personal idea went on to receive recognition at two student innovation competitions.",
    archiveSummary:
      "An interactive storytelling platform about mental health, developed in 2021. Winner of the Breakthrough competition and the Engineers of the Future conference.",
    intro: ["The first project I researched, designed, and presented at the age of 14."],
    links: [],
    slidesLabel: "Full slide deck",
    slides: Array.from({ length: 5 }, (_, index) => ({
      src: `/projects/explore-me/deck/${String(index + 1).padStart(2, "0")}.jpg`,
      alt: `Explore Me presentation, slide ${index + 1} of 5.`,
    })),
    hero: {
      src: "/projects/explore-me/phone.jpg",
      alt: "A phone on a stone surface showing the Explore Me story screen.",
    },
    side: [
      { src: "/projects/explore-me/stage.jpg", alt: "Students on stage at an awards ceremony, with balloons and a presentation screen behind them." },
      { src: "/projects/explore-me/photos/conference.webp", alt: "A young presenter at a wooden podium beneath a slide of survey pie charts." },
    ],
    sections: [
      {
        id: "overview",
        nav: "Overview",
        kicker: "The beginning",
        title: "A first attempt to make a feeling visible.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "Explore Me was a mental wellbeing application concept. The 2024 portfolio describes it as a service for reading and watching interactive stories about characters and their mental health problems, so that learning about those problems could feel more approachable.",
              "It introduced me to identifying a problem, doing research, and turning the idea into a visual experience. The portfolio lists the tools as Figma and Illustrator, over about six months. It is a concept. It is not a clinical product, and it makes no claim of therapeutic effect.",
            ],
          },
        ],
      },
      {
        id: "product",
        nav: "Product",
        kicker: "The design",
        title: "Stories, not a diagnosis.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The original screens are organised as a small library. A home page offers characters “for you” and others that are popular. A favourites shelf keeps the ones a reader returns to. A story profile introduces the character, a reading time, and themes such as depression or chronic fatigue, then offers a start button. Search and a simple account sit beside that.",
              "The characters drawn in the concept include Aristarch Romanovich, Little Mary, and Antony. Some interface labels are in Russian, because that is how the screens were made. They are preserved here.",
            ],
          },
          { kind: "custom", id: "explore-phones" },
          {
            kind: "figure",
            image: {
              src: "/projects/explore-me/spread-15.webp",
              alt: "Portfolio page describing the research and design challenge for Explore Me.",
              caption: "The portfolio’s own note on the early research and the challenge of learning the design tools.",
            },
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        kicker: "My first recognition",
        title: "A conference room, and a slide of pie charts.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "The project won the Engineers of the Future competition, where I presented the concept in a conference format.",
            ],
          },
          {
            kind: "figure",
            image: {
              src: "/projects/explore-me/photos/conference.webp",
              alt: "Alisa at a wooden podium presenting, with a projected slide of Russian-language pie charts about tiredness and rest.",
              caption: "Engineers of the Future — presenting my first product concept at the age of 14.",
            },
          },
        ],
      },
      {
        id: "technical",
        nav: "Technical details",
        kicker: "Why it matters",
        title: "The start of a longer practice.",
        blocks: [
          {
            kind: "paragraphs",
            text: [
              "This project was the beginning of a much longer journey: learning how to transform curiosity into research, research into ideas, and ideas into something tangible.",
              "The later work in this archive — products, models, business prototypes — still follows that sequence. Explore Me is kept here as it was: illustrated, a little earnest, and specific.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "audience-decode",
    number: "10",
    title: "Audience Analytics & Recommendation Systems",
    folderTitle: "Audience Analytics & Personalisation",
    subtitle: "What can millions of movie ratings tell us about audience behaviour, content performance, and personalisation?",
    color: "#F7F1E8",
    categories: ["technology", "research"],
    categoryLabel: "Research / Data analysis",
    tags: ["Python", "Pandas", "NumPy", "SciPy", "Scikit-learn", "Matplotlib", "Seaborn", "PCA", "Sparse Matrices", "Unsupervised Learning"],
    ticker: [
      "Large-scale dataset processing",
      "Data cleaning & deduplication",
      "Exploratory data analysis",
      "Statistical & temporal analysis",
      "User behaviour analysis",
      "Feature engineering",
      "User & movie clustering",
      "Clustering performance evaluation",
      "Hybrid recommendation system design",
    ],
    meta: "2025",
    context: "Movie ratings and viewer activity",
    featured: false,
    summary:
      "Behind millions of movie ratings are people with very different tastes, habits, and expectations. I analysed over 3.6 million ratings to understand audience behaviour, discover patterns in engagement, and identify distinct user and movie segments. The findings became the foundation for a proposed personalised recommendation system that goes beyond simply suggesting the most popular content.",
    archiveSummary:
      "An individual study of more than 3.6 million movie ratings, audience and content segments, and how those segments could support recommendations.",
    intro: ["What can millions of movie ratings tell us about audience behaviour, content performance, and personalisation?"],
    links: [
      { label: "View source code", href: "https://github.com/allisala/Audience-Decode-321961", kind: "code" },
    ],
    hero: {
      src: "/projects/audience-decode/platform-growth.png",
      alt: "Three charts of platform growth, seasonal rating patterns, and trends by movie release year.",
    },
    side: [
      {
        src: "/projects/audience-decode/rating-distribution.png",
        alt: "Violin plots of rating distributions split by user activity level.",
      },
    ],
    sections: [],
  },
];

const projectOrder = [
  "breathing",
  "leaf",
  "auction-house",
  "audience-decode",
  "compliance-radar",
  "cake-and-sip",
  "opinion-diffusion",
  "explore-me",
  "tuteme",
];

projects.sort((a, b) => projectOrder.indexOf(a.slug) - projectOrder.indexOf(b.slug));
projects.forEach((project, index) => {
  project.number = String(index + 1).padStart(2, "0");
});

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function featuredProjects() {
  return projects.filter((project) => project.featured);
}

export function neighbours(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: undefined, next: undefined };
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}

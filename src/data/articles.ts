export type ArticleSection = {
  title: string;
  paragraphs: string[];
};

export type Article = {
  role: string;
  skills: string[];
  stackLabel?: string;
  highlights?: { label: string; value: string }[];
  sections: ArticleSection[];
};

export const articles: Record<string, Article> = {
  breathing: {
    role: "Data Analysis, Machine Learning, Product Development & Design",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "GeoPandas",
      "Plotly",
      "SHAP",
      "Geospatial Analysis",
      "Figma",
    ],
    highlights: [{ label: "Achievement", value: "Winner of the Accenture Grand Challenge" }],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "As part of the Accenture Grand Challenge at LUISS, our team of four explored a decade of European air pollution data. Our objective was to understand how air pollution evolves, identify the factors influencing it and develop a machine learning approach capable of predicting its concentration.",
        ],
      },
      {
        title: "Understanding the data",
        paragraphs: [
          "We started with approximately 468,000 observations from ten years of European Environment Agency air quality statistics, covering the period from 2015 to 2024.",
          "We narrowed our research to Italy and focused on PM2.5 — fine particulate matter and one of the most harmful air pollutants to human health.",
          "To build a more comprehensive understanding of air pollution, we worked with eight categories of datasets, incorporating information about pollution measurements, monitoring stations, weather conditions, population, land cover and administrative boundaries.",
          "One of our most important methodological decisions was to move beyond annual averages and model pollution at a monthly level.",
          "Annual observations provide a useful overview of long-term trends but conceal seasonal variations. By integrating monthly measurements from OpenAQ for 2020–2024 with environmental and geographical data, we could investigate pollution dynamics in greater detail.",
        ],
      },
      {
        title: "From data to predictions",
        paragraphs: [
          "We developed three modelling approaches, experimenting with Random Forest, XGBoost and Ridge Regression, as well as incorporating historical pollution measurements into our predictive features.",
          "We evaluated our models across both temporal and spatial splits to investigate their ability to generalise to future periods and previously unseen monitoring stations.",
          "Our objective was not simply to predict PM2.5 concentrations, but also to explore how environmental and urban characteristics relate to predicted air quality.",
          "This created a foundation for investigating potential environmental interventions and understanding how different scenarios might influence pollution levels.",
        ],
      },
      {
        title: "From predictions to a product",
        paragraphs: [
          "Once the technical part of the project was complete, I started asking myself a different question: who could actually benefit from this data?",
          "I wanted to take our research beyond an analytical notebook and create something that could help people improve their neighbourhoods.",
          "This is how the idea of RespiraBene came to me.",
          "RespiraBene is a civic platform concept designed to make environmental data accessible and encourage citizens to participate in urban development.",
          "Verified local residents could create proposals for their neighbourhoods directly on an interactive map, suggesting interventions such as introducing green spaces, restricting vehicle access or addressing urban ventilation concerns.",
          "The platform would allow users to explore estimated changes in air quality under different scenarios, helping them understand the potential environmental implications of their proposals.",
          "I independently developed the product concept, designed the entire platform and created its interactive prototype.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I worked alongside my three teammates throughout the analytical and technical stages of the project, organising and reviewing data, merging datasets, analysing features, developing machine learning models and improving their performance.",
          "Beyond the technical work, I independently created the RespiraBene concept and prototype, developed interactive 3D map visualisations and designed the final presentation.",
          "Together, we presented our research and proposed solution to Accenture.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "Our strongest model achieved an R² of 0.671 when evaluated on previously unseen monitoring stations.",
          "Our analysis also revealed geographical and seasonal patterns in air pollution, particularly across Northern Italy and the Po Valley, and highlighted relationships between environmental characteristics and PM2.5 concentrations.",
          "The project demonstrated how predictive analytics could become the foundation for a citizen-oriented environmental platform.",
          "Although our research focused on Italy, the RespiraBene concept could be adapted to other countries by integrating relevant local data and validating the models for those environments.",
          "Italy was only the beginning.",
          "Our project was selected by Accenture as the winning project of the Grand Challenge.",
        ],
      },
      {
        title: "Project presentation",
        paragraphs: [
          "Explore our complete presentation, from the initial data analysis and modelling experiments to the RespiraBene platform.",
        ],
      },
    ],
  },
  leaf: {
    role: "AI Development, Team Coordination, Product Development & Design",
    skills: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "Sentence Transformers",
      "FAISS",
      "BM25",
      "Scikit-learn",
      "Ollama",
      "Flan-T5",
      "Streamlit",
      "Plotly",
      "Figma",
    ],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "As part of the AI Techniques module at LUISS, our team collaborated with LEAF to develop an intelligent search engine for a catalogue of approximately 20,000 AI prompts.",
          "Traditional keyword-based search can struggle when users describe similar tasks using different terminology.",
          "Our objective was to develop a retrieval system that could understand the intention behind a query and return prompts that were genuinely relevant to the user’s needs.",
        ],
      },
      {
        title: "Building the search engine",
        paragraphs: [
          "We developed a hybrid retrieval architecture combining semantic and lexical search.",
          "Using Sentence Transformers, we converted prompts into numerical embeddings and indexed them with FAISS. BM25 complemented semantic retrieval by identifying relevant keywords and exact textual matches.",
          "We introduced an agentic query-rewriting layer that generates alternative formulations of a user’s request, combining their results through Reciprocal Rank Fusion.",
          "To further improve retrieval quality, we incorporated Cross-Encoder reranking, metadata-based scoring and intent-adaptive ranking. The system also considers popularity, quality and freshness while reducing repetitive results through diversification.",
          "We developed a working Streamlit application to compare retrieval pipelines and inspect their results.",
        ],
      },
      {
        title: "Evaluating the system",
        paragraphs: [
          "We compared three retrieval pipelines using a benchmark of 200 queries.",
          "The full agentic pipeline achieved a mean Precision@10 of 0.797, with an average response time of approximately 9.4 seconds.",
          "The version without Cross-Encoder reranking achieved the highest Mean Reciprocal Rank of 0.941 and returned results in approximately 4.2 seconds.",
          "These experiments revealed an important trade-off between retrieval quality and response time.",
          "We also conducted a human relevance assessment and experimented with different embedding models and reranker fine-tuning.",
        ],
      },
      {
        title: "From search engine to product",
        paragraphs: [
          "While developing the retrieval system, I started exploring how the technology could become part of an actual product.",
          "I independently developed PromptKaban, a platform concept designed to make discovering and reusing AI prompts intuitive.",
          "I created the complete product concept, interface and interactive Figma prototype, translating the underlying technical architecture into a user-oriented experience.",
          "The prototype explores how users could search naturally, discover relevant prompts and interact with different retrieval configurations.",
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I contributed to team coordination, conceptualisation, technical methodology, software development, experimentation, visualisation and analysis.",
          "Alongside the collaborative development of the retrieval engine, I independently created the PromptKaban product concept and interface.",
          "This project allowed me to explore both the engineering behind intelligent search and the product decisions that determine whether such technology is useful to people.",
        ],
      },
    ],
  },
  "auction-house": {
    role: "Independent Software Engineering & Cloud Development",
    skills: [
      "Python",
      "Microsoft Azure",
      "Azure Functions",
      "Azure Queue Storage",
      "Azure Blob Storage",
      "Application Insights",
      "HTTP APIs",
      "Serverless Architecture",
      "Optimistic Concurrency Control",
      "Matplotlib",
      "Figma",
    ],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "During my Resilient Distributed Systems module at the University of Leeds, I wanted to explore how distributed applications handle concurrent requests while maintaining a consistent state.",
          "An online auction provided an interesting example of this challenge.",
          "Multiple users can submit bids simultaneously, but the system must prevent conflicting updates and maintain a single valid auction price and winning bidder.",
        ],
      },
      {
        title: "Designing the architecture",
        paragraphs: [
          "I designed and implemented a serverless auction system on Microsoft Azure using three Azure Functions, two message queues and Blob Storage.",
          "The system separates incoming request validation, bid processing and result recording into asynchronous stages.",
          "This architecture allows the HTTP endpoint to acknowledge incoming requests without waiting for the entire bidding process to finish.",
          "To manage concurrent updates, I implemented optimistic concurrency control using Azure Blob Storage ETags.",
          "When multiple requests attempt to update the same auction, the system detects conflicting writes and retries the operation against the latest available state.",
        ],
      },
      {
        title: "Testing the system",
        paragraphs: [
          "I deployed the application on Azure and tested its behaviour under different concurrent workloads.",
          "During the initial concurrency experiment, all 161 HTTP requests across four batches were acknowledged successfully.",
          "At 100 concurrent requests, the median HTTP response time was approximately 0.72 seconds.",
          "However, analysing the asynchronous workflow revealed a different performance picture. Across 164 matched bid records, the median interval between queueing and result recording was approximately 139 seconds.",
          "I investigated failed invocations, retry behaviour and contention over shared auction state using Application Insights.",
          "I also developed a separate local simulation to investigate how distributing 1,000 bids across multiple auction lots could reduce conflicting updates.",
        ],
      },
      {
        title: "Making the architecture accessible",
        paragraphs: [
          "I wanted to present the system in a way that would be understandable even to someone unfamiliar with distributed computing.",
          "I independently designed a pixel-art auction house inspired by retro video games, creating an interactive visual demonstration of the bidding process, system architecture and experimental results.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "This project gave me practical experience designing, deploying, monitoring and evaluating a cloud-based distributed application.",
          "It also helped me understand that accepting requests quickly, maintaining consistency and completing asynchronous operations efficiently are separate engineering challenges.",
        ],
      },
    ],
  },
  "audience-decode": {
    role: "Independent Data Analytics & Machine Learning",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "SciPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "PCA",
      "Sparse Matrices",
      "Unsupervised Learning",
    ],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "I wanted to explore how behavioural data could help entertainment platforms better understand their audiences and content catalogues.",
          "Rather than simply identifying the highest-rated movies, I was interested in understanding how users engage with content, how their behaviour differs and how these insights could support more personalised recommendations.",
        ],
      },
      {
        title: "Understanding the data",
        paragraphs: [
          "I worked with a dataset containing more than 3.6 million movie ratings.",
          "I began by cleaning the data, resolving duplicate interactions, investigating distributions and recalculating user and movie statistics.",
          "Through exploratory data analysis, I investigated platform growth, seasonal activity, rating behaviour, engagement patterns and the relationship between content popularity and perceived quality.",
          "The analysis revealed that a relatively small proportion of users and movies accounted for a substantial share of platform activity.",
          "It also showed that highly rated content was not necessarily the most popular, highlighting the importance of distinguishing audience reach from audience satisfaction.",
        ],
      },
      {
        title: "Audience and content segmentation",
        paragraphs: [
          "I engineered behavioural features and compared four clustering algorithms: K-Means, Gaussian Mixture Models, BIRCH and Agglomerative Clustering.",
          "I evaluated their performance using statistical metrics, computational scalability and the practical interpretability of the resulting segments.",
          "The final K-Means configuration identified six distinct audience segments, representing different engagement and rating behaviours.",
          "I also identified four movie segments: blockbusters, hidden gems, polarising content and poor performers.",
          "These segments provide a more detailed understanding of how different audiences interact with different types of content.",
        ],
      },
      {
        title: "Exploring recommendation systems",
        paragraphs: [
          "I explored how audience and content segmentation could support a hybrid recommendation system.",
          "The proposed approach considers both user behaviour and content characteristics to support more relevant content discovery.",
          "One of the main technical challenges was the sparsity of the data. Approximately 99.94% of the user–movie interaction matrix was empty.",
          "Using sparse matrix representations allowed me to work with millions of interactions without the computational cost of storing a dense matrix.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "The project demonstrates how exploratory analysis, behavioural segmentation and machine learning can support product decisions in digital entertainment.",
          "Potential applications include personalised content discovery, audience targeting, engagement analysis and identifying underexposed content with strong audience satisfaction.",
          "The experience helped me understand how data analytics can connect technical experimentation with practical product and business questions.",
        ],
      },
    ],
  },
  "compliance-radar": {
    role: "Data Analytics, Statistical Analysis & Machine Learning",
    skills: [
      "Python",
      "SQL",
      "SQLite",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Statistical Analysis",
      "Feature Engineering",
      "Classification",
      "Clustering",
    ],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "Compliance Radar was a collaborative machine learning project focused on understanding organisational performance and identifying departments with elevated compliance risks.",
          "For me, the most interesting part of the project was learning how to work with complex and imperfect data.",
          "Before developing predictive models, we needed to understand what the available information represented, how reliable it was and whether it could support meaningful conclusions.",
        ],
      },
      {
        title: "Understanding the data",
        paragraphs: [
          "We worked with a relational database containing information about departmental performance, compliance, audits and organisational risk.",
          "The data required extensive preparation. We investigated missing values, inconsistencies between tables, variable distributions and relationships between organisational characteristics.",
          "One of our findings was that missing information was concentrated within particular departmental categories rather than distributed randomly.",
          "We compared different missing-value imputation strategies, examining how each affected the original distributions and aggregated statistics.",
          "We also investigated inconsistencies in existing high-risk classifications to avoid introducing misleading information into our models.",
          "After cleaning and preparation, our analytical dataset contained 424 departments.",
        ],
      },
      {
        title: "Developing meaningful risk indicators",
        paragraphs: [
          "We explored relationships between compliance scores, operational characteristics and existing risk indicators.",
          "Using the distribution of compliance scores, we defined non-compliance as a score of 55 or below, corresponding to the lower quarter of the dataset.",
          "We compared Logistic Regression, Support Vector Classification and Histogram Gradient Boosting to estimate the probability of non-compliance.",
          "Logistic Regression was selected because its interpretability allowed us to examine the relationship between individual features and predicted risk.",
          "We subsequently used K-Means to segment predicted probabilities into low, medium and high-risk groups.",
          "We also investigated composite indicators that combine multiple organisational characteristics into more comprehensive risk measurements.",
        ],
      },
      {
        title: "Making the analysis actionable",
        paragraphs: [
          "The project included a dashboard prototype designed to present departmental risk levels and compliance information in a more accessible format.",
          "The objective was to explore how analytical findings could support risk monitoring, prioritisation and further investigation.",
          "Rather than presenting a single score without context, we wanted to make the underlying information easier to understand.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "This project helped me develop a structured approach to data analytics, from understanding relational data and investigating its quality to engineering features, evaluating models and interpreting their outputs.",
          "It taught me that meaningful risk analytics begins with understanding the data itself, not with selecting the most sophisticated machine learning algorithm.",
        ],
      },
    ],
  },
  "cake-and-sip": {
    role: "Business Innovation, Customer Research, Financial Planning & Prototyping",
    stackLabel: "Skills & tools",
    skills: [
      "Business Strategy",
      "Customer Acquisition",
      "Market Research",
      "Financial Modelling",
      "Marketing",
      "Service Design",
      "Figma",
    ],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "As part of the Innovation in Practice module at the University of Leeds, our team worked with Northern Grain Co-op, a local worker-owned artisan bakery.",
          "Through research and conversations with the bakery, we discovered that approximately 80% of its customers were returning customers.",
          "The business had developed a loyal community, but reaching younger audiences remained a challenge.",
          "Our task was to develop an innovative solution that respected the bakery’s values while requiring limited investment and staff resources.",
        ],
      },
      {
        title: "Developing the concept",
        paragraphs: [
          "We developed Cake & Sip, a social cake-decorating experience designed to introduce younger customers to the bakery.",
          "Participants would spend an evening decorating cakes, socialising and enjoying drinks at a partner venue.",
          "University societies would serve as our initial promotional channel, allowing the bakery to reach students through existing communities.",
          "However, the objective extended beyond organising an enjoyable event.",
          "Each participant would receive a £3 bakery voucher inside their cake box, encouraging them to visit the bakery afterwards.",
          "The concept was designed as a customer acquisition strategy that connects an engaging social experience with a measurable business objective.",
        ],
      },
      {
        title: "Making the business work",
        paragraphs: [
          "We developed a financial model incorporating ingredients, packaging, staff, venue costs and marketing.",
          "With a proposed ticket price of £35 and a capacity of 16 participants, the event could generate £560 in revenue against estimated costs of £429.06.",
          "This would result in a projected surplus of £130.94, with 13 paying participants required to break even.",
          "We also developed a pilot strategy to evaluate demand, operational feasibility and voucher redemption before expanding the concept.",
        ],
      },
      {
        title: "Bringing the idea to life",
        paragraphs: [
          "Our team created a physical prototype of the experience, including decorated cakes, packaging, promotional materials and bakery vouchers.",
          "I contributed to developing the concept, financial planning, marketing strategy, prototype development and presentation.",
          "Working with a real business encouraged us to consider not only the attractiveness of our idea but also its operational and financial feasibility.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "We presented Northern Grain Co-op with a customer acquisition concept, financial projections, a physical prototype and a practical implementation plan.",
          "The project demonstrated how customer research, business strategy and creative thinking can be combined to address a real commercial challenge.",
        ],
      },
      {
        title: "Project presentation",
        paragraphs: [
          "Explore our complete presentation, including research, concept development, financial planning, prototype and proposed pilot.",
        ],
      },
    ],
  },
  "opinion-diffusion": {
    role: "Independent Research",
    skills: [
      "Julia",
      "Python",
      "Network Science",
      "Graph Theory",
      "Hypergraphs",
      "Opinion Dynamics",
      "Mathematical Modelling",
      "Computational Simulation",
    ],
    highlights: [{ label: "Status", value: "Bachelor’s thesis · In progress" }],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "When we consume media online, we often engage not only with the content itself but also with other people’s reactions to it.",
          "Comments, discussions and shared experiences can become an important part of how we interpret information.",
          "I became interested in whether these social interactions could influence both the formation of opinions and the diffusion of media content.",
          "This question became the starting point for my bachelor’s thesis in Social Network Analysis at LUISS.",
        ],
      },
      {
        title: "Research direction",
        paragraphs: [
          "My research explores the relationship between network structure, social influence and collective behaviour.",
          "I am particularly interested in homophily and conformity, and how these mechanisms influence opinion dynamics within online communities.",
          "Traditional graph models represent interactions as connections between pairs of individuals. However, online discussions frequently involve multiple participants influencing one another within the same conversation.",
          "I am therefore exploring hypergraph-based models that allow these higher-order interactions to be represented more naturally.",
        ],
      },
      {
        title: "Current work",
        paragraphs: [
          "My current research involves studying mathematical models of opinion dynamics, exploring Reddit discussion data and working with computational simulations in Julia.",
          "I am investigating how different interaction structures and behavioural assumptions can influence the evolution of opinions across a network.",
          "The broader objective is to understand how social interactions surrounding media consumption may contribute to collective behaviour and information diffusion.",
          "The research is ongoing, with further methodology, experiments and findings to be added as the thesis develops.",
        ],
      },
    ],
  },
  tuteme: {
    role: "Project Lead & Product Designer",
    stackLabel: "Skills & tools",
    skills: ["Team Leadership", "Product Development", "Figma", "Python", "Microsoft Excel", "Interface Design"],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "While I was at school, I noticed how frequently students exchanged notes, explained difficult topics to one another and developed their own ways of understanding the same material.",
          "I wanted to create a platform where students could share their knowledge and discover explanations that suited their individual learning styles.",
          "This idea became TuteMe.",
        ],
      },
      {
        title: "Developing the platform",
        paragraphs: [
          "TuteMe was designed as a peer-to-peer educational platform for discovering, sharing and reviewing lectures and study summaries across different subjects.",
          "Students could search for learning materials, explore tutor profiles, preview summaries, leave reviews and save useful resources.",
          "We also developed a system of contributor levels, allowing users to progress from beginner to professional tutors based on their activity and ratings.",
          "Contributors could share their materials freely or choose to charge for access, creating an opportunity for students to benefit from the knowledge they shared.",
        ],
      },
      {
        title: "Leading the project",
        paragraphs: [
          "I led a four-person team for approximately one year, coordinating our work and developing the product concept and interface.",
          "This was one of my first experiences managing a long-term collaborative project.",
          "Beyond designing the platform, I explored how community participation, contributor incentives and content quality could influence the development of an educational product.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "TuteMe became an early exploration of the relationship between technology, education and entrepreneurship.",
          "The experience helped me discover my interest in product development and taught me how to organise a team around a shared idea.",
        ],
      },
    ],
  },
  dgtal: {
    role: "Independent Product Concept & Interface Design",
    skills: ["Figma", "Fusion 360", "Blender", "3D Modelling", "Interface Design"],
    sections: [
      {
        title: "How it started",
        paragraphs: [
          "DGTAL began with my interest in fashion, technology and the environmental consequences of clothing overconsumption.",
          "I researched the development of fast fashion and explored whether digital fashion could offer alternative ways for people to experience clothing.",
          "I became particularly interested in how augmented reality and 3D modelling could influence the future of fashion.",
        ],
      },
      {
        title: "Developing the concept",
        paragraphs: [
          "I designed DGTAL as an online platform where digital fashion designers could share their creations and users could discover and purchase virtual garments.",
          "The interface included a main page, search functionality, product pages and a camera-based scanner concept for virtual try-on.",
          "Alongside interface design, I explored 3D modelling tools to better understand the technical requirements behind digital garments.",
        ],
      },
      {
        title: "The outcome",
        paragraphs: [
          "DGTAL allowed me to combine research, creative thinking and experimentation with unfamiliar technologies.",
          "It was an early exploration of how emerging technologies could inspire alternative business models and product experiences within an established industry.",
        ],
      },
    ],
  },
  "explore-me": {
    role: "Independent Research, Product Development & Illustration",
    stackLabel: "Skills & tools",
    skills: ["Figma", "Adobe Illustrator", "User Research", "Illustration", "Interface Design", "Public Speaking"],
    highlights: [
      { label: "Achievements", value: "Winner of the Breakthrough competition, 2021. Winner of the Engineers of the Future conference, 2022." },
    ],
    sections: [
      {
        title: "Where it all began",
        paragraphs: [
          "When I was 14, I became interested in how digital products could help people better understand mental health and recognise different emotional experiences.",
          "I wanted to explore whether interactive storytelling could make these topics more accessible and relatable.",
          "I began by conducting questionnaire-based research among students to understand their experiences and attitudes towards mental wellbeing.",
        ],
      },
      {
        title: "Creating my first product",
        paragraphs: [
          "I developed Explore Me, an interactive storytelling platform featuring illustrated characters experiencing different mental health challenges.",
          "Users could discover characters, explore their stories, search for relevant topics and save stories they connected with.",
          "My objective was to create an accessible educational experience that encouraged reflection and helped people feel less isolated in their experiences.",
          "I independently developed the concept, conducted research, created illustrations and designed the interface.",
          "During the project, I also taught myself how to work with digital design tools, including Figma and Adobe Illustrator.",
        ],
      },
      {
        title: "Presenting the project",
        paragraphs: [
          "After approximately six months of development, I presented Explore Me at several school competitions and conferences.",
          "The project won the Breakthrough competition at School No. 1575 in 2021.",
          "In 2022, I presented it at the MGK conference and won the Engineers of the Future conference.",
          "These were my first experiences presenting an independently developed project to a wider audience.",
        ],
      },
      {
        title: "Looking back",
        paragraphs: [
          "Although my interests have since expanded into artificial intelligence, data analytics, software engineering and business innovation, Explore Me represents the beginning of my interest in developing products.",
          "It was the first time I took an idea from an initial question through research, design and a public presentation.",
          "That is why it remains part of my portfolio today.",
        ],
      },
    ],
  },
};

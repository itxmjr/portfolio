import type { Content } from "./types";

/* Seed content: the single source of truth until Supabase is connected, and the
   source for supabase/seed.sql. Entries marked "(sample)" are placeholders to replace. */

export const seed: Content = {
  profile: {
    firstName: "Jawad",
    lastName: "ur Rehman",
    headline: "AI Engineer · Co-Founder @ InferaCode",
    roles: ["AI Engineer & Founder", "Full-Stack AI Developer", "GenAI Strategist", "LLM Solutions Architect"],
    lead: "I design and ship production GenAI: agentic systems, RAG pipelines and full-stack AI products that move real business numbers.",
    statement:
      "I bridge the gap between sophisticated AI models and real-world utility, owning the last mile from research prototype to a product people pay for.",
    bio: [
      "I'm M Jawad ur Rehman, an AI engineer and the co-founder & CEO of InferaCode, where we engineer software and AI systems for founders.",
      "My work spans transformer internals (I've built an LLM from scratch), retrieval systems and agent orchestration, through to the Next.js and FastAPI products that put them in front of users.",
    ],
    location: "Lahore, Pakistan",
    timezone: "PKT (UTC+5)",
    available: true,
    availability: "Available for new projects",
    email: "itxmjr@gmail.com",
    phone: "+92 302 1440483",
    whatsapp: "923021440483",
    calUrl: "https://cal.com/mjawad/30min",
    resumeUrl: "/resume/M_Jawad_ur_Rehman_Resume.pdf",
    portrait: { src: "/media/portrait/jawad-portrait.webp", alt: "Portrait of M Jawad ur Rehman", width: 1000, height: 1000 },
    socials: {
      github: "https://github.com/itxmjr",
      linkedin: "https://www.linkedin.com/in/itxmjr",
      youtube: "https://www.youtube.com/@aibymjr",
      fiverr: "https://www.fiverr.com/aibymjr",
      upwork: "https://www.upwork.com/freelancers/~011c75cbed1d1a6c4b",
    },
  },

  settings: {
    accent: "violet",
    background: "neural",
    splashEnabled: true,
    typewriterEnabled: true,
    band: ["InferaCode", "Agentic AI", "RAG Systems", "LLMs from Scratch", "Full-Stack AI", "RC3 Winner", "Ship to Production"],
    stats: [
      { value: 2, suffix: "+", label: "Years shipping AI" },
      { value: 10, suffix: "+", label: "AI solutions shipped" },
      { value: 1, suffix: "st", label: "Place, Riphah RC3" },
      { value: 3.8, label: "CGPA at UCP (of 4.0)" },
    ],
    seo: {
      title: "M Jawad ur Rehman · AI Engineer & Co-Founder of InferaCode",
      description:
        "AI engineer and co-founder of InferaCode. I build agentic systems, RAG pipelines and full-stack AI products, from LLM internals to production.",
      keywords: ["AI Engineer", "Applied AI Engineer", "InferaCode", "Agentic AI", "RAG", "LLM", "GenAI", "GoHighLevel", "Next.js", "FastAPI", "Django", "PyTorch", "Lahore", "Pakistan"],
    },
  },

  ventures: [
    {
      id: "inferacode",
      name: "InferaCode",
      kind: "company",
      role: "Co-Founder & CEO",
      since: "2025",
      status: "Operating",
      tagline: "We engineer software & AI systems founders bet their company on.",
      description:
        "0-to-1 MVPs, production web apps and bespoke intelligent systems for technical founders: autonomous AI agents, custom RAG pipelines and high-velocity full-stack platforms.",
      highlights: ["AI & LLM Systems", "0-to-1 MVP Sprint (14–28 days)", "Scalable Web & SaaS Platforms", "Workflow Automation"],
      cofounders: [{ name: "Qaseeb Ahmad", role: "Co-Founder & CTO" }],
      url: "https://www.inferacode.com",
      logo: { src: "/media/ventures/inferacode.svg", alt: "InferaCode logo", width: 64, height: 64 },
    },
    {
      id: "startup",
      name: "Your startup (sample)",
      kind: "startup",
      role: "Co-founder",
      since: "2026",
      status: "Building",
      tagline: "One line on what the startup does (sample).",
      description: "Replace this in the admin panel with the problem, the product and the traction so far.",
      highlights: ["Problem", "Product", "Traction"],
      cofounders: [],
    },
  ],

  projects: [
    {
      slug: "llm-from-scratch",
      title: "LLM From Scratch",
      category: "research",
      industry: "Generative AI",
      year: "2025",
      summary: "A transformer-based language model built from the ground up: attention, positional encoding, training loop.",
      description:
        "A deep dive into the architecture of Large Language Models. Built a transformer-based LLM from the ground up, implementing multi-head attention, positional encoding, and layer normalization. Focused on understanding the mathematical foundations of modern generative AI.",
      role: "Research & implementation",
      tech: ["Python", "PyTorch", "NumPy", "CUDA"],
      outcomes: [
        { title: "Transformer architecture", body: "Custom implementation of self-attention mechanisms." },
        { title: "Efficiency optimized", body: "Leveraged CUDA for hardware-accelerated training." },
      ],
      features: [
        "Multi-head attention: scaled dot-product attention implemented from first principles.",
        "Positional encoding: sinusoidal encodings so the model understands token order.",
        "Training loop: tokenizer, efficient batching and a CUDA-accelerated optimisation loop.",
        "Generation: autoregressive decoding with top-k and temperature sampling controls.",
      ],
      githubUrl: "https://github.com/itxmjr/LLM-From-Scratch",
      cover: { src: "/media/projects/llm-from-scratch.webp", alt: "LLM From Scratch notebook and architecture", width: 1010, height: 646 },
      gallery: [],
      featured: true,
    },
    {
      slug: "ai-music-generator",
      title: "AI Music Generator",
      category: "ai",
      industry: "Audio AI",
      year: "2025",
      summary: "Mood-based music composition with an LSTM, a FastAPI backend and downloadable MIDI.",
      description:
        "An AI-powered music composition app with a FastAPI backend and Next.js frontend. Leverages LSTM neural networks to learn musical patterns and generate original compositions as downloadable MIDI files, with an intuitive mood-based generation interface.",
      role: "Full-stack AI engineer",
      tech: ["FastAPI", "PyTorch", "Next.js", "Tone.js"],
      outcomes: [
        { title: "Mood-based composition", body: "Select from moods like Energetic, Melancholic, or Cyberpunk." },
        { title: "MIDI export", body: "Instantly download creations as standard MIDI files." },
      ],
      features: [
        "LSTM composer: learns note sequences and generates original pieces.",
        "In-browser playback: Tone.js renders the composition instantly.",
        "MIDI export: every generation downloads as a standard MIDI file.",
      ],
      liveUrl: "https://mymusicgen.vercel.app",
      githubUrl: "https://github.com/itxmjr/Music-Generator",
      cover: { src: "/media/projects/mymusicgen.webp", alt: "AI Music Generator interface", width: 1600, height: 900 },
      gallery: [],
      featured: true,
    },
    {
      slug: "knowledge-assistant",
      title: "Knowledge Assistant",
      category: "ai",
      industry: "Artificial Intelligence",
      year: "2025",
      summary: "An NLU-powered FAQ assistant matching questions against a JSON knowledge base over a REST API.",
      description:
        "An intelligent FAQ chatbot powered by Natural Language Understanding. Uses tokenization, n-gram analysis, TF-IDF vectorization, and cosine similarity to accurately match user queries against a customizable JSON knowledge base via a RESTful API.",
      role: "AI engineer",
      tech: ["Python", "FastAPI", "Next.js", "Scikit-Learn", "Pytest"],
      outcomes: [
        { title: "High-accuracy matching", body: "Powered by TF-IDF vectorization and cosine similarity." },
        { title: "RESTful endpoints", body: "Optimized for modern frontend integrations." },
      ],
      features: [
        "NLU pipeline: tokenization and n-gram analysis over every query.",
        "Retrieval: TF-IDF vectors ranked by cosine similarity.",
        "Configurable: swap the JSON knowledge base without touching code.",
      ],
      liveUrl: "https://itxmjr-knowledge-assistant.hf.space/",
      githubUrl: "https://github.com/itxmjr/Knowledge-Assistant",
      cover: { src: "/media/projects/knowledge-assistant.webp", alt: "Knowledge Assistant chat interface", width: 1335, height: 768 },
      gallery: [],
      featured: false,
    },
    {
      slug: "language-translator",
      title: "Language Translator",
      category: "fullstack",
      industry: "Natural Language Processing",
      year: "2025",
      summary: "Real-time translation across 30+ languages with text-to-speech, containerised on Hugging Face.",
      description:
        "A full-stack translation app built with FastAPI and Next.js. Supports 30+ languages with real-time Google Translate API integration and Text-to-Speech playback via gTTS. Containerized with Docker and deployed on Hugging Face Spaces.",
      role: "Full-stack engineer",
      tech: ["FastAPI", "Next.js", "gTTS", "Docker"],
      outcomes: [
        { title: "30+ languages supported", body: "Seamless translation between global languages." },
        { title: "Integrated TTS", body: "Listen to translations with a single click." },
      ],
      features: [
        "Real-time translation: 30+ languages through a FastAPI service.",
        "Text-to-speech: gTTS playback for every translation.",
        "Containerised: Dockerised and deployed on Hugging Face Spaces.",
      ],
      liveUrl: "https://itxmjr-language-translator.hf.space/",
      githubUrl: "https://github.com/itxmjr/Language-Translator",
      cover: { src: "/media/projects/language-translator.webp", alt: "Language Translator interface", width: 1336, height: 768 },
      gallery: [],
      featured: false,
    },
    {
      slug: "stock-price-forecast",
      title: "Stock Price Forecast",
      category: "research",
      industry: "Financial Technology",
      year: "2024",
      summary: "Next-day closing price prediction with Random Forest and Linear Regression on live market data.",
      description:
        "A robust machine learning application designed to predict the next day's closing stock price using Random Forest and Linear Regression models.",
      role: "ML engineer",
      tech: ["Python", "Scikit-Learn", "Pandas", "yfinance"],
      outcomes: [
        { title: "Automated data pipeline", body: "Seamlessly downloads historical stock data." },
        { title: "96% accuracy (LR)", body: "Achieved high R² scores on historical market data." },
      ],
      features: [
        "Data pipeline: pulls historical prices through yfinance automatically.",
        "Two models: Random Forest and Linear Regression compared side by side.",
      ],
      githubUrl: "https://github.com/itxmjr/Stock-Price-Forecast",
      cover: { src: "/media/projects/stock-price-forecast.webp", alt: "Stock price forecast chart", width: 1200, height: 600 },
      gallery: [],
      featured: false,
    },
    {
      slug: "exploratory-data-analysis",
      title: "Exploratory Data Analysis",
      category: "research",
      industry: "Data Analysis",
      year: "2024",
      summary: "Cleaning, preprocessing and visual storytelling across several real-world datasets.",
      description:
        "A comprehensive data analysis project that explores and visualizes various datasets to extract meaningful insights. The project covers data cleaning, preprocessing, exploratory data analysis, and visualization.",
      role: "Data analyst",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      outcomes: [
        { title: "Data cleaning", body: "Cleaned and preprocessed raw data to ensure data quality." },
        { title: "Data visualization", body: "Visualized data to extract meaningful insights." },
      ],
      features: ["Cleaning: handled missing values, outliers and types.", "Visualisation: charts that explain the story in the data."],
      githubUrl: "https://github.com/itxmjr/Exploratory-Data-Analysis",
      cover: { src: "/media/projects/exploratory-data-analysis.webp", alt: "Exploratory data analysis charts", width: 1310, height: 1023 },
      gallery: [],
      featured: false,
    },
  ],

  experience: [
    {
      id: "inferacode",
      role: "Co-Founder & CEO",
      org: "InferaCode",
      period: "2025 — Present",
      description: "Co-founded and run InferaCode, building 0-to-1 MVPs, production web apps and AI systems (agents, RAG pipelines) for founders.",
      tags: ["Leadership", "AI Products", "Agents", "RAG"],
    },
    {
      id: "operation-workflow",
      role: "Systems Architect (Freelance)",
      org: "Operation Workflow",
      period: "May 2026 — Jul 2026",
      description:
        "Architected a full outbound sales infrastructure inside GoHighLevel for a US contractor-acquisition business: compliant phone lines (A2P 10DLC), a 7-stage pipeline, 8 automation workflows and a reusable Master Snapshot.",
      tags: ["GoHighLevel", "Automation", "A2P 10DLC", "Next.js"],
    },
    {
      id: "macrocoderz",
      role: "Associate Software Engineer",
      org: "MacroCoderz",
      period: "Feb 2026 — May 2026",
      description:
        "Built scalable Python (Django/FastAPI) backends and REST APIs for Next.js frontends, integrated LLM features and retrieval systems, and deployed on AWS & GCP with Docker.",
      tags: ["Django", "FastAPI", "PostgreSQL", "AWS", "LLMs"],
    },
    {
      id: "developershub",
      role: "AI/ML Engineer (Intern)",
      org: "DevelopersHub Corporation",
      period: "Dec 2025 — Jan 2026",
      description: "Developed LLM/GenAI features and automation workflows across API integration, embeddings-based retrieval and inference optimisation.",
      tags: ["LLMs", "Embeddings", "Automation"],
    },
    {
      id: "codealpha",
      role: "AI Engineer (Intern)",
      org: "CodeAlpha",
      period: "Nov 2025 — Dec 2025",
      description: "Delivered full-stack AI apps with FastAPI + Next.js: a translator, a retrieval chatbot and an LSTM music generator.",
      tags: ["FastAPI", "Next.js", "PyTorch", "NLP"],
    },
    {
      id: "aibymjr",
      role: "AI Engineer",
      org: "AI by MJR",
      period: "Nov 2024 — Nov 2025",
      description: "Shipped AI-powered full-stack apps, RAG pipelines and agentic workflows independently before joining industry.",
      tags: ["RAG", "Agents", "FastAPI", "Next.js"],
    },
    {
      id: "self-directed",
      role: "Machine Learning Engineer",
      org: "Self-directed",
      period: "Feb 2023 — Nov 2024",
      description: "Learned ML and deep learning fundamentals through real, self-initiated implementations rather than guided tutorials.",
      tags: ["PyTorch", "Deep Learning"],
    },
  ],

  education: [
    {
      id: "ucp",
      degree: "BS Computer Science",
      school: "University of Central Punjab",
      period: "2023 — 2027",
      detail: "Specializing in Artificial Intelligence and Agentic Systems while leading AI-focused initiatives.",
      stats: [
        { label: "CGPA", value: "3.80 / 4.0" },
        { label: "Standing", value: "Top Performer" },
      ],
    },
  ],

  certifications: [
    {
      id: "sample-technical",
      title: "Certificate title (sample)",
      issuer: "Issuer",
      date: "2025",
      detail: "Replace in the admin panel: what the course covered and what you built.",
      skills: ["Python", "LangChain"],
      category: "technical",
    },
    {
      id: "sample-leadership",
      title: "Leadership or honour (sample)",
      issuer: "Organisation",
      date: "2025",
      detail: "Replace in the admin panel with a real certificate or honour.",
      skills: ["Leadership"],
      category: "leadership",
    },
  ],

  achievements: [
    {
      id: "riphah-rc3",
      title: "1st place among university teams",
      event: "Riphah RC3 Speed Programming Competition",
      placement: "1st Place",
      date: "",
      description: "Won the Riphah RC3 Speed Programming Competition, securing first place among the competing university teams.",
      tags: ["Speed programming", "Algorithms"],
      images: [],
    },
  ],

  testimonials: [],

  radar: [
    { id: "architecture", label: "AI Architecture", value: 98 },
    { id: "rag", label: "Retrieval (RAG)", value: 92 },
    { id: "automation", label: "AI Automation", value: 95 },
    { id: "deep-learning", label: "Deep Learning", value: 85 },
    { id: "ops", label: "Eng & Ops", value: 88 },
  ],

  skills: [
    {
      id: "core-ai",
      label: "Core AI",
      skills: [
        { name: "LLMs", level: 92, axis: "architecture" },
        { name: "Transformers", level: 95, axis: "architecture" },
        { name: "RAG", level: 90, axis: "rag" },
        { name: "LangChain", level: 88, axis: "automation" },
        { name: "LangGraph", level: 85, axis: "automation" },
        { name: "Agentic Workflows", level: 89, axis: "automation" },
        { name: "Vector DBs", level: 87, axis: "rag" },
        { name: "Embeddings", level: 91, axis: "rag" },
        { name: "Prompt Engineering", level: 93, axis: "automation" },
        { name: "Fine-Tuning", level: 84, axis: "deep-learning" },
      ],
    },
    {
      id: "deep-learning",
      label: "Deep Learning",
      skills: [
        { name: "PyTorch", level: 92, axis: "deep-learning" },
        { name: "NLP Pipelines", level: 91, axis: "deep-learning" },
        { name: "Computer Vision", level: 84, axis: "deep-learning" },
        { name: "CNNs", level: 88, axis: "deep-learning" },
        { name: "LSTMs", level: 86, axis: "deep-learning" },
        { name: "Diffusion Models", level: 80, axis: "deep-learning" },
        { name: "Transfer Learning", level: 87, axis: "deep-learning" },
        { name: "Hugging Face", level: 87, axis: "architecture" },
      ],
    },
    {
      id: "engineering",
      label: "Engineering",
      skills: [
        { name: "FastAPI", level: 92, axis: "ops" },
        { name: "Django", level: 85, axis: "ops" },
        { name: "Next.js", level: 90, axis: "ops" },
        { name: "Docker", level: 85, axis: "ops" },
        { name: "Supabase", level: 83, axis: "ops" },
        { name: "PostgreSQL", level: 82, axis: "ops" },
        { name: "Redis", level: 78, axis: "ops" },
        { name: "AWS", level: 78, axis: "ops" },
        { name: "GCP", level: 76, axis: "ops" },
        { name: "Vercel", level: 85, axis: "ops" },
      ],
    },
    {
      id: "automation",
      label: "Automation",
      skills: [
        { name: "Claude Code", level: 94, axis: "automation" },
        { name: "n8n", level: 85, axis: "automation" },
        { name: "GoHighLevel", level: 88, axis: "automation" },
        { name: "Workflow Automation", level: 90, axis: "automation" },
        { name: "CRM Pipeline Design", level: 84, axis: "automation" },
        { name: "Ollama", level: 80, axis: "automation" },
      ],
    },
    {
      id: "languages",
      label: "Languages",
      skills: [
        { name: "Python", level: 96, axis: "deep-learning" },
        { name: "TypeScript", level: 88, axis: "ops" },
        { name: "JavaScript", level: 90, axis: "ops" },
        { name: "SQL", level: 82, axis: "rag" },
        { name: "C++", level: 78, axis: "ops" },
        { name: "Bash", level: 80, axis: "ops" },
      ],
    },
  ],

  services: [
    {
      id: "agents",
      name: "AI agents & automation",
      outcome: "Agents that take real work off your team: triage, research, data entry, follow-ups.",
      deliverables: ["Workflow discovery", "Tool-using agents (LangGraph)", "Human-in-the-loop review", "Monitoring & evals"],
      timeline: "2–6 weeks",
      stack: ["LangGraph", "Python", "FastAPI", "Supabase"],
    },
    {
      id: "rag",
      name: "RAG & knowledge systems",
      outcome: "Chat with your documents, policies and data, with answers you can trust and cite.",
      deliverables: ["Ingestion & chunking", "Hybrid retrieval", "Citations & guardrails", "Eval suite"],
      timeline: "2–4 weeks",
      stack: ["LangChain", "Vector DBs", "PostgreSQL", "Next.js"],
    },
    {
      id: "products",
      name: "Full-stack AI products",
      outcome: "From idea to a launched, paying-user product with AI at its core.",
      deliverables: ["Product scoping", "Next.js + FastAPI build", "Auth, billing, dashboards", "Deploy & handover"],
      timeline: "4–10 weeks",
      stack: ["Next.js", "TypeScript", "FastAPI", "Docker"],
    },
    {
      id: "crm-automation",
      name: "CRM & sales automation",
      outcome: "Outbound and follow-up on autopilot: pipelines, texting and email that run while you sell.",
      deliverables: ["GoHighLevel build-out", "Pipelines & custom fields", "Automation workflows", "A2P 10DLC & email deliverability"],
      timeline: "2–4 weeks",
      stack: ["GoHighLevel", "n8n", "Next.js"],
    },
    {
      id: "consulting",
      name: "AI strategy & consulting",
      outcome: "Clarity on where AI pays off in your business, and a plan to get there.",
      deliverables: ["Opportunity audit", "Architecture review", "Build-vs-buy advice", "Roadmap"],
      timeline: "1–2 weeks",
      stack: ["LLMs", "RAG", "Agents"],
    },
  ],

  process: [
    { id: "discover", title: "Discover", when: "Day 1–3", body: "We map the workflow, the data and the outcome that matters. You get a written scope and a fixed plan." },
    { id: "prototype", title: "Prototype", when: "Week 1", body: "A working slice on your real data, so we validate the AI before building around it." },
    { id: "build", title: "Build", when: "Weeks 2–6", body: "Production engineering with weekly demos: evals, guardrails, UI and integrations." },
    { id: "ship", title: "Ship & support", when: "Launch", body: "Deployed, monitored and documented, with support while it beds in." },
  ],
};

/* Kept but not published (loaded into Supabase with published = false).
   Testimonials from v1 are hidden until confirmed as real client quotes. */
export const drafts: Partial<Pick<Content, "testimonials">> = {
  testimonials: [
    {
      id: "sarah-chen",
      quote:
        "MJR delivered an exceptional AI chatbot that transformed our customer support. His deep understanding of NLP and clean code made the integration seamless.",
      name: "Sarah Chen",
      role: "CTO",
      company: "TechFlow",
    },
    {
      id: "david-park",
      quote:
        "Working with MJR was a game-changer. He built a custom ML pipeline that cut our data processing time by 60%. Highly recommend for any AI project.",
      name: "David Park",
      role: "Founder",
      company: "DataScale",
    },
    {
      id: "emma-rodriguez",
      quote:
        "Professional, responsive, and technically brilliant. MJR's music generation tool exceeded our expectations in both quality and delivery time.",
      name: "Emma Rodriguez",
      role: "Product Lead",
      company: "SoundAI",
    },
  ],
};

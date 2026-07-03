export const PERSONAL = {
  name: "Anchit Lahkar",
  role: "Quantum ML Researcher · CS Undergraduate",
  location: "Kattankulathur, Chennai",
  email: "anchitlahkar0202@gmail.com",
  phone: "+91-87240-61954",
  github: "https://github.com/Anchitlahkar",
  linkedin: "https://linkedin.com/in/anchit-lahkar",
  tagline: "Building systems that model reality, secure information, and reconstruct the world from first principles.",
  bio: "CS undergraduate at SRMIST researching quantum machine learning. I've shipped a top-2% Google Prompt Wars platform, post-quantum crypto tools, photogrammetry pipelines, and production websites — not because I've found my niche, but because I haven't stopped being curious.",
  photoPlaceholder: "/images/anchit.jpg", // Add your photo here
};

export const EDUCATION = [
  {
    institution: "SRM Institute of Science and Technology",
    shortName: "SRMIST",
    degree: "B.Tech Computer Science and Engineering",
    period: "2025 – 2029",
    location: "Kattankulathur, Chennai",
    cgpa: "9.8 / 10",
    rank: "NIRF Rank 11 · QS Top 54 Indian Universities",
    note: "Semesters 1–2",
    highlight: true,
  },
  {
    institution: "Maria's Public School",
    shortName: "Maria's",
    degree: "Higher Secondary Education",
    period: "2013 – 2025",
    location: "Guwahati, Assam",
    cgpa: null,
    scores: [
      { label: "Class X", value: "93%" },
      { label: "Class XII", value: "85%" },
    ],
    highlight: false,
  },
];

export type ProjectStatus = "live" | "upcoming" | "research";

export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  accentColor: string;
  accentDim: string;
  description: string;
  detail: string;
  tech: string[];
  links: { label: string; url: string }[];
  achievement?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "carbonsense",
    number: "001",
    title: "CarbonSense",
    subtitle: "AI-Powered Carbon Footprint Platform",
    status: "live",
    accentColor: "var(--color-bio)",
    accentDim: "var(--color-bio-dim)",
    description:
      "A carbon intelligence cockpit built for Google Prompt Wars 2026, where it ranked #727 of 35,548 entries. TERRA, a Gemini-powered coach, sits on top of a 3D Planet Twin rendered in React Three Fiber, receipt OCR, and an optimization engine that finds up to 40% emission-reduction pathways.",
    detail:
      "The carbon math is deterministic TypeScript spread across 7 packages with 258 passing unit tests — AI is deliberately confined to reasoning and OCR, never calculations. Supabase handles auth with JWT and row-level security.",
    tech: ["React", "TypeScript", "Supabase", "Gemini 1.5 Flash", "React Three Fiber"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
    achievement: "Google Prompt Wars · Top 2% of 35,548",
  },
  {
    id: "quantum-lab",
    number: "002",
    title: "QHack Quantum Lab",
    subtitle: "Full-Stack Quantum Circuit Workbench",
    status: "live",
    accentColor: "var(--color-lavender)",
    accentDim: "var(--color-lavender-dim)",
    description:
      "A dual-workspace quantum circuit simulator supporting 20+ gates — from H and CNOT to QFT, Grover, and VQE ansatz — with 1024-shot sampling. The FastAPI backend compiles circuits through Qiskit Aer and streams results over a persistent WebSocket.",
    detail:
      "Side-by-side circuit comparison uses the Bhattacharyya coefficient on output distributions. Step-by-step statevector playback shows a Bloch sphere per qubit, and a rule-based optimizer suggests gate cancellations and rotation merges.",
    tech: ["Next.js", "TypeScript", "FastAPI", "Qiskit Aer", "WebSocket"],
    links: [
      { label: "Live", url: "https://qinsight-sigma.vercel.app" },
      { label: "GitHub", url: "https://github.com/Anchitlahkar" },
    ],
  },
  {
    id: "qsecurex",
    number: "003",
    title: "QSecureX",
    subtitle: "Post-Quantum Secure File Exchange",
    status: "live",
    accentColor: "var(--color-signal)",
    accentDim: "var(--color-signal-dim)",
    description:
      "A hybrid post-quantum file exchange combining Kyber768 key encapsulation and ML-DSA-44 signatures with AES-256-GCM encryption and Zstandard compression. Files are chunked into 2MB blocks with HMAC-SHA256 dynamic boundaries to resist boundary-analysis attacks.",
    detail:
      "Uploads resume after failure with 5-pass exponential backoff and pre-allocated disk reservation. A multithreaded PyQt6 GUI stays responsive through CPU-heavy encryption. Built in 24 hours at Ultron 9.0.",
    tech: ["Python", "Kyber768 / liboqs", "ML-DSA-44", "AES-256-GCM", "PyQt6"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
    achievement: "Ultron 9.0 · Top 10 / 300+ Teams",
  },
  {
    id: "alpha-forge",
    number: "004",
    title: "Alpha-Forge",
    subtitle: "Personal Research Intelligence Pipeline",
    status: "live",
    accentColor: "var(--color-amber)",
    accentDim: "var(--color-amber-dim)",
    description:
      "A zero-infrastructure intelligence aggregator that scans RSS feeds across finance, AI, quantum computing, semiconductors, and startups, scores every article with a weighted signal formula, and publishes a glassmorphism dashboard to GitHub Pages on every run.",
    detail:
      "Gemini output is validated against 11-field Pydantic schemas with automatic JSON repair, API keys rotate on quota exhaustion, and the day's top insight lands in Telegram — no server anywhere.",
    tech: ["Python", "Gemini 2.5 Flash", "GitHub Actions", "Pydantic", "Telegram API"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
  {
    id: "frame2scene",
    number: "005",
    title: "Frame2Scene",
    subtitle: "Photogrammetry Pipeline & Point Cloud Viewer",
    status: "live",
    accentColor: "var(--color-coral)",
    accentDim: "var(--color-coral-dim)",
    description:
      "A Windows photogrammetry pipeline that turns raw video into dense 3D point clouds: FFmpeg frame extraction, then COLMAP sparse-to-dense reconstruction with 8,192 SIFT features per frame.",
    detail:
      "A custom C++/Raylib viewer renders the result with rotate, pan, zoom, PCA alignment, and density controls. Pitched for Samsung Solve for Tomorrow as a 3D anatomical-model generation tool.",
    tech: ["C++", "COLMAP / CUDA", "Raylib", "Python", "FFmpeg"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
  {
    id: "forkcast",
    number: "006",
    title: "ForkCast",
    subtitle: "Real-Time Multiplayer Food Decision Engine",
    status: "live",
    accentColor: "var(--color-lavender)",
    accentDim: "var(--color-lavender-dim)",
    description:
      "Groups create a room with a 6-character code, swipe through the top five nearby restaurants, and get a winner computed in a race-condition-safe Firestore transaction. Built and shipped in 24 hours.",
    detail:
      "Every client stays in sync through Firestore onSnapshot listeners; vote aggregation is deterministic with tiebreak rules.",
    tech: ["Next.js 15", "TypeScript", "Firebase Firestore", "Google Places API", "Framer Motion"],
    links: [
      { label: "Live", url: "https://forkcast-iota.vercel.app" },
      { label: "GitHub", url: "https://github.com/Anchitlahkar/ForkCast" },
    ],
    achievement: "3rd Place · Ship In a Day Buildathon",
  },
  {
    id: "dreams-creation",
    number: "007",
    title: "Dreams Creation",
    subtitle: "Production Preschool Network Website",
    status: "live",
    accentColor: "var(--color-signal)",
    accentDim: "var(--color-signal-dim)",
    description:
      "The live website for a three-branch preschool network in Guwahati serving 220+ students — draggable canvas hero, GSAP scroll parallax, parent login, and an admissions flow that routes enquiries straight to Telegram.",
    detail:
      "Server-side rendering handles SEO; every Git commit deploys through Vercel CI/CD. Real users, real traffic, real stakes.",
    tech: ["Next.js 15", "GSAP ScrollTrigger", "Framer Motion", "Canvas", "Vercel"],
    links: [{ label: "Live", url: "https://dreamscreation.vercel.app" }],
  },
  {
    id: "qshield",
    number: "008",
    title: "QShield",
    subtitle: "Unified Quantum-Resistant Security Platform",
    status: "upcoming",
    accentColor: "var(--color-bio)",
    accentDim: "var(--color-bio-dim)",
    description:
      "An evolution of QSecureX into a complete security platform — quantum-resistant authentication, encrypted communications, and organizational key management under one interface. Designed for teams operating in a post-quantum threat landscape.",
    detail:
      "Expanding QSecureX's file exchange core into a full security suite: multi-party key ceremonies, role-based access control, audit trails, and a real-time threat dashboard. Integrating NIST FIPS 205/204 standards.",
    tech: ["Next.js", "ML-KEM", "ML-DSA", "PostgreSQL", "Redis"],
    links: [],
  },
  {
    id: "quant-framework",
    number: "009",
    title: "Quant Trading Framework",
    subtitle: "Research-Grade Algorithmic Trading System",
    status: "upcoming",
    accentColor: "var(--color-amber)",
    accentDim: "var(--color-amber-dim)",
    description:
      "A research-grade quantitative trading system built for statistical rigor, not results. Walk-forward validation, bootstrap confidence intervals, Sharpe on out-of-sample data, Kelly Criterion position sizing, and Monte Carlo simulation.",
    detail:
      "The goal is not edge — it is the infrastructure capable of searching for edge in a disciplined, statistically sound way. A C++ low-latency execution core handles order routing while Python handles strategy research and backtesting.",
    tech: ["Python", "C++", "CUDA", "Monte Carlo", "Statistical Testing"],
    links: [],
  },
];

export const RESEARCH = [
  {
    id: "qml-wildfire",
    title: "Quantum Machine Learning · Forest Fire Detection",
    institution: "SRMIST — Dept. of Computing Technologies",
    supervisor: "Dr. Manju A",
    period: "Jan 2026 – Present",
    status: "active",
    question: "Can a shallow quantum circuit match a Random Forest?",
    description:
      "I'm building a binary classifier for forest-fire detection with Variational Quantum Circuits in PennyLane, benchmarked head-to-head against Logistic Regression and Random Forest baselines on environmental sensor data. The current focus is encoding — comparing amplitude and angle encoding to see how each shapes expressibility and generalization on tabular datasets.",
    domains: ["Quantum Machine Learning", "Variational Quantum Circuits", "PennyLane", "Benchmarking"],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Rank #727 / 35,548 — Top 2%",
    event: "Google Prompt Wars 2026",
    org: "Google · AI Code Submission Track",
    date: "2026",
    description:
      "Placed in the top 2% of a global AI code competition with CarbonSense, judged on code quality, Gemini API integration depth, and product completeness.",
    highlight: true,
  },
  {
    title: "ICPC High Honor",
    event: "Chennai Multi-Provincial Contest",
    org: "International Collegiate Programming Contest",
    date: "Nov 2025",
    description:
      "Competed as part of a 3-member SRMIST team, solving problems in graph theory, optimization, and data structures inside a 5-hour window.",
    highlight: true,
  },
  {
    title: "Top 10 / 300+ Teams",
    event: "Ultron 9.0 Hackathon",
    org: "SRMIST · IEEE HIZE and Futurix",
    date: "Jan 2026",
    description:
      "Led a team to Top 10 of 300+, taking QSecureX from concept to working post-quantum file exchange in 24 hours.",
    highlight: true,
  },
  {
    title: "3rd Place",
    event: "Ship In a Day Buildathon",
    org: "Online · 24-Hour Build",
    date: "Mar 2026",
    description:
      "Shipped ForkCast — live sync, Places API, race-safe winner finalization — inside the 24-hour window.",
    highlight: false,
  },
];

export const SKILLS = {
  languages: ["Python", "TypeScript", "JavaScript", "C++", "Java"],
  ml: ["PyTorch", "TensorFlow", "OpenCV", "Scikit-Learn", "Gemini API"],
  research: [
    "Quantum Machine Learning",
    "Post-Quantum Cryptography",
    "Lattice-Based Algorithms",
    "Computer Vision",
  ],
  frameworks: ["React", "Next.js", "FastAPI", "PennyLane", "Qiskit"],
  databases: ["Supabase (PostgreSQL)", "Firebase Firestore", "MySQL"],
  learning: ["Qiskit Runtime", "Quantum Error Mitigation", "LangChain"],
};

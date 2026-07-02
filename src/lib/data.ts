export const PERSONAL = {
  name: "Anchit Lahkar",
  role: "Systems Researcher · CS Undergraduate",
  location: "Kattankulathur, Chennai",
  email: "anchitlahkar0202@gmail.com",
  phone: "+91-87240-61954",
  github: "https://github.com/Anchitlahkar",
  linkedin: "https://linkedin.com/in/anchit-lahkar",
  tagline: "Building systems that model reality, secure information, and reconstruct the world from first principles.",
  bio: "CS undergraduate at SRMIST conducting research in quantum-inspired optimization and computational biology. I work across quantum algorithms, post-quantum cryptography, computer vision, and full-stack systems — not because I've found my niche, but because I haven't stopped being curious.",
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
    id: "quantum-lab",
    number: "001",
    title: "Quantum Lab",
    subtitle: "Quantum Circuit Simulation Platform",
    status: "live",
    accentColor: "var(--color-lavender)",
    accentDim: "var(--color-lavender-dim)",
    description:
      "A full-stack quantum circuit simulator with an interactive builder supporting 20+ gates — H, X, CNOT, CRX, QFT, Grover, Oracle. Real-time step-by-step statevector playback and Bloch sphere visualization per qubit.",
    detail:
      "Engineered a FastAPI/WebSocket backend that compiles gate sequences, expands composite gates (e.g., SWAP → 3 CNOTs), and runs Qiskit Aer simulations — returning per-step statevectors for up to 8-qubit circuits. Implemented dual-circuit comparison mode and variational/hybrid workflow with theta-scan optimization.",
    tech: ["Next.js", "TypeScript", "Qiskit", "FastAPI", "WebSocket", "Zustand", "Python"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
  {
    id: "frame2scene",
    number: "002",
    title: "Frame2Scene",
    subtitle: "Video-to-3D Photogrammetry Pipeline",
    status: "live",
    accentColor: "var(--color-signal)",
    accentDim: "var(--color-signal-dim)",
    description:
      "A high-performance photogrammetry pipeline converting raw video into dense 3D point clouds. Adaptive frame selection using optical flow and sharpness analysis. A multi-level fallback reconstruction system that negotiates VRAM constraints in real time.",
    detail:
      "Custom C++ point cloud viewer with PCA alignment and intelligent camera pose estimation. The pipeline handles scenes ranging from small objects to room-scale environments with automatic quality assessment.",
    tech: ["Python", "COLMAP", "OpenCV", "C++", "Raylib", "CUDA", "FFmpeg"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
  {
    id: "qsecurex",
    number: "003",
    title: "QSecureX",
    subtitle: "Post-Quantum Secure File Exchange",
    status: "live",
    accentColor: "var(--color-bio)",
    accentDim: "var(--color-bio-dim)",
    description:
      "A post-quantum secure file exchange platform with a hybrid cryptographic layer combining Kyber768 key encapsulation with AES-256-GCM. Memory-bounded streaming encryption for arbitrary file sizes. Built to defend against harvest-now-decrypt-later attacks.",
    detail:
      "Aligned framework architecture with SSH and TLS upgrade strategies deployed by GitHub and Cloudflare. Segmented upload with resumable transfers and exponential backoff retry logic. Built and shipped in a 24-hour hackathon window.",
    tech: ["Python", "ML-KEM / Kyber768", "ML-DSA-44", "AES-256-GCM", "FastAPI", "PyQt6", "liboqs"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
    achievement: "Ultron 9.0 · Top 10 / 300+ Teams",
  },
  {
    id: "qshield",
    number: "004",
    title: "QShield",
    subtitle: "Unified Quantum-Resistant Security Platform",
    status: "upcoming",
    accentColor: "var(--color-bio)",
    accentDim: "var(--color-bio-dim)",
    description:
      "An evolution of QSecureX into a complete security platform — quantum-resistant authentication, encrypted communications, and organizational key management under one interface. Designed for teams operating in a post-quantum threat landscape.",
    detail:
      "Expanding QSecureX's file exchange core into a full security suite: multi-party key ceremonies, role-based access control, audit trails, and a real-time threat dashboard. Integrating NIST FIPS 205/204 standards.",
    tech: ["Next.js", "Python", "ML-KEM", "ML-DSA", "PostgreSQL", "Redis", "liboqs"],
    links: [],
  },
  {
    id: "forkcast",
    number: "005",
    title: "ForkCast",
    subtitle: "Multiplayer Food Decision Engine",
    status: "live",
    accentColor: "var(--color-amber)",
    accentDim: "var(--color-amber-dim)",
    description:
      "A multiplayer web app where groups create rooms, vote on nearby restaurants via Google Places API, and receive a computed winner once all votes are submitted. Live session sync via Firebase Firestore subscriptions.",
    detail:
      "Designed a vote aggregation algorithm that scores, ranks, and resolves ties using deterministic fallback rules. Engineered live session sync pushing vote counts and participant progress to all connected clients instantly.",
    tech: ["Next.js", "TypeScript", "Firebase Firestore", "Google Places API", "Vercel"],
    links: [
      { label: "Live", url: "https://forkcastiota.vercel.app" },
      { label: "GitHub", url: "https://github.com/Anchitlahkar/ForkCast" },
    ],
    achievement: "3rd Place · Ship In a Day Buildathon",
  },
  {
    id: "quant-framework",
    number: "006",
    title: "Quant Trading Framework",
    subtitle: "Research-Grade Algorithmic Trading System",
    status: "upcoming",
    accentColor: "var(--color-amber)",
    accentDim: "var(--color-amber-dim)",
    description:
      "A research-grade quantitative trading system built for statistical rigor, not results. Walk-forward validation, bootstrap confidence intervals, Sharpe on out-of-sample data, Kelly Criterion position sizing, and Monte Carlo simulation.",
    detail:
      "The goal is not edge — it is the infrastructure capable of searching for edge in a disciplined, statistically sound way. A C++ low-latency execution core handles order routing while Python handles strategy research and backtesting.",
    tech: ["Python", "C++", "CUDA", "Scikit-Learn", "Statistical Testing", "Monte Carlo"],
    links: [],
  },
  {
    id: "neural-alphabet",
    number: "007",
    title: "Neural Alphabet Detector",
    subtitle: "CNN Handwriting Recognition System",
    status: "live",
    accentColor: "var(--color-coral)",
    accentDim: "var(--color-coral-dim)",
    description:
      "Trained a CNN on a handwritten alphabet dataset, benchmarking TensorFlow and PyTorch architectures to identify the highest-accuracy model configuration. Integrated OpenCV for image preprocessing.",
    detail:
      "Applied the trained model to ML-assisted cryptographic security research — exploring how visual pattern recognition intersects with adversarial robustness. Validated on held-out datasets across 26 character classes.",
    tech: ["Python", "TensorFlow", "PyTorch", "OpenCV", "Computer Vision"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
  {
    id: "quize",
    number: "008",
    title: "Quize",
    subtitle: "Interactive Quiz Platform",
    status: "live",
    accentColor: "var(--color-signal)",
    accentDim: "var(--color-signal-dim)",
    description:
      "A full-stack quiz platform with a React frontend and Express.js REST API, featuring per-session scoring and stateful question flow across multiple attempts. Built for and deployed in schools.",
    detail:
      "Constructed with image-based questions, teacher/student roles, and Firebase live sync. Currently live at quiz-mps.vercel.app serving real users.",
    tech: ["React", "Node.js", "Express.js", "REST API", "Firebase"],
    links: [{ label: "Live", url: "https://quiz-mps.vercel.app" }],
  },
  {
    id: "pipesight",
    number: "009",
    title: "PipeSight",
    subtitle: "Ultrasonic Corrosion Detection Hardware",
    status: "upcoming",
    accentColor: "var(--color-coral)",
    accentDim: "var(--color-coral-dim)",
    description:
      "An ESP32-based hardware system for non-invasive corrosion detection in pipelines using 40 kHz ultrasonic transducers. IRLZ44N MOSFET driver circuits generate and capture acoustic pulses; echo signatures reveal wall thinning before failure.",
    detail:
      "Designing the analog front-end and signal-processing chain in C++ on ESP32 — pulse generation, echo capture, and time-of-flight analysis. Bridges embedded systems, power electronics, and DSP into a single field-deployable device.",
    tech: ["ESP32", "C++", "Ultrasonic DSP", "Power Electronics", "Signal Processing"],
    links: [{ label: "GitHub", url: "https://github.com/Anchitlahkar" }],
  },
];

export const RESEARCH = [
  {
    id: "quantum-bio",
    title: "Quantum-Inspired Optimization · Protein Folding",
    institution: "SRMIST — Dept. of Computing Technologies",
    supervisor: "Dr. Manju A",
    period: "Jan 2026 – Present",
    status: "active",
    description:
      "Investigates quantum-inspired optimization applied to protein folding, benchmarking computational gains over classical solvers including simulated annealing across a search space of 10³⁰⁰ conformations. Models molecular energy landscapes via quantum algorithms to locate minimum-energy conformations, targeting drug discovery and bioinformatics pipelines.",
    domains: ["Quantum Computing", "Computational Biology", "Robotic Control", "AI"],
  },
];

export const ACHIEVEMENTS = [
  {
    title: "ICPC High Honor",
    event: "Chennai Multi-Provincial Contest",
    org: "International Collegiate Programming Contest",
    date: "Nov 2025",
    description:
      "Earned High Honor at ICPC Chennai 2025 as part of a 3-member SRMIST team, competing against top university teams across the region. Solved problems spanning graph theory, iterative optimization, and data structures within a 5-hour timed window.",
    highlight: true,
  },
  {
    title: "Top 10 / 300+ Teams",
    event: "Ultron 9.0 Hackathon",
    org: "SRMIST · IEEE HIZE and Futurix Association",
    date: "Jan 2026",
    description:
      "Led team to Top 10 finish, shipping a Post-Quantum Secure Exchange Framework from concept to working code within 24 hours. Implemented Kyber (ML-KEM) and NTRU Prime lattice-based cryptography under live competition constraints.",
    highlight: true,
  },
  {
    title: "3rd Place",
    event: "Ship In a Day Buildathon",
    org: "Online Buildathon",
    date: "Mar 2026",
    description:
      "Secured 3rd place by shipping ForkCast, a multiplayer restaurant voting app with live session sync, within a 24-hour build window. Delivered Firebase Firestore live-sync, Google Places API integration, and a voting algorithm under time pressure.",
    highlight: false,
  },
];

export const SKILLS = {
  languages: ["Python", "JavaScript", "TypeScript", "C++", "Java"],
  ml: ["Computer Vision", "OpenCV", "Scikit-Learn", "TensorFlow", "PyTorch"],
  research: [
    "Quantum Information Science",
    "Post-Quantum Cryptography",
    "Lattice-Based Algorithms",
    "Computational Biology",
  ],
  frameworks: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "Flask"],
  databases: ["MySQL", "Firebase Firestore", "PostgreSQL"],
  learning: ["Qiskit", "Quantum-Resistant Protocols", "Encryption Algorithms"],
};

/**
 * All site content lives here. The home page, the project pages, the résumé
 * page, the sitemap and the search metadata are generated from this file.
 */
export const PERSONAL = {
  name: "Anchit Lahkar",
  email: "anchitlahkar0202@gmail.com",
  phone: "+91-87240-61954",
  location: "Chennai and Guwahati, India",
  github: "https://github.com/Anchitlahkar",
  linkedin: "https://linkedin.com/in/anchit-lahkar",
  photo: "/images/anchit.jpg",
  intro:
    "is a computer science undergraduate in India working on quantum error correction, post-quantum security and 3D reconstruction.",
  bio: [
    "I'm in my second year of computer science at SRMIST, with a 9.8 CGPA. This December I was a research intern at IIT Guwahati, working on quantum error correction. I'm also Vice President of the SRM Quantum Computing Club.",
    "Most of what I build comes down to one question: how do you know the output is right? It's why my file transfer rejects a block if one byte changes, and why my 3D models mark which surfaces were measured and which were guessed.",
  ],
  looking: "I'm looking for a summer 2027 internship in AI, finance infrastructure or security.",
};

export type DemoId = "flight" | "circuit" | "tamper" | "risk" | "ranking" | "agent" | "race";

export type Project = {
  slug: string;
  /** Gets a full-width coloured band on the home page. Its colours are in globals.css. */
  featured?: boolean;
  name: string;
  kind: string;
  year: string;
  /** One line, used in lists and search results. */
  line: string;
  /** Short paragraph for the home page. */
  summary: string;
  result?: string;
  demo?: DemoId;
  /** A screenshot that links to the live site. */
  shot?: { src: string; alt: string; url: string };
  sections: { heading: string; text: string }[];
  facts: { value: string; label: string }[];
  stack: string[];
  links: { label: string; url: string }[];
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "vantage",
    featured: true,
    name: "VANTAGE",
    kind: "Drone video to 3D map",
    year: "2026",
    line: "Builds a 3D map from one drone pass, while it flies, and marks which parts were measured and which were guessed.",
    summary:
      "One drone pass can't see every wall, but a finished 3D model rarely says so. VANTAGE builds the map from a single flight and labels every surface as measured or guessed, so nobody trusts a wall that was never seen. Fly the drone to see the idea.",
    result: "Submitted to Smart India Hackathon 2026",
    demo: "flight",
    sections: [
      {
        heading: "The problem",
        text: "Survey drones normally fly a grid, so every surface is seen from many angles. This brief, from India's National Technical Research Organisation, allows one pass. Walls facing away are never seen, and there is no second look to catch a mistake.",
      },
      {
        heading: "The idea",
        text: "Some of what's missing can be worked out, and some can only be guessed. A normal 3D model shows both the same way. VANTAGE keeps them apart: every point is labelled as measured by the cameras, inferred by a depth network, or filled in as a wall.",
      },
      {
        heading: "Why it matters",
        text: "Someone may measure a rooftop or plan a route on this model. If a surface was never seen, the measuring tool refuses to give a number, because a confident wrong answer is worse than none.",
      },
      {
        heading: "My part",
        text: "I lead a team of six and own the architecture and the integration between subsystems.",
      },
      {
        heading: "Results",
        text: "We've tested it against real drone footage. The numbers will go here once the competition is over.",
      },
    ],
    facts: [
      { value: "1", label: "drone pass, where surveys normally fly a grid" },
      { value: "3", label: "labels for every point: measured, inferred or filled in" },
      { value: "6", label: "people on the team" },
    ],
    stack: ["Python", "COLMAP", "Depth Anything V2", "CUDA", "three.js"],
    links: [],
    note: "The code is private while the competition is running.",
  },
  {
    slug: "sqcc",
    featured: true,
    name: "sqcc.in",
    kind: "The system that runs a quantum club",
    year: "2026",
    line: "Recruitment, member portal and events platform for the SRM Quantum Computing Club.",
    summary:
      "It handles recruitment, members, tasks, meetings and events for my college's quantum club. An AI agent can help score them. It never sees a name, can't reject anyone, and can never do more than the person who gave it a key.",
    demo: "agent",
    shot: {
      src: "/images/sqcc.webp",
      alt: "The sqcc.in home page. Its headline reads: Your state is undecided until you measure it.",
      url: "https://sqcc.in",
    },
    sections: [
      {
        heading: "The problem",
        text: "A student club changes hands every year, and its memory usually leaves with whoever ran it. So no person, title or domain is written into the code. The next president sets up the club from an admin panel, not by asking a developer.",
      },
      {
        heading: "Recruitment",
        text: "Applicants register, answer a written round, do a real task from the domain they chose, then interview. Every reviewer scores against the same criteria and must give evidence for each score. A score never moves anyone by itself. A person has to press the button.",
      },
      {
        heading: "When two people click at once",
        text: "Two reviewers might decide on the same applicant in the same second. Each decision only goes through if the applicant is still in the round the reviewer was looking at, so the second click changes nothing and no one gets two emails.",
      },
      {
        heading: "The AI agent",
        text: "A reviewer gives an AI agent a key and one word: review. The agent signs in as its own user. On every request its powers are worked out again as the overlap between what that reviewer may do and what an admin has switched on. It gets written answers and nothing that identifies the person. Every call is logged with the agent, the model it claims to be, and whose key it used.",
      },
      {
        heading: "Permissions",
        text: "There are 34 permissions, held club-wide or only inside the domain someone leads. Hiding a button is a courtesy. The server checks the permission again before doing anything, and suspending an account ends its sessions at once.",
      },
      {
        heading: "Protecting real people's data",
        text: "Development and previews run on a separate database with no real applicants, and the test suite refuses to start if it could reach the live one. Backups are encrypted, and the key that opens them is kept off the computer that makes them.",
      },
      {
        heading: "Events",
        text: "Officers can design an event page from 13 kinds of block, take registrations, and issue QR passes for the door. This part is built and is waiting for its first real event.",
      },
    ],
    facts: [
      { value: "34", label: "permissions, checked on the server" },
      { value: "2,300+", label: "automated tests" },
      { value: "59", label: "database tables" },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vitest"],
    links: [{ label: "Visit sqcc.in", url: "https://sqcc.in" }],
    note: "The code is private and the portal is for members. The public site is open.",
  },
  {
    slug: "q-insight",
    featured: true,
    name: "Q-Insight",
    kind: "Quantum circuit workbench",
    year: "2026",
    line: "Build a quantum circuit, see what every gate did, and find out which gates you didn't need.",
    summary:
      "Most circuit tools show only the final result. Q-Insight replays every step, says in words what each gate changed, spots which qubits are entangled, and points out gates that cancel. A small version runs here.",
    demo: "circuit",
    sections: [
      {
        heading: "The problem",
        text: "A histogram at the end tells you what a circuit gives, not why. When it's wrong, you have no idea which gate to look at.",
      },
      {
        heading: "Step by step",
        text: "The browser sends the circuit over a WebSocket to a Python service, which runs it on Qiskit Aer and returns the full state after every gate. The interface replays that with a Bloch sphere and a histogram for each step, and a sentence on what moved.",
      },
      {
        heading: "Seeing entanglement",
        text: "You can't draw an entangled qubit by itself, because it has no state of its own. Q-Insight averages out the other qubits and measures how uncertain the one that's left is. If it's uncertain although the whole circuit isn't, it's entangled. On the Bloch sphere, that's the arrow shrinking towards the centre.",
      },
      {
        heading: "Comparing two circuits",
        text: "Two circuits sit side by side. They're compared on depth, gate count and how much their outputs overlap, using the Bhattacharyya coefficient: 1 means identical results, 0 means nothing in common. A simpler circuit only counts as better if it still gives the same answer.",
      },
      {
        heading: "Finding wasted gates",
        text: "A set of rules looks for gates that undo each other, rotations that can be merged and rotations by zero, and says exactly which ones to remove.",
      },
      {
        heading: "Limits",
        text: "Step-by-step states are kept for circuits of up to 8 qubits, because the size of the state doubles with every qubit added.",
      },
    ],
    facts: [
      { value: "19", label: "gates, plus ready-made algorithms" },
      { value: "1,024", label: "simulated runs per circuit" },
      { value: "8", label: "qubits with full step-by-step replay" },
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Qiskit Aer", "WebSocket"],
    links: [{ label: "Source code", url: "https://github.com/Anchitlahkar/Q-Insight" }],
    note: "The hosted version is offline. The repository runs locally in about five minutes.",
  },
  {
    slug: "qsecurex",
    featured: true,
    name: "QSecureX",
    kind: "Post-quantum file transfer",
    year: "2026",
    line: "Sends large files encrypted against today's computers and tomorrow's quantum ones.",
    summary:
      "Encrypted traffic can be recorded today and opened once quantum computers are good enough. QSecureX sends large files with encryption meant to survive that, through a server that can't read them. Try to tamper with a message here.",
    result: "Top 10 of 300+ teams at Ultron 9.0",
    demo: "tamper",
    sections: [
      {
        heading: "The problem",
        text: "The key exchange behind most file transfer today can be broken by a large enough quantum computer. For files that must stay private for decades that matters now, because the traffic can be stored and opened later.",
      },
      {
        heading: "How it works",
        text: "The sender and receiver agree on a key using post-quantum cryptography. The file is split into blocks, each one is sealed separately, and the sender signs the result. If anything was changed on the way, the receiver finds out.",
      },
      {
        heading: "The server",
        text: "Files go through a relay that has no keys, so it can store them and pass them on but can't read them.",
      },
      {
        heading: "Where it came from",
        text: "The first version was built in 24 hours at the Ultron 9.0 hackathon, where I led the team. It has been redesigned since and is now unpublished research. Details will follow with the paper.",
      },
    ],
    facts: [
      { value: "24 hours", label: "to build the first version" },
      { value: "3", label: "ways to use it: desktop app, command line, Python" },
      { value: "Private", label: "until the paper is out" },
    ],
    stack: ["Python", "liboqs", "AES-256-GCM", "FastAPI", "PyQt6"],
    links: [],
    note: "The code is private until the paper is out.",
  },
  {
    slug: "alpha-forge",
    featured: true,
    name: "Alpha-Forge",
    kind: "Automated daily briefing",
    year: "2026",
    line: "Reads 14 feeds every morning, scores each story, and publishes a ranked front page without a server.",
    summary:
      "Every morning it reads 14 feeds on AI, quantum, chips and finance, merges stories about the same event, scores them, and publishes a front page. The AI rates the stories, but plain code decides the order. Move the weights to see how.",
    demo: "ranking",
    sections: [
      {
        heading: "The problem",
        text: "The useful story is in there somewhere, under forty others. I wanted one page a day, in order, that I could finish.",
      },
      {
        heading: "How a story gets its place",
        text: "Gemini rates how important a story is and how relevant it is to me. Ordinary code combines those with a weight for the topic, and drops anything too weak. The order can always be explained, and changed by editing one file.",
      },
      {
        heading: "The scoring bug",
        text: 'The model liked to invent topics, such as "Semiconductors & Geopolitics". Those matched nothing in my list, so about a third of all stories quietly got a default score. Now each made-up topic is matched to the closest real one, and anything that still doesn\'t fit is reported.',
      },
      {
        heading: "Not trusting the output",
        text: "Models return broken JSON often enough to matter. Every answer is repaired if possible, then checked against a strict schema. The prompt also bans empty words, asks for a number wherever the source has one, and lets the model return nothing if a story suggests nothing worth doing.",
      },
      {
        heading: "Running on free limits",
        text: "It's a scheduled GitHub Actions job with several API keys. It tells apart a key that's only busy, which it rests and reuses, from one that has used up its day, which it retires. When the site briefly has nothing new, it shows the last good page and says how old it is.",
      },
      {
        heading: "Who else reads it",
        text: "The quantum club's website picks up its stories every morning for its own news page.",
      },
    ],
    facts: [
      { value: "14", label: "feeds read every morning" },
      { value: "70%", label: "of the score is how important the story is" },
      { value: "0", label: "servers to look after" },
    ],
    stack: ["Python", "GitHub Actions", "Pydantic", "Jinja2", "Gemini API"],
    links: [
      { label: "Today's page", url: "https://anchitlahkar.github.io/Alpha-Forge/dashboard/" },
      { label: "Source code", url: "https://github.com/Anchitlahkar/Alpha-Forge" },
    ],
  },
  {
    slug: "dreams-creation",
    featured: true,
    name: "Dreams Creation",
    kind: "Website and school system for a preschool",
    year: "2026",
    line: "The public website of a three-branch preschool, and the system behind it for parents, teachers and staff.",
    summary:
      "Behind the website are four portals, for parents, teachers, branch heads and the principal: fees and receipts, messages, class photos, alerts and admissions. Money is the part that can't go wrong. See what happens when two people approve the same payment at once.",
    demo: "race",
    shot: {
      src: "/images/dreams-creation.webp",
      alt: "The Dreams Creation home page, with a smiling sun and the headline: Helping little dreams grow into bright futures.",
      url: "https://dreamscreation.vercel.app",
    },
    sections: [
      {
        heading: "The problem",
        text: "Fees arrived by UPI, bank transfer and cash, with nothing to say which payment was for which child. Receipts were written by hand. Three branches kept their own records.",
      },
      {
        heading: "One payment, one receipt",
        text: "A parent uploads proof of payment and staff approve it. The approval only goes through if the payment is still waiting, and that check and the change happen as a single step in the database. If two people approve together, one wins and the other is told it's already done. Receipt numbers are handed out one at a time, so no two can ever match.",
      },
      {
        heading: "Who can see what",
        text: "Teachers see full details only for children in their own class. For any other child they get the name, class, a parent's phone number and allergies, because in an emergency any teacher may need those. Branch heads see only their branch. The server removes the rest before sending anything.",
      },
      {
        heading: "Photos that don't linger",
        text: "Teachers share class photos with that class's parents. After 48 hours the pictures and their records are deleted.",
      },
      {
        heading: "Admissions",
        text: "The online form follows the school's paper form field by field, so the printed copy can replace it. Approving a child also creates the parent's account and sends a link to set a password.",
      },
      {
        heading: "Made for a phone",
        text: "Parents mostly open it one-handed on a slow connection. Alerts reach them even when the site is closed, and the chat looks like the one they already use every day.",
      },
      {
        heading: "Where it stands",
        text: "The website is live. The portals are finished and waiting for the school to start using them.",
      },
    ],
    facts: [
      { value: "4", label: "portals, each with its own access" },
      { value: "220+", label: "children across 3 branches" },
      { value: "48 hours", label: "before class photos are deleted" },
    ],
    stack: ["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Web Push"],
    links: [{ label: "Visit the site", url: "https://dreamscreation.vercel.app" }],
    note: "The code is private.",
  },
  {
    slug: "carbonsense",
    name: "CarbonSense",
    kind: "Carbon footprint tracker",
    year: "2026",
    line: "Reads your receipts, works out your footprint, and ranks what to change first.",
    summary: "",
    result: "727th of 35,548 in PromptWars Challenge 3",
    sections: [
      {
        heading: "What it does",
        text: "Photograph a receipt and it estimates the carbon cost of what you bought. It forecasts where your habits lead, shows the result on a 3D planet, and ranks changes by how much they save against how hard they are to keep up.",
      },
      {
        heading: "Keeping the AI in its place",
        text: "Gemini reads receipts and writes the coaching. All of the carbon arithmetic is deterministic TypeScript with tests, so the model can't make up a figure.",
      },
    ],
    facts: [
      { value: "Top 2.1%", label: "727th of 35,548 entries" },
      { value: "258", label: "passing tests" },
    ],
    stack: ["React", "TypeScript", "Supabase", "React Three Fiber", "Gemini API"],
    links: [{ label: "Source code", url: "https://github.com/Anchitlahkar/CarbonSense" }],
  },
  {
    slug: "frame2scene",
    name: "Frame2Scene",
    kind: "Video to point cloud",
    year: "2026",
    line: "Turns an ordinary video into a dense 3D point cloud, with its own C++ viewer.",
    summary: "",
    sections: [
      {
        heading: "What it does",
        text: "Point it at a video and it extracts frames, runs COLMAP from feature matching through dense stereo, and opens the fused cloud in a native viewer. It was the starting point for VANTAGE.",
      },
      {
        heading: "The viewer",
        text: "It's written in C++ with Raylib. It draws true points, not triangles, which removes the spikes that noisy clouds usually show, and it lines the model up with the floor automatically.",
      },
    ],
    facts: [
      { value: "8,192", label: "features matched per frame" },
      { value: "2 fps", label: "frame sampling, chosen for parallax" },
    ],
    stack: ["C++", "Raylib", "COLMAP", "CUDA", "Python", "FFmpeg"],
    links: [{ label: "Source code", url: "https://github.com/Anchitlahkar/Frame2Scene" }],
  },
  {
    slug: "forkcast",
    name: "ForkCast",
    kind: "Group restaurant voting",
    year: "2026",
    line: "Friends join a room, swipe on nearby restaurants, and get one answer.",
    summary: "",
    result: "3rd place at Ship in a Day",
    sections: [
      {
        heading: "What it does",
        text: "One person opens a room and shares a six-character code. Everyone swipes through nearby restaurants without seeing each other's votes, and the app settles on a winner.",
      },
      {
        heading: "The hard part",
        text: "Several phones can finish voting at the same moment. The winner is decided inside one Firestore transaction with fixed tie-break rules, so every phone shows the same place.",
      },
    ],
    facts: [
      { value: "24 hours", label: "to build and ship" },
      { value: "3rd", label: "at the Ship in a Day buildathon" },
    ],
    stack: ["Next.js", "TypeScript", "Firestore", "Google Places API"],
    links: [
      { label: "Open the app", url: "https://forkcast-iota.vercel.app" },
      { label: "Source code", url: "https://github.com/Anchitlahkar/ForkCast" },
    ],
  },
  {
    slug: "stadiumpulse",
    name: "StadiumPulse",
    kind: "Crowd safety for World Cup stadiums",
    year: "2026",
    line: "Scores crowd risk with plain, tested arithmetic and lets the AI explain it, never invent it.",
    summary:
      "It tells stadium staff which gate needs attention in the next ten minutes. The risk score is ordinary code with tests around it. Gemini only turns that score into instructions. These sliders use the same formula as the app.",
    result: "Reached 51st of 40,000+ in PromptWars Challenge 4",
    demo: "risk",
    sections: [
      {
        heading: "The problem",
        text: "If a language model decides how dangerous a crowd is, nobody can check its answer. For a safety decision, that rules it out.",
      },
      {
        heading: "How it works",
        text: "Projected occupancy, exit congestion and incident reports go through a fixed, weighted formula. Gemini receives the finished score and writes three actions and who to notify. The model has no way to change the number.",
      },
      {
        heading: "For fans",
        text: "A second assistant gives directions in nine languages. Accessibility needs are part of the request, so wheelchair users only get step-free routes and low-vision users get landmarks, not colours.",
      },
    ],
    facts: [
      { value: "95.27", label: "out of 100 from the competition's grader" },
      { value: "46", label: "tests, run on every push" },
      { value: "9", label: "languages, including right-to-left Arabic" },
    ],
    stack: ["Next.js 15", "TypeScript", "Zod", "Vitest", "Gemini API"],
    links: [{ label: "Source code", url: "https://github.com/Anchitlahkar/StadiumPulse" }],
    note: "Sensor and transport feeds are simulated.",
  },
  {
    slug: "scam-shield",
    name: "Elder Scam-Shield",
    kind: "Scam checker for families",
    year: "2026",
    line: "Checks a suspicious message for an older relative, and always leaves the decision to a person.",
    summary: "",
    sections: [
      {
        heading: "What it does",
        text: "A family member forwards a suspicious message. A chain of agents checks it against earlier ones, rates the risk and explains the reasoning in plain language.",
      },
      {
        heading: "What it can't do",
        text: "It has no code for sending, blocking or reporting anything. Every case ends with a person deciding. It was built for the Agents for Good track of Kaggle's AI Agents capstone with Google.",
      },
    ],
    facts: [
      { value: "5", label: "steps, the last one always human" },
      { value: "0", label: "actions it can take by itself" },
    ],
    stack: ["Python", "Google ADK", "Gemini API"],
    links: [],
  },
];

export const FEATURED = PROJECTS.filter((p) => p.featured);
export const OTHERS = PROJECTS.filter((p) => !p.featured);

export const EXPERIENCE = [
  {
    role: "Incoming research intern, quantum machine learning",
    place: "IIT BHU, Varanasi (remote)",
    period: "From January 2027",
    text: "Joining a group working on quantum machine learning for medical data.",
  },
  {
    role: "Research intern, quantum error correction",
    place: "IIT Guwahati",
    period: "December 2026",
    text: "Worked through stabiliser codes, syndromes and decoding, and presented worked circuits to the research group.",
  },
  {
    role: "Vice President",
    place: "SRM Quantum Computing Club",
    period: "July 2026 to now",
    text: "Help run the club, and built its website, member portal and recruitment system. Now preparing Quantathon 4.0, a two-day quantum hackathon in March 2027.",
  },
  {
    role: "Undergraduate researcher, quantum machine learning",
    place: "SRMIST",
    period: "January 2026 to now",
    text: "Studying how the way you load ordinary data into a quantum circuit changes what the circuit can learn. Details will follow publication.",
  },
];

export const AWARDS = [
  { result: "51st of 40,000+", event: "PromptWars Virtual, Challenge 4", date: "July 2026", slug: "stadiumpulse" },
  { result: "727th of 35,548", event: "PromptWars Virtual, Challenge 3", date: "June 2026", slug: "carbonsense" },
  { result: "3rd place", event: "Ship in a Day buildathon", date: "March 2026", slug: "forkcast" },
  { result: "Top 10 of 300+ teams", event: "Ultron 9.0 hackathon", date: "January 2026", slug: "qsecurex" },
  { result: "High Honor", event: "ICPC Chennai multi-provincial contest", date: "November 2025", slug: null },
];

export const EDUCATION = [
  {
    place: "SRM Institute of Science and Technology, Kattankulathur",
    what: "B.Tech in Computer Science and Engineering",
    period: "2025 to 2029",
    grade: "CGPA 9.8 of 10",
  },
  {
    place: "Maria's Public School, Guwahati",
    what: "Higher secondary",
    period: "2013 to 2025",
    grade: "Class XII 85%, Class X 93%",
  },
];

export const SKILLS = [
  { group: "Languages", items: "Python, TypeScript, JavaScript, C++, Java" },
  { group: "Quantum", items: "Qiskit, PennyLane, stabiliser codes, variational circuits" },
  { group: "Security", items: "ML-KEM, ML-DSA, AES-GCM, liboqs" },
  { group: "Vision and ML", items: "COLMAP, OpenCV, PyTorch, scikit-learn" },
  { group: "Web and data", items: "Next.js, React, FastAPI, PostgreSQL, Prisma, Firestore" },
];

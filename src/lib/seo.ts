import { PERSONAL, PROJECTS, SKILLS } from "./data";

/**
 * Single source of truth for the public site URL.
 * When you buy a custom domain, either set NEXT_PUBLIC_SITE_URL in Vercel
 * or change the fallback string below — everything else updates automatically.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://anchitlahkar.vercel.app";

export const SITE_NAME = "Anchit Lahkar — Portfolio";

export const SITE_DESCRIPTION =
  "Anchit Lahkar is a CS undergraduate at SRMIST and systems researcher working on quantum-inspired optimization, post-quantum cryptography, and computer vision. Explore Quantum Lab, QSecureX, Frame2Scene, ForkCast and more in an interactive 3D portfolio.";

/** Name variants + projects + domains people might search for. */
export const SITE_KEYWORDS: string[] = [
  "Anchit Lahkar",
  "Anchit",
  "Anchitlahkar",
  "Anchit Lahkar portfolio",
  "Anchit Lahkar SRMIST",
  "Anchit Lahkar quantum",
  "Anchit Lahkar developer",
  "SRMIST computer science",
  "SRM Institute of Science and Technology",
  "quantum computing student",
  "quantum-inspired optimization",
  "protein folding QAOA",
  "post-quantum cryptography",
  "ML-KEM Kyber768",
  "lattice-based cryptography",
  "computer vision photogrammetry",
  "ICPC High Honor Chennai",
  "systems researcher India",
  "full-stack developer Chennai",
  // every project title + subtitle
  ...PROJECTS.flatMap((p) => [p.title, `${p.title} ${p.subtitle}`]),
  ...SKILLS.research,
];

/** JSON-LD structured data — helps Google show a rich result for name searches. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.name,
    alternateName: ["Anchit", "Anchitlahkar"],
    url: SITE_URL,
    image: `${SITE_URL}/images/anchit.jpg`,
    email: `mailto:${PERSONAL.email}`,
    jobTitle: "Systems Researcher · CS Undergraduate",
    description: PERSONAL.bio,
    sameAs: [PERSONAL.github, PERSONAL.linkedin],
    affiliation: {
      "@type": "EducationalOrganization",
      name: "SRM Institute of Science and Technology",
      sameAs: "https://www.srmist.edu.in",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Quantum Computing",
      "Quantum-Inspired Optimization",
      "Post-Quantum Cryptography",
      "Computer Vision",
      "Computational Biology",
      "Full-Stack Development",
      ...PROJECTS.map((p) => p.title),
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    author: { "@type": "Person", name: PERSONAL.name },
    inLanguage: "en",
  };
}

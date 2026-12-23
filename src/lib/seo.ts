import { PERSONAL, PROJECTS } from "./data";

/** Set NEXT_PUBLIC_SITE_URL in Vercel when you move to a custom domain. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://anchitlahkar.vercel.app";

export const SITE_DESCRIPTION =
  "Anchit Lahkar works on quantum error correction, post-quantum security and 3D reconstruction. Computer science undergraduate at SRMIST. Try the working demos.";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "The name Anchit Lahkar drawn in the qubits of a surface code, with errors being repaired",
};

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.name,
    url: SITE_URL,
    image: `${SITE_URL}${PERSONAL.photo}`,
    email: `mailto:${PERSONAL.email}`,
    jobTitle: "Computer science undergraduate",
    description: SITE_DESCRIPTION,
    sameAs: [PERSONAL.github, PERSONAL.linkedin],
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "SRM Institute of Science and Technology",
      sameAs: "https://www.srmist.edu.in",
    },
    knowsAbout: [
      "Quantum error correction",
      "Quantum machine learning",
      "Post-quantum cryptography",
      "3D reconstruction",
      ...PROJECTS.map((p) => p.name),
    ],
  };
}

export function projectJsonLd(slug: string) {
  const p = PROJECTS.find((x) => x.slug === slug)!;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.name,
    description: p.line,
    url: `${SITE_URL}/work/${p.slug}`,
    dateCreated: p.year,
    creator: { "@type": "Person", name: PERSONAL.name, url: SITE_URL },
  };
}

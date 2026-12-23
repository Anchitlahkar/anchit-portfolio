import type { Metadata } from "next";
import { Nav, Contact } from "@/components/Chrome";
import { AWARDS, EDUCATION, EXPERIENCE, FEATURED, OTHERS, PERSONAL, SKILLS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Résumé of Anchit Lahkar, computer science undergraduate at SRMIST.",
  alternates: { canonical: "/resume" },
};

/** Also the source of public/resume.pdf. Run `npm run resume` after editing data.ts. */
export default function Resume() {
  return (
    <>
      <Nav />
      <main id="main" className="cv wrap">
        <header>
          <h1>{PERSONAL.name}</h1>
          <p>
            <a href={`mailto:${PERSONAL.email}`}>{PERSONAL.email}</a>, {PERSONAL.phone}
            <br />
            <a href="https://anchitlahkar.vercel.app">anchitlahkar.vercel.app</a>, <a href={PERSONAL.github}>github.com/Anchitlahkar</a>,{" "}
            <a href={PERSONAL.linkedin}>linkedin.com/in/anchit-lahkar</a>
          </p>
          <p className="screen-only">
            <a className="button" href="/resume.pdf" download="Anchit_Lahkar_Resume.pdf">
              Download PDF
            </a>
          </p>
        </header>

        <section>
          <h2>Education</h2>
          {EDUCATION.map((e) => (
            <div key={e.place} className="cv-item">
              <h3>{e.place}</h3>
              <span>{e.period}</span>
              <p>
                {e.what}. {e.grade}.
              </p>
            </div>
          ))}
        </section>

        <section>
          <h2>Experience</h2>
          {EXPERIENCE.map((e) => (
            <div key={e.role} className="cv-item">
              <h3>
                {e.role}, {e.place}
              </h3>
              <span>{e.period}</span>
              <p>{e.text}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Projects</h2>
          {FEATURED.filter((p) => p.slug !== "dreams-creation").map((p) => (
            <div key={p.slug} className="cv-item">
              <h3>
                {p.name}, {p.kind.charAt(0).toLowerCase() + p.kind.slice(1)}
              </h3>
              <span>{p.year}</span>
              <p>
                {p.line} {p.facts.slice(0, 2).map((f) => `${f.value} ${f.label}`).join("; ")}.
                {p.result ? ` ${p.result}.` : ""} <i>{p.stack.join(", ")}.</i>
              </p>
            </div>
          ))}
          <div className="cv-item">
            <h3>Also built</h3>
            <span>2026</span>
            <p>
              {OTHERS
                .map((p) => `${p.name} (${p.kind.charAt(0).toLowerCase() + p.kind.slice(1)})`)
                .join(", ")}
              .
            </p>
          </div>
        </section>

        <section>
          <h2>Competitions</h2>
          <ul>
            {AWARDS.map((a) => (
              <li key={a.event}>
                {a.result}, {a.event}, {a.date}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Skills</h2>
          <ul>
            {SKILLS.map((s) => (
              <li key={s.group}>
                {s.group}: {s.items}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Contact />
    </>
  );
}

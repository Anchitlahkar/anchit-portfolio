import type { Metadata } from "next";
import { Shot } from "@/components/Shot";
import Image from "next/image";
import Link from "next/link";
import { Contact, Nav, ProjectLinks } from "@/components/Chrome";
import { Demo } from "@/components/demos";
import { Field } from "@/components/Field";
import { Lattice } from "@/components/Lattice";
import { AWARDS, EDUCATION, EXPERIENCE, FEATURED, OTHERS, PERSONAL, SKILLS } from "@/lib/data";
import { personJsonLd } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Field alive />
      <Nav home />
      <main id="main">
        <section className="hero">
          <Lattice />
        </section>

        <section className="opening">
          <div className="wrap">
            <h1>
              {PERSONAL.name} {PERSONAL.intro}
            </h1>
            <p>
              <Link href="/resume">Read the résumé</Link> or <a href={`mailto:${PERSONAL.email}`}>send an email</a>.
            </p>
            <details className="explain">
              <summary>What is happening to my name up there?</summary>
              <p>
                It&apos;s a small quantum error-correcting code. Real quantum computers make mistakes all the time, and you
                can&apos;t look at a qubit directly without disturbing it. So the code checks small groups of neighbours instead.
                When a dot is damaged, the checks beside it light up blue.
              </p>
              <p>
                The repair program never sees the pink dots. It only sees the blue checks, and works out what must have gone
                wrong. A straight cut from top to bottom touches every check twice, so none of them light up. The damage is real
                but invisible, and that&apos;s the kind of error this field works hardest to prevent.
              </p>
            </details>
          </div>
        </section>

        <section id="work" className="work">
          {FEATURED.map((p) => (
            <article key={p.slug} className={`band band-${p.slug}`}>
              <div className="feature wrap">
                <div className="feature-text">
                  <h3>
                    <Link href={`/work/${p.slug}`}>{p.name}</Link>
                  </h3>
                  <p className="feature-kind">{p.kind}</p>
                  <p>{p.summary}</p>
                  {p.result && <p className="feature-result">{p.result}</p>}
                  <p>
                    <Link href={`/work/${p.slug}`}>How {p.name} works</Link>
                  </p>
                  <ProjectLinks links={p.links} />
                  {p.shot && <Shot {...p.shot} />}
                </div>
                <Demo id={p.demo!} />
              </div>
            </article>
          ))}

          <div className="more wrap">
            <h2>More projects</h2>
            <ul className="index">
              {OTHERS.map((p) => (
                <li key={p.slug}>
                  <Link href={`/work/${p.slug}`}>
                    <strong>{p.name}</strong>
                    <span>{p.line}</span>
                    <em>{p.result ?? p.kind}</em>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="about wrap">
          <Image src={PERSONAL.photo} alt="Anchit Lahkar" width={1024} height={1024} sizes="(max-width: 800px) 60vw, 360px" />
          <div>
            <h2>About</h2>
            {PERSONAL.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p>{PERSONAL.looking}</p>
            <dl className="pairs">
              {SKILLS.map((s) => (
                <div key={s.group}>
                  <dt>{s.group}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="research" className="record wrap">
          <h2>Research and leadership</h2>
          <ul className="timeline">
            {EXPERIENCE.map((e) => (
              <li key={e.role}>
                <p className="when">{e.period}</p>
                <div>
                  <h3>{e.role}</h3>
                  <p className="where">{e.place}</p>
                  <p>{e.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <h2>Competitions</h2>
          <ul className="timeline">
            {AWARDS.map((a) => (
              <li key={a.event}>
                <p className="when">{a.date}</p>
                <div>
                  <h3>{a.result}</h3>
                  <p className="where">{a.slug ? <Link href={`/work/${a.slug}`}>{a.event}</Link> : a.event}</p>
                </div>
              </li>
            ))}
          </ul>

          <h2>Education</h2>
          <ul className="timeline">
            {EDUCATION.map((e) => (
              <li key={e.place}>
                <p className="when">{e.period}</p>
                <div>
                  <h3>{e.place}</h3>
                  <p className="where">{e.what}</p>
                  <p>{e.grade}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }} />
    </>
  );
}

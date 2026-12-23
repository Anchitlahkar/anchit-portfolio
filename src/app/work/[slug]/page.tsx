import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Contact, Nav, ProjectLinks } from "@/components/Chrome";
import { Field } from "@/components/Field";
import { Shot } from "@/components/Shot";
import { Demo } from "@/components/demos";
import { PROJECTS } from "@/lib/data";
import { OG_IMAGE, projectJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.kind.toLowerCase()}`,
    description: p.line,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: p.name, description: p.line, url: `/work/${slug}`, images: [OG_IMAGE] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <>
      <Field />
      <Nav />
      <main id="main" className={p.featured ? `band band-${p.slug}` : undefined}>
        <div className="case wrap">
          <header className="case-head">
            <h1>{p.name}</h1>
            <p className="case-line">{p.line}</p>
            {p.result && <p className="feature-result">{p.result}</p>}
            <ProjectLinks links={p.links} />
            {p.note && <p className="case-note">{p.note}</p>}
          </header>

          <dl className="facts">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>

          {p.demo && (
            <section aria-label="Demo" className="case-demo">
              <Demo id={p.demo} />
            </section>
          )}

          {p.shot && (
            <div className="case-demo">
              <Shot {...p.shot} />
            </div>
          )}

          <div className="case-body">
            {p.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <section>
              <h2>Built with</h2>
              <p>{p.stack.join(", ")}</p>
            </section>
          </div>

          <p className="case-next">
            Next project: <Link href={`/work/${next.slug}`}>{next.name}</Link>
          </p>
        </div>
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(slug)) }} />
    </>
  );
}

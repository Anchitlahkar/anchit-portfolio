import Link from "next/link";
import { PERSONAL } from "@/lib/data";

export function Nav({ home = false }: { home?: boolean }) {
  return (
    <header className={home ? "nav nav-home" : "nav"}>
      {!home && (
        <Link href="/" className="nav-brand">
          {PERSONAL.name}
        </Link>
      )}
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#research">Research</Link>
        <Link href="/resume">Résumé</Link>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>Write to me</h2>
        <p>{PERSONAL.looking} I also like hearing from anyone working on error correction.</p>
        <a className="contact-mail" href={`mailto:${PERSONAL.email}`}>
          {PERSONAL.email}
        </a>
        <ul className="contact-links">
          <li>
            <a href={PERSONAL.github}>GitHub</a>
          </li>
          <li>
            <a href={PERSONAL.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={`tel:${PERSONAL.phone.replace(/-/g, "")}`}>{PERSONAL.phone}</a>
          </li>
          <li>
            <Link href="/resume">Résumé</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function ProjectLinks({ links }: { links: { label: string; url: string }[] }) {
  if (!links.length) return null;
  return (
    <ul className="links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

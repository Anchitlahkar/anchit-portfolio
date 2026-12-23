import Link from "next/link";
import { Contact, Nav } from "@/components/Chrome";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="case wrap">
        <header className="case-head">
          <h1>No page here</h1>
          <p className="case-line">The address may have changed when the site was rebuilt.</p>
          <p>
            <Link href="/">Go to the home page</Link> or <Link href="/#work">see the projects</Link>.
          </p>
        </header>
      </main>
      <Contact />
    </>
  );
}

import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header shell">
      <Link href="/" className="masthead" aria-label="Almost Lore home">Almost Lore</Link>
      <nav aria-label="Primary" className="primary-nav">
        <Link href="/#stories">The stories</Link>
        <Link href="/history-books">Books</Link>
        <Link href="/about">Our approach</Link>
        <Link href="/dossier">The working file</Link>
        <Link href="/contact">Get in touch</Link>
      </nav>
    </header>
  );
}

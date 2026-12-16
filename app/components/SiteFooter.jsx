import { Logo, wrap } from "./SiteChrome";

const links = ["Features", "Squads", "Security", "FAQ"];

export function SiteFooter() {
  return (
    <footer className="border-t border-line py-8">
      <div className={`${wrap} flex flex-col items-center justify-between gap-4 md:flex-row`}>
        <Logo />
        <nav aria-label="Footer" className="flex gap-5 text-sm text-muted">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-fg">
              {link}
            </a>
          ))}
        </nav>
        <p className="text-sm text-muted">© 2026 Kashy</p>
      </div>
    </footer>
  );
}
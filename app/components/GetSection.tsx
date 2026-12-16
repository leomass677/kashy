import { primary } from "./SiteChrome";

export default function GetSection() {
  return (
    <section id="get" className="border-t border-line px-5 py-20 text-center">
      <h2 className="font-heading text-3xl font-semibold">Bring your money together</h2>
      <p className="mt-3 mb-7 text-muted">
        Your wallet, bank balances and shared bills in one place.
      </p>
      <a href="#top" className={primary}>
        Get Kashy
      </a>
    </section>
  );
}

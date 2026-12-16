import Image from "next/image";
import { CircleHelp, LayoutGrid, ShieldCheck, Users } from "lucide-react";

export { SiteHeader } from "./SiteHeader";
export { SiteFooter } from "./SiteFooter";
export { Heading } from "./Heading";

export const nav = [
  { label: "Features", href: "#features", Icon: LayoutGrid },
  { label: "Squads", href: "#squads", Icon: Users },
  { label: "Security", href: "#security", Icon: ShieldCheck },
  { label: "FAQ", href: "#faq", Icon: CircleHelp },
];
export const primary =
  "inline-block rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition hover:opacity-90";
export const wrap = "mx-auto max-w-6xl px-5 md:px-8";

export function Logo() {
  return (
    <a href="#top" aria-label="Kashy home">
      <Image src="/Kashy-light-logo.svg" alt="Kashy" width={142} height={48} className="h-8 w-auto in-data-[theme=dark]:hidden" />
      <Image src="/Kashy-dark-logo.svg" alt="Kashy" width={142} height={48} className="h-8 w-auto not-in-data-[theme=dark]:hidden" />
    </a>
  );
}
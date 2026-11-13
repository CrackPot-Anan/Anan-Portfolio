import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import resumeUrl from "@/assets/Abrar Anan Raiyan.pdf?url";

const nav = [
  ["/experience", "Experience"],
  ["/education", "Education"],
  ["/leadership", "Leadership"],
  ["/projects", "Projects"],
  ["/products", "Products"],
  ["/credentials", "Credentials"],
  ["/contact", "Contact"],
] as const;

const navItemBase =
  "font-mono text-[10px] uppercase tracking-[0.06em] transition-colors lg:text-[11px] lg:tracking-[0.11em]";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3.5 md:px-5">
        <nav className="hidden items-center gap-2 md:flex lg:gap-6">
          {nav.map(([to, label]) => (
            <Link
              key={to}
              to={to}
              className={`${navItemBase} text-muted-foreground hover:text-foreground`}
              activeProps={{
                className: `${navItemBase} text-signal`,
              }}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-foreground shadow-[0_0_18px_-4px_var(--signal)] transition-transform hover:scale-[1.03] lg:px-3.5 lg:text-[11px]"
          >
            <FileText className="h-3.5 w-3.5" /> Resume
          </a>
        </div>
      </div>
    </header>
  );
}

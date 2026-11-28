import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Link } from "@tanstack/react-router";
import { Check, ChevronDown, FileText, Globe } from "lucide-react";

import resumeUrl from "@/assets/Abrar Anan Raiyan.pdf?url";
import { useI18n } from "@/lib/i18n-context";
import { LANGUAGES } from "@/lib/i18n";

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

export function SiteHeader({
  showLanguageSelector = true,
}: {
  showLanguageSelector?: boolean;
}) {
  const { t, language, setLanguage } = useI18n();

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
              {t(label)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {showLanguageSelector && (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger
                aria-label={t("Select language")}
                className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:border-signal hover:text-signal focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal lg:text-[11px]"
              >
                <Globe className="h-3.5 w-3.5" />
                {language.toUpperCase()}
                <ChevronDown className="h-3 w-3 opacity-60" />
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  className="z-50 min-w-32 rounded-md border border-border bg-background p-1 shadow-[var(--shadow-lift)]"
                >
                  {LANGUAGES.map((option) => (
                    <DropdownMenu.Item
                      key={option.value}
                      onSelect={() => setLanguage(option.value)}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-sm px-2.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground outline-none data-[highlighted]:bg-secondary data-[highlighted]:text-foreground"
                    >
                      {t(option.label)}
                      {language === option.value ? (
                        <Check className="h-3.5 w-3.5 text-signal" />
                      ) : null}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          )}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-signal px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-primary-foreground shadow-[0_0_18px_-4px_var(--signal)] transition-transform hover:scale-[1.03] lg:px-3.5 lg:text-[11px]"
          >
            <FileText className="h-3.5 w-3.5" /> {t("Resume")}
          </a>
        </div>
      </div>
    </header>
  );
}

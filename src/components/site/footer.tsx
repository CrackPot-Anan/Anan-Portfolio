import { Github, Linkedin, Instagram, FileText } from "lucide-react";

import {
  BlueskyIcon,
  SubstackIcon,
  ThreadsIcon,
  XIcon,
} from "@/components/site/brand-icons";
import resumeUrl from "@/assets/Abrar Anan Raiyan.pdf?url";
import { useT } from "@/lib/i18n-context";

export function SiteFooter() {
  const t = useT();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="label-mono">
          © {new Date().getFullYear()} Abrar Anan Raiyan
        </p>
        <div className="flex gap-5">
          <a
            href="https://github.com/CrackPot-Anan"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/abrar-anan-raiyan/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://www.instagram.com/_anan.raiyan_13/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://x.com/abraranan4"
            target="_blank"
            rel="noreferrer"
            aria-label="X (Twitter)"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <XIcon className="h-4 w-4" />
          </a>
          <a
            href="https://substack.com/@abrarananraiyan"
            target="_blank"
            rel="noreferrer"
            aria-label="Substack"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <SubstackIcon className="h-4 w-4" />
          </a>
          <a
            href="https://bsky.app/profile/abraranan18.bsky.social"
            target="_blank"
            rel="noreferrer"
            aria-label="Bluesky"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <BlueskyIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.threads.com/@anans_daily_2000"
            target="_blank"
            rel="noreferrer"
            aria-label="Threads"
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <ThreadsIcon className="h-4 w-4" />
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={t("Resume")}
            className="text-muted-foreground transition-colors hover:text-signal"
          >
            <FileText className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

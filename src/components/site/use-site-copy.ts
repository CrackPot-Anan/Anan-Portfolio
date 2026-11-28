import { useCallback, useMemo } from "react";

import {
  education,
  hobbies,
  leadership,
  products,
  projects,
  skills,
  stats,
  stories,
  timeline,
} from "@/components/site/data";
import { formatPostDate } from "@/lib/blog";
import { interpolate } from "@/lib/i18n";
import { useI18n } from "@/lib/i18n-context";

export function useSiteCopy() {
  const { t, language } = useI18n();

  const formatDate = useCallback(
    (date: string) =>
      formatPostDate(
        date,
        language === "de"
          ? "de-DE"
          : language === "zh"
            ? "zh-CN"
            : language === "fr"
              ? "fr-FR"
              : "en-US",
      ),
    [language],
  );

  const readTime = useCallback(
    (value: string) => {
      const match = /^(\d+)\s*min read$/i.exec(value);
      if (!match) return t(value);
      return interpolate(t("{count} min read"), { count: match[1] ?? "1" });
    },
    [t],
  );

  const category = useCallback((value: string) => t(value), [t]);

  const copy = useMemo(
    () => ({
      skills: skills.map((group) => ({
        ...group,
        group: t(group.group),
        items: group.items.map((item) => t(item)),
      })),
      timeline: timeline.map((item) => ({
        ...item,
        period: t(item.period),
        role: t(item.role),
        detail: t(item.detail),
        tags: item.tags.map((tag) => t(tag)),
      })),
      education: education.map((item) => ({
        ...item,
        period: t(item.period),
        degree: t(item.degree),
        majorLabel: t(item.majorLabel),
        major: t(item.major),
        cgpa: t(item.cgpa),
        location: t(item.location),
      })),
      leadership: leadership.map((item) => ({
        ...item,
        period: t(item.period),
        role: t(item.role),
        detail: t(item.detail),
        tags: item.tags.map((tag) => t(tag)),
      })),
      projects: projects.map((item) => ({
        ...item,
        kind: t(item.kind),
        detail: t(item.detail),
        tags: item.tags.map((tag) => t(tag)),
      })),
      products: products.map((item) => ({
        ...item,
        status: t(item.status),
        detail: t(item.detail),
      })),
      stats: stats.map((item) => ({ ...item, label: t(item.label) })),
      hobbies: hobbies.map((item) => ({
        ...item,
        name: t(item.name),
        detail: t(item.detail),
        body: item.body ? t(item.body) : undefined,
      })),
      stories: stories.map((item) => ({
        ...item,
        title: t(item.title),
        excerpt: t(item.excerpt),
        body: item.body ? t(item.body) : undefined,
      })),
    }),
    [t],
  );

  return { t, language, formatDate, readTime, category, ...copy };
}

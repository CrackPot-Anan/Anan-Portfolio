import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { useSiteCopy } from "@/components/site/use-site-copy";
import type { Hobby } from "@/lib/content";
import { formatMessage } from "@/lib/i18n";
import { getHobbyFn } from "@/lib/content-api";
import {
  AUTHOR,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  breadcrumbSchema,
  metaDescription,
  seoHead,
  webPageSchema,
} from "@/lib/seo";

export const Route = createFileRoute("/hobbies/$id")({
  loader: async ({ params }) => {
    const hobby = await getHobbyFn({ data: { id: params.id } });
    if (!hobby) throw notFound();
    return hobby;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const url = absoluteUrl(`/hobbies/${loaderData.id}`);
    const title = `${loaderData.name} — ${AUTHOR.name}`;
    const description = metaDescription(loaderData.detail);

    return seoHead({
      title,
      description,
      url,
      image: DEFAULT_OG_IMAGE,
      imageAlt: `${loaderData.name} — ${AUTHOR.name}`,
      keywords: [loaderData.name, "hobbies", AUTHOR.name],
      jsonLd: {
        ...webPageSchema({ url, name: title, description }),
        breadcrumb: breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
          { name: loaderData.name, path: `/hobbies/${loaderData.id}` },
        ]),
      },
    });
  },
  notFoundComponent: HobbyNotFound,
  component: HobbyDetail,
});

type Movie = { title: string; date?: string };

function normalizeMovies(movies: Hobby["movies"]): Movie[] {
  return (movies ?? []).map((movie) =>
    typeof movie === "string" ? { title: movie } : movie,
  );
}

function HobbyDetail() {
  const { t, hobbies } = useSiteCopy();
  const loaded = Route.useLoaderData();
  const hobby = hobbies.find((entry) => entry.id === loaded.id) ?? loaded;
  const movies = normalizeMovies(hobby.movies);

  if (movies.length > 0) {
    return <MovieList movies={movies} />;
  }

  const paragraphs = (hobby.body || hobby.detail)
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="top">
        <article>
          <header className="border-b border-border">
            <div className="mx-auto w-full max-w-3xl px-6 py-16 md:py-24">
              <Link
                to="/blogs"
                className="label-mono inline-flex items-center gap-2 transition-colors hover:text-signal"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> {t("Back to blogs")}
              </Link>
              <p className="mt-9 font-mono text-xs uppercase tracking-[0.18em] text-signal">
                {t("Hobby")}
              </p>
              <h1 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                {hobby.name}
              </h1>
            </div>
          </header>

          <div className="mx-auto w-full max-w-3xl px-6 py-14 md:py-20">
            <p className="border-l-2 border-signal pl-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {hobby.detail}
            </p>

            {paragraphs.length > 1 && (
              <div className="mt-10 space-y-6 text-base leading-8 md:text-lg">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            )}

            <div className="mt-14 border-t border-border pt-8">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-signal hover:text-signal"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> {t("Back to blogs")}
              </Link>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}

function MovieList({ movies }: { movies: Movie[] }) {
  const { t, language, formatDate } = useSiteCopy();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="border-b border-border">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link
            to="/blogs"
            className="label-mono inline-flex items-center gap-2 transition-colors hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {t("Back to blogs")}
          </Link>
          <h1 className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
            {t("Watching Movies")}
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {formatMessage("{count} titles", language, {
              count: movies.length,
            })}
          </p>
        </div>
      </div>

      <main id="top" className="mx-auto w-full max-w-7xl px-6 py-8 md:py-10">
        <ol className="grid list-none gap-x-10 sm:grid-cols-2 xl:grid-cols-3">
          {movies.map((movie, index) => (
            <li
              key={`${movie.title}-${index}`}
              className="flex items-baseline gap-3 border-b border-border/60 py-3"
            >
              <span className="w-8 shrink-0 font-mono text-[11px] leading-6 text-signal">
                {String(index + 1).padStart(3, "0")}
              </span>
              <span className="min-w-0 flex-1 text-sm leading-6 text-foreground md:text-[15px]">
                {movie.title}
              </span>
              {movie.date && (
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
                  {formatDate(movie.date)}
                </span>
              )}
            </li>
          ))}
        </ol>

        <div className="mt-12 border-t border-border pt-8">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-signal hover:text-signal"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {t("Back to blogs")}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function HobbyNotFound() {
  const { t } = useSiteCopy();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="top">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-6 py-24 md:py-32">
          <p className="label-mono mb-5">
            <span className="text-signal">$</span> cat: no such hobby
          </p>
          <h1 className="text-4xl leading-tight md:text-5xl">
            {t("This hobby does not exist.")}
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            {t(
              "It may have been renamed or removed. The rest of the hobbies are still here.",
            )}
          </p>
          <Link
            to="/blogs"
            className="mt-8 inline-flex items-center gap-2 rounded-sm border border-signal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-signal transition-colors hover:bg-signal hover:text-primary-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {t("Back to blogs")}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { useSiteCopy } from "@/components/site/use-site-copy";
import { getStoryFn } from "@/lib/content-api";
import {
  AUTHOR,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  breadcrumbSchema,
  metaDescription,
  seoHead,
  webPageSchema,
} from "@/lib/seo";

export const Route = createFileRoute("/stories/$id")({
  loader: async ({ params }) => {
    const story = await getStoryFn({ data: { id: params.id } });
    if (!story) throw notFound();
    return story;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    const url = absoluteUrl(`/stories/${loaderData.id}`);
    const title = `${loaderData.title} — ${AUTHOR.name}`;
    const description = metaDescription(loaderData.excerpt);

    return seoHead({
      title,
      description,
      url,
      image: DEFAULT_OG_IMAGE,
      imageAlt: `${loaderData.title} — ${AUTHOR.name}`,
      keywords: [loaderData.title, "story", AUTHOR.name],
      jsonLd: {
        ...webPageSchema({ url, name: title, description }),
        breadcrumb: breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: loaderData.title, path: `/stories/${loaderData.id}` },
        ]),
      },
    });
  },
  notFoundComponent: StoryNotFound,
  component: StoryDetail,
});

function StoryDetail() {
  const { t, stories } = useSiteCopy();
  const loaded = Route.useLoaderData();
  const story = stories.find((entry) => entry.id === loaded.id) ?? loaded;
  const paragraphs = (story.body || story.excerpt)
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
                {t("Story")}
              </p>
              <h1 className="mt-4 text-4xl leading-[1.05] md:text-6xl">
                {story.title}
              </h1>
            </div>
          </header>

          <div className="mx-auto w-full max-w-3xl px-6 py-14 md:py-20">
            <p className="border-l-2 border-signal pl-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              {story.excerpt}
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

function StoryNotFound() {
  const { t } = useSiteCopy();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main id="top">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-6 py-24 md:py-32">
          <p className="label-mono mb-5">
            <span className="text-signal">$</span> cat: no such story
          </p>
          <h1 className="text-4xl leading-tight md:text-5xl">
            {t("This story does not exist.")}
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            {t(
              "It may have been renamed or removed. The rest of the stories are still here.",
            )}
          </p>
          <Link
            to="/blogs"
            className="mt-8 inline-flex items-center gap-2 rounded-sm border border-signal px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-signal transition-colors hover:bg-signal hover:text-primary-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to blogs
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

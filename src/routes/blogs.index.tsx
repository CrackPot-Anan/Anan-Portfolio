import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, Mail } from "lucide-react";

import { BlogListSkeleton } from "@/components/site/blog-skeleton";
import { Tag } from "@/components/site/sections";
import { CATEGORIES, type Category, type PostSummary } from "@/lib/blog";
import { useSiteCopy } from "@/components/site/use-site-copy";
import { formatMessage } from "@/lib/i18n";
import { getPublicPostSummariesFn } from "@/lib/blog-api";
import { getHobbiesFn, getStoriesFn } from "@/lib/content-api";
import {
  AUTHOR,
  DEFAULT_OG_IMAGE,
  SITE_URL,
  absoluteUrl,
  metaDescription,
  seoHead,
} from "@/lib/seo";

const TITLE = `Blog — ${AUTHOR.name}`;
const DESCRIPTION = metaDescription(
  `Notes on shipping software without chaos by ${AUTHOR.name} — agile delivery, product ownership, and AI-driven workflows.`,
);

export const Route = createFileRoute("/blogs/")({
  head: ({ loaderData }) => {
    const url = absoluteUrl("/blogs");
    const posts = loaderData?.posts ?? [];

    return seoHead({
      title: TITLE,
      description: DESCRIPTION,
      url,
      image: DEFAULT_OG_IMAGE,
      keywords: [
        "agile delivery",
        "product ownership",
        "project management",
        "AI workflows",
        "blog",
      ],
      jsonLd: blogSchema(posts),
    });
  },
  loader: async () => {
    const [posts, hobbies, stories] = await Promise.all([
      getPublicPostSummariesFn(),
      getHobbiesFn(),
      getStoriesFn(),
    ]);
    return { posts, hobbies, stories };
  },
  pendingComponent: BlogListPending,
  pendingMs: 120,
  pendingMinMs: 320,
  component: Blogs,
});

function blogSchema(posts: PostSummary[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blogs#blog`,
    url: absoluteUrl("/blogs"),
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en",
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    mainEntityOfPage: absoluteUrl("/blogs"),
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${absoluteUrl(`/blogs/${post.slug}`)}#blogposting`,
      url: absoluteUrl(`/blogs/${post.slug}`),
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      articleSection: post.category,
      ...(post.image
        ? {
            image: post.image.startsWith("http")
              ? post.image
              : absoluteUrl(post.image),
          }
        : {}),
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/blogs#blog` },
    })),
  };
}

type Filter = "All" | Category;

function BlogListPending() {
  const { t } = useSiteCopy();

  return (
    <main id="top">
      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-0">
            <div className="lg:border-r lg:border-border lg:pr-10">
              <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="label-mono mb-3">{t("Blogs")}</p>
                  <h1 className="text-4xl leading-none md:text-5xl">
                    {t("Latest writing")}
                  </h1>
                </div>
              </div>
              <BlogListSkeleton />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Blogs() {
  const { t, language, formatDate, readTime, category, hobbies, stories } =
    useSiteCopy();
  const { posts } = Route.useLoaderData();
  const [active, setActive] = useState<Filter>("All");

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const post of posts) {
      map.set(post.category, (map.get(post.category) ?? 0) + 1);
    }
    return map;
  }, [posts]);

  const visible =
    active === "All" ? posts : posts.filter((post) => post.category === active);

  const filters: Filter[] = [
    "All",
    ...CATEGORIES.filter((category) => counts.has(category)),
  ];

  return (
    <main id="top">
      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:gap-0">
            <div className="lg:border-r lg:border-border lg:pr-10">
              <div className="mb-8 flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="label-mono mb-3">{t("Blogs")}</p>
                  <h1 className="text-4xl leading-none md:text-5xl">
                    {t("Latest writing")}
                  </h1>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {formatMessage(
                      "Notes on shipping software without chaos by {author} — agile delivery, product ownership, and AI-driven workflows.",
                      language,
                      { author: AUTHOR.name },
                    )}
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 sm:items-end">
                  <p className="label-mono">
                    {formatMessage("{count} posts", language, {
                      count: posts.length,
                    })}
                  </p>
                </div>
              </div>

              {posts.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-2">
                  {filters.map((filter) => {
                    const isActive = active === filter;
                    const count =
                      filter === "All"
                        ? posts.length
                        : (counts.get(filter) ?? 0);
                    return (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setActive(filter)}
                        className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                          isActive
                            ? "border-signal bg-signal/10 text-signal"
                            : "border-border text-muted-foreground hover:border-signal hover:text-signal"
                        }`}
                      >
                        {t(filter)}
                        <span className="ml-2 opacity-60">{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {posts.length === 0 ? (
                <div className="border border-border bg-surface px-6 py-14 text-center">
                  <h2 className="mb-3 text-xl font-semibold md:text-2xl">
                    {t("No posts yet")}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {t("New writing will show up here.")}
                  </p>
                </div>
              ) : visible.length === 0 ? (
                <p className="border border-border bg-surface px-6 py-10 text-center font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  {t("No posts in this category yet.")}
                </p>
              ) : (
                <div className="space-y-px bg-border">
                  {visible.map((post, index) => (
                    <article
                      key={post.slug}
                      className="grid gap-4 bg-background p-6 transition-colors hover:bg-surface md:grid-cols-[160px_1fr] md:p-7"
                    >
                      <div className="label-mono space-y-2 md:pt-1">
                        {post.image && (
                          <img
                            src={post.image}
                            alt={post.alt ?? ""}
                            width={160}
                            height={90}
                            loading={index === 0 ? "eager" : "lazy"}
                            decoding="async"
                            fetchPriority={index === 0 ? "high" : "auto"}
                            className="mb-3 aspect-video w-full rounded-xl border border-border bg-surface object-cover"
                          />
                        )}
                        <p>{formatDate(post.date)}</p>
                        <p className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-signal" />
                          {readTime(post.readTime)}
                        </p>
                      </div>
                      <div>
                        <p className="label-mono mb-2 text-signal">
                          {category(post.category)}
                        </p>
                        <h2 className="text-xl md:text-2xl">
                          <Link
                            to="/blogs/$slug"
                            params={{ slug: post.slug }}
                            className="transition-colors hover:text-signal"
                          >
                            {post.title}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {post.excerpt}
                        </p>
                        {post.tags.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {post.tags.map((tag) => (
                              <Tag key={tag}>{tag}</Tag>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-8 self-start lg:sticky lg:top-24 lg:pl-10">
              <div className="border border-border bg-surface p-6 md:p-7">
                <h2 className="text-2xl md:text-3xl">{t("Hobbies")}</h2>
                <ul className="mt-6 space-y-5">
                  {hobbies.map((hobby) => (
                    <li
                      key={hobby.id}
                      className="border-t border-border pt-5 first:border-t-0 first:pt-0"
                    >
                      <Link
                        to="/hobbies/$id"
                        params={{ id: hobby.id }}
                        className="group block"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="text-base transition-colors group-hover:text-signal">
                            {hobby.name}
                          </p>
                          {hobby.movies && hobby.movies.length > 0 && (
                            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-signal">
                              {formatMessage("{count} titles", language, {
                                count: hobby.movies.length,
                              })}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {hobby.detail}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border bg-surface p-6 md:p-7">
                <h2 className="text-2xl md:text-3xl">{t("Stories")}</h2>
                <ul className="mt-6 space-y-5">
                  {stories.map((story) => (
                    <li
                      key={story.id}
                      className="border-t border-border pt-5 first:border-t-0 first:pt-0"
                    >
                      <Link
                        to="/stories/$id"
                        params={{ id: story.id }}
                        className="group block"
                      >
                        <p className="text-base transition-colors group-hover:text-signal">
                          {story.title}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {story.excerpt}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl leading-none md:text-5xl">
              {t("Got a topic request?")}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {t(
                "Working through a delivery problem, an AI feature that needs scoping, or a process that stopped scaling? Tell me about it — it might become the next post.",
              )}
            </p>
          </div>
          <a
            href="mailto:abraranan18@gmail.com"
            className="inline-flex shrink-0 items-center gap-3 rounded-sm bg-signal px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" /> abraranan18@gmail.com
          </a>
        </div>
      </section>
    </main>
  );
}

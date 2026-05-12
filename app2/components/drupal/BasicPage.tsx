import type { DrupalNode } from "next-drupal";
import { fetchArticles } from "@/services/query";
import { ArticleTeaser } from "./ArticleTeaser";
import { cn } from "@/lib/utils";
import { ContactPage } from "@/integration/forms/Contact/ContactForm";

interface BasicPageProps {
  node: DrupalNode;
}

export async function BasicPage({ node, ...props }: BasicPageProps) {
  const articles = await fetchArticles();

  if(node.path.alias === "/contact") {
      return <ContactPage id={node.id} />

  }
  return (
    <article
      {...props}
      className={cn(
        "relative overflow-hidden px-4 py-10 md:py-16"
      )}
    >
      {/* BACKGROUND ACCENTS */}
      <div className="pointer-events-none absolute top-0 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="container relative mx-auto max-w-5xl">
        
        {/* PAGE TITLE */}
        {node.field_show_title && (
          <h1 className="mb-6 text-4xl font-bold sm:text-5xl md:text-6xl">
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              {node.title}
            </span>
          </h1>
        )}

        {/* SECTION HEADING */}
        <h2 className="mb-10 text-2xl font-semibold text-indigo-600 dark:text-gray-300">
          Latest Articles
        </h2>

        {/* CONTENT */}
        {node.path.alias === "/blog" && articles?.length ? (
          <div className="space-y-6 rounded-2xl border border-white/20 bg-white/70 p-4 shadow-lg backdrop-blur-md dark:bg-white/5">
            {articles.map((article) => (
              <div key={article.id} className="space-y-6">
                <ArticleTeaser node={article} />

                {/* soft divider instead of harsh hr */}
                <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-white/20 bg-white/70 p-6 text-center shadow backdrop-blur-md dark:bg-white/5">
            <p className="text-gray-600 dark:text-gray-300">
              No articles found
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
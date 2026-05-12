import Image from "next/image";
import { Link } from "@/components/navigation/Link";
import { absoluteUrl, formatDate } from "@/lib/utils";
import type { DrupalNode } from "next-drupal";
import { cn } from "@/lib/utils";

export interface ArticleTeaserProps {
  node: DrupalNode;
}

export function ArticleTeaser({ node, ...props }: ArticleTeaserProps) {
  return (
    <article
      {...props}
      className={cn(
        "group rounded-2xl border border-white/20 bg-white/70 p-5 shadow-md backdrop-blur-md transition",
        "hover:shadow-xl dark:bg-white/5"
      )}
    >
      {/* IMAGE */}
      {node.field_image && (
        <figure className="mb-5 overflow-hidden rounded-xl">
          <Image
            src={absoluteUrl(
              node.field_image.field_media_image.uri.url
            )}
            width={768}
            height={480}
            alt={
              node.field_image.field_media_image.resourceIdObjMeta.alt
            }
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </figure>
      )}

      {/* TITLE */}
      <Link
        href={node.path.alias}
        className="no-underline"
      >
        <h2 className="mb-3 text-2xl font-semibold transition">
          <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent group-hover:opacity-80">
            {node.title}
          </span>
        </h2>
      </Link>

      {/* META */}
      <div className="mb-4 text-sm text-gray-600 dark:text-gray-300">
        {node.uid?.display_name && (
          <span>
            By{" "}
            <span className="font-medium text-gray-800 dark:text-gray-200">
              {node.uid.display_name}
            </span>
          </span>
        )}
        <span className="mx-2">•</span>
        <span>{formatDate(node.created)}</span>
      </div>

      {/* CTA */}
      <Link
        href={node.path.alias}
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-white/20",
          "bg-white/60 px-5 py-2 text-sm font-medium backdrop-blur-md transition",
          "hover:bg-white/80 dark:bg-white/10 dark:hover:bg-white/20"
        )}
      >
        Read article
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition group-hover:translate-x-1"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </article>
  );
}
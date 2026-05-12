import Image from "next/image"
import { absoluteUrl, formatDate } from "@/lib/utils"
import type { DrupalNode } from "next-drupal"
import { cn } from "@/lib/utils"

interface ArticleProps {
  node: DrupalNode
  className?: string
}

export function Article({ node, className, ...props }: ArticleProps) {
  return (
    <article
      className={cn(
        "relative overflow-hidden px-4 py-10 md:py-16",
        className
      )}
      {...props}
    >
      {/* background accents */}
      <div className="pointer-events-none absolute top-0 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative mx-auto max-w-4xl">
        {/* TITLE */}
        <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            {node.title}
          </span>
        </h1>

        {/* META */}
        <div className="mb-6 text-sm text-gray-600 dark:text-gray-300">
          {node.uid?.display_name && (
            <span>
              Posted by{" "}
              <span className="font-semibold">
                {node.uid.display_name}
              </span>
            </span>
          )}
          <span> • {formatDate(node.created)}</span>
        </div>

        {/* IMAGE */}
        {node.field_image && (
          <figure className="mb-8 overflow-hidden rounded-2xl border border-white/20 bg-white/70 shadow-lg backdrop-blur-md dark:bg-white/5">
            <Image
              src={absoluteUrl(
                node.field_image.field_media_image.uri.url
              )}
              width={900}
              height={500}
              alt={
                node.field_image.field_media_image.resourceIdObjMeta.alt ||
                ""
              }
              className="h-auto w-full object-cover"
              priority
            />
            {node.field_image.field_media_image.resourceIdObjMeta.title && (
              <figcaption className="px-4 py-3 text-center text-sm text-gray-600 dark:text-gray-300">
                {
                  node.field_image.field_media_image.resourceIdObjMeta
                    .title
                }
              </figcaption>
            )}
          </figure>
        )}

        {/* CONTENT */}
        {node.body?.processed && (
          <div
            dangerouslySetInnerHTML={{ __html: node.body.processed }}
            className={cn(
              "prose prose-lg max-w-none",
              "prose-headings:font-semibold",
              "prose-a:text-indigo-600 hover:prose-a:text-cyan-500",
              "prose-img:rounded-xl",
              "dark:prose-invert",
              "mt-6 leading-relaxed"
            )}
          />
        )}
      </div>
    </article>
  )
}
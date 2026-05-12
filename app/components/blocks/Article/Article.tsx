import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import {
  Avatar,
  type AvatarProps,
  Badge,
  type ImageProps,
  RichText,
} from "@/components/primitives";
import { cn } from "@/lib/utils";

const articleVariants = cva("w-full mb-12 md:mb-16", {
  variants: {},
  defaultVariants: {},
});

type AuthorProps = {
  avatar: AvatarProps;
  name: string;
};

export interface ArticleProps
  extends ComponentPropsWithoutRef<"article">,
    VariantProps<typeof articleVariants> {
  title: string;
  summary?: string;
  content: string;
  image: ImageProps;
  tags?: string[];
  publishDate: number;
  author: AuthorProps;
}

const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp * 1000); // Convert seconds to milliseconds
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  };
  return date.toLocaleDateString("en-US", options);
};

export const Article = ({
  className,
  title,
  summary,
  content,
  image,
  tags,
  publishDate,
  author,
  ...props
}: ArticleProps) => {
  return (
    <article
  className={cn(
    "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900",
    articleVariants(),
    className
  )}
  {...props}
>
  {/* background accents */}
  <div className="pointer-events-none absolute top-0 left-10 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

  {/* HERO IMAGE */}
  <div className="relative mx-auto mb-16 h-[420px] w-full max-w-6xl overflow-hidden rounded-3xl shadow-xl">
    <img
      {...image}
      alt={image.alt}
      className="h-full w-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
  </div>

  {/* CONTENT */}
  <div className="relative mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
    
    {/* TITLE */}
    <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
      <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
        {title}
      </span>
    </h1>

    {/* META */}
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <Avatar
          src={author?.avatar.src}
          name={author?.name}
          className="ring-2 ring-indigo-500/30"
        />
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {author?.name}
          </p>
          <p className="text-xs text-gray-500">
            {formatDate(publishDate)}
          </p>
        </div>
      </div>

      {tags && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>

    {/* SUMMARY */}
    {summary && (
      <div className="mb-10 rounded-2xl border border-white/20 bg-white/70 p-5 italic text-gray-700 shadow-sm backdrop-blur-md dark:bg-white/5 dark:text-gray-300">
        {summary}
      </div>
    )}

    {/* CONTENT BODY */}
    <div className="rounded-2xl border border-white/20 bg-white/80 p-6 shadow-sm backdrop-blur-md dark:bg-white/5">
      <div className="prose max-w-none dark:prose-invert">
        <RichText content={content} />
      </div>
    </div>
  </div>
</article>
  );
};

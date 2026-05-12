import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { Avatar, type AvatarProps } from "@/components/primitives";
import { cn } from "@/lib/utils";
import { MediaProps } from "../resolver/helpers";

const testimonialVariants = cva(
  "w-full max-w-3xl mx-auto text-center px-4 py-8 md:py-12 lg:py-16",
  {
    variants: {},
    defaultVariants: {},
  },
);

type AuthorProps = {
  avatar: MediaProps;
  name: string;
  position: string;
  company: string;
};

export interface TestimonialProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof testimonialVariants> {
  quote: string;
  author: AuthorProps;
}

export const Testimonial = ({
  className,
  quote,
  author,
  ...props
}: TestimonialProps) => {
  return (
    <div
  className={cn(
    "relative overflow-hidden",
    testimonialVariants(),
    className
  )}
  {...props}
>
  {/* background accents */}
  <div className="pointer-events-none absolute top-0 left-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

  <div className="container relative mx-auto py-16">
    <div className="mx-auto max-w-3xl rounded-3xl border border-white/20 bg-white/70 p-8 text-center shadow-xl backdrop-blur-md dark:bg-white/5">
      
      {/* quote icon */}
      <div className="mb-6 text-5xl text-indigo-500/40">“</div>

      {/* quote */}
      <blockquote className="mb-8 text-2xl font-semibold leading-relaxed text-gray-800 sm:text-3xl dark:text-gray-100">
        {quote}
      </blockquote>

      {/* author */}
      <div className="flex flex-col items-center gap-3">
        <Avatar
          src={author.avatar.src}
          name={author.avatar.alt}
          className="h-14 w-14 ring-2 ring-indigo-500/30"
        />

        <div className="text-center">
          <p className="font-semibold text-gray-900 dark:text-gray-100">
            {author.name}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {author.position}, {author.company}
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
  );
};

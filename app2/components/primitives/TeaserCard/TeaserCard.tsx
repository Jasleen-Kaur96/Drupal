import { cva, type VariantProps } from "class-variance-authority";
import { ChevronRight } from "lucide-react";
import type { ComponentPropsWithoutRef } from "react";
import {
  Badge,
  Button,
  type ButtonProps,
  Image,
  type ImageProps,
} from "@/components/primitives";
import { cn } from "@/lib/utils";
import { PathProps } from "@/integration/resolvers/ParagraphCardGroupResolver";

const teaserCardVariants = cva(
  "w-full overflow-hidden rounded-lg shadow-md flex flex-col",
  {
    variants: {},
    defaultVariants: {},
  },
);

export interface TeaserCardProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof teaserCardVariants> {
  image?: ImageProps;
  tags?: string[];
  heading: string;
  summary: string;
  details: ButtonProps;
  path?: PathProps;
  type: string;
}

export const TeaserCard = ({
  className,
  image,
  tags,
  heading,
  summary,
  details,
  ...props
}: TeaserCardProps) => {
  return (
   <div
  className={cn(
    "group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl",
    "border border-white/20 bg-white/70 backdrop-blur-md",
    "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
    "dark:bg-white/5",
    teaserCardVariants(),
    className
  )}
  {...props}
>
  {/* IMAGE */}
  <div className="relative overflow-hidden">
    <Image
      {...image}
      alt={image?.alt}
      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />

    {/* gradient overlay */}
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-60" />

    {/* tags on image */}
    {tags && tags.length > 0 && (
      <div className="absolute top-3 left-3 flex gap-2">
        {tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-gray-800 backdrop-blur"
          >
            {tag}
          </span>
        ))}
      </div>
    )}
  </div>

  {/* CONTENT */}
  <div className="flex grow flex-col space-y-3 p-5">
    <h3 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-gray-100">
      {heading}
    </h3>

    <p className="grow text-sm text-gray-600 dark:text-gray-300">
      {summary}
    </p>

    {/* CTA */}
    {details && (
      <div className="pt-2">
        <Button
          variant="link"
          className="group/btn flex items-center p-0 font-semibold text-indigo-600"
          internal
          {...details}
        >
          <ChevronRight className="ml-1 size-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </div>
    )}
  </div>
</div>
  );
};

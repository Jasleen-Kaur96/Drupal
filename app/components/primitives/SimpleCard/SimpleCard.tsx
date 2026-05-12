"use client"
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { Image, type ImageProps } from "@/components/primitives";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { PathProps } from "@/integration/resolvers/ParagraphCardGroupResolver";

const simpleCardVariants = cva("grid gap-4 text-center", {
  variants: {},
  defaultVariants: {},
});

export interface SimpleCardProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof simpleCardVariants> {
  image: ImageProps;
  heading: string;
  description: string;
  path?: PathProps;
  type: string;
}

export const SimpleCard = ({
  className,
  image,
  heading,
  path,
  description,
  ...props
}: SimpleCardProps) => {
  const router = useRouter();

  const navigateToDetailPage = () => {
    if (path) {
      router.push(path.path);
    }
  };

  return (
    <div
  className={cn(
    "group relative cursor-pointer overflow-hidden rounded-2xl",
    "border border-white/20 bg-white/70 p-6 shadow-md backdrop-blur-md",
    "transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
    "dark:bg-white/5",
    simpleCardVariants(),
    className
  )}
  {...props}
  onClick={navigateToDetailPage}
  role="button"
  tabIndex={0}
  onKeyDown={(e) => {
    if (e.key === "Enter" || e.key === " ") {
      navigateToDetailPage();
    }
  }}
>
  {/* subtle hover gradient */}
  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-br from-indigo-500/10 to-cyan-400/10" />

  {/* IMAGE */}
  <div className="mb-4 flex justify-center">
    <div className="rounded-xl bg-white/60 p-3 shadow-sm dark:bg-white/10">
      <Image
        {...image}
        alt={image?.alt}
        className={cn(
          "h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-110 rounded-md"
        )}
      />
    </div>
  </div>

  {/* CONTENT */}
  <h3 className="mb-2 text-xl font-semibold text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-gray-100">
    {heading}
  </h3>

  <p className="text-sm text-gray-600 dark:text-gray-300">
    {description}
  </p>
</div>
  );
};

import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import {
  Image,
  type ImageProps,
  Link,
  type LinkProps,
} from "@/components/primitives";
import { cn } from "@/lib/utils";

const logoGroupVariants = cva("w-full py-8 md:py-12 text-center", {
  variants: {},
  defaultVariants: {},
});

type LogoProps = {
  image: ImageProps;
  link?: LinkProps;
};

export interface LogoGroupProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof logoGroupVariants> {
  heading: string;
  logos: LogoProps[];
}


export const LogoGroup = ({
  className,
  heading,
  logos,
  ...props
}: LogoGroupProps) => {
  return (
    <div
  className={cn(
    "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900",
    logoGroupVariants(),
    className
  )}
  {...props}
>
  {/* subtle background accents */}
  <div className="pointer-events-none absolute top-0 left-1/4 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

  <div className="container relative mx-auto py-12 text-center">
    <h2 className="mb-8 text-3xl font-bold sm:text-4xl md:text-5xl">
      <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
        {heading}
      </span>
    </h2>

    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-14">
      {logos.map(({ link, image }) => {
        return(
        <Link
        key={link?.id}
        href={link?.href || "#"}
          {...link}
          className="group relative transition-transform duration-300 hover:scale-105"
        >
          {/* soft card wrapper */}
          <div className="rounded-2xl border border-white/20 bg-white/60 p-4 shadow-sm backdrop-blur-md dark:bg-white/5">
            <Image
              {...image}
              className={cn(
                "h-8 w-auto object-contain opacity-70 grayscale transition-all duration-300",
                "group-hover:opacity-100 group-hover:grayscale-0",
                image.className
              )}
            />
          </div>
        </Link>
)})}
    </div>
  </div>
</div>
  );
};

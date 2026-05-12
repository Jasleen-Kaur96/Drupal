"use client"
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { Button, type ButtonProps } from "@/components/primitives";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const ctaVariants = cva(
  "w-full max-w-4xl mx-auto text-center px-4 py-8 md:py-12 lg:py-16",
  {
    variants: {},
    defaultVariants: {},
  },
);

export interface CTAProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof ctaVariants> {
  heading: string;
  subheading?: string;
  description: string;
  actions: ButtonProps[];
}

export const CTA = ({
  className,
  subheading,
  heading,
  description,
  actions,
  ...props
}: CTAProps) => {
  const router = useRouter();
  const handleClickFunc=(props:ButtonProps)=>{
    router.push(props.href)
  }
  return (
    <div
  className={cn(
    "relative overflow-hidden",
    "bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500",
    "text-white",
    "rounded-3xl mx-auto max-w-5xl px-6 py-16 text-center shadow-2xl",
    ctaVariants(),
    className
  )}
  {...props}
>
  {/* glow accents */}
  <div className="pointer-events-none absolute -top-10 -left-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />

  {/* CONTENT */}
  <div className="relative z-10">
    {subheading && (
      <h5 className="mb-4 text-lg font-semibold text-white/80 sm:text-xl md:text-2xl">
        {subheading}
      </h5>
    )}

    <h2 className="mb-6 text-3xl font-extrabold sm:text-4xl md:text-5xl">
      {heading}
    </h2>

    <p className="mx-auto mb-8 max-w-2xl text-white/90">
      {description}
    </p>

    {actions && actions.length > 0 && (
      <div className="flex flex-wrap justify-center gap-4">
        {actions.slice(0, 2).map(({ ...actionProps }, index) => (
          <Button
            key={actionProps.href}
            internal
            variant={index === 1 ? "outline" : "default"}
            className={cn(
              "rounded-xl px-6 py-3 font-semibold transition-all",
              index === 0 &&
                "bg-white text-indigo-600 shadow-md hover:bg-gray-100",
              index === 1 &&
                "border-white/40 text-white hover:bg-white/10"
            )}
            {...actionProps}
            onClick={()=>handleClickFunc(actionProps)}
          />
        ))}
      </div>
    )}
  </div>
</div>
  );
};

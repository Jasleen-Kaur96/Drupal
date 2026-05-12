"use client"
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import {
  Button,
  type ButtonProps,
  Image,
  type ImageProps,
} from "@/components/primitives";
import { absoluteUrl, cn } from "@/lib/utils";
import { ResolvedImage } from "../resolver/ParagraphLogoGroupResolver";
import { MediaProps } from "../resolver/helpers";
import { useRouter } from "next/navigation";

const heroVariants = cva("w-full px-4 py-8 md:py-10 lg:py-16", {
  variants: {},
  defaultVariants: {},
});

type HeroAction = {
  text: string;
  href: string;
  variant?: 
    ButtonProps["variant"]
};

type ParagraphHeroData = {
  heading: string;
  description: string;
  image: MediaProps;
  actions: HeroAction[];
  className?: string;
  props?: ComponentPropsWithoutRef<"div">;
};

export const ParagraphHero = ({paragraph}: {paragraph: ParagraphHeroData}) => {
  const { heading, description, image, className, actions, props } = paragraph;
  const router = useRouter();
  const handleClickFunc=(props:HeroAction)=>{
    router.push(props.href)
  }
  return (
    <div
  className={cn(
    "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900",
    heroVariants(),
    className
  )}
  {...props}
>
  {/* Decorative blobs */}
  <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-indigo-400/30 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-cyan-400/30 blur-3xl" />

  <div className="container relative mx-auto grid items-center gap-10 py-16 lg:grid-cols-2">
    
    {/* LEFT CONTENT */}
    <div className="space-y-6 text-center lg:text-left">
      <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
        <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          {heading}
        </span>
      </h1>

      <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300 lg:mx-0">
        {description}
      </p>

      {actions && actions.length > 0 && (
        <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
          {actions.slice(0, 2).map(({ variant, ...actionProps }, index) => (
            <Button
              key={actionProps.text}
              variant={index === 1 ? "outline" : variant || "default"}
              className={cn(
                "rounded-xl px-6 py-3 text-base font-semibold shadow-md transition-all",
                index === 0 &&
                  "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:opacity-90",
                index === 1 &&
                  "border-indigo-200 text-indigo-600 hover:bg-indigo-50"
              )}
              {...actionProps}
              internal
              onClick={()=>handleClickFunc(actionProps)}
            />
          ))}
        </div>
      )}
    </div>

    {/* RIGHT IMAGE */}
    <div className="order-first mx-auto w-full max-w-lg lg:order-last lg:max-w-none">
      {image && (
        <div className="relative">
          {/* glow */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-cyan-400/20 blur-2xl" />
          <Image
            {...image}
            className="relative h-auto w-full rounded-3xl border border-white/20 object-cover shadow-2xl"
          />
        </div>
      )}
    </div>
  </div>
</div>
  );
};

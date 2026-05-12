"use client";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import {
  Button,
  type ButtonProps,
  SimpleCard,
  type SimpleCardProps,
  TeaserCard,
  type TeaserCardProps,
} from "@/components/primitives";
import { cn } from "@/lib/utils";
import ViewMoreButton from "../ViewMoreButton/page";

const cardGroupVariants = cva("w-full py-12 md:py-16", {
  variants: {},
  defaultVariants: {},
});

type CardItem = SimpleCardProps | TeaserCardProps;

export interface CardGroupProps
  extends
    ComponentPropsWithoutRef<"div">,
    VariantProps<typeof cardGroupVariants> {
  heading?: string;
  subheading?: string;
  description?: string;
  action?: ButtonProps;
  cards: CardItem[];
}

export const CardGroup = ({
  className,
  heading,
  subheading,
  description,
  action,
  cards,
  ...props
}: CardGroupProps) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900",
        cardGroupVariants(),
        className,
      )}
      {...props}
    >
      {/* background accents */}
      <div className="pointer-events-none absolute top-10 left-10 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="container relative mx-auto py-16">
        {/* HEADER */}
        <div className="mb-14 text-center">
          {subheading && (
            <h5 className="mb-4 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
              {subheading}
            </h5>
          )}

          {heading && (
            <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                {heading}
              </span>
            </h2>
          )}

          {description && (
            <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
              {description}
            </p>
          )}
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((card) => {
            const isSimple = card && card.type === "simple";

            return (
              <div
                key={card.heading}
                className="group rounded-2xl border border-white/20 backdrop-blur-md transition-all duration-300 dark:bg-white/5"
              >
                {/* inner wrapper to preserve card component */}
                <div className="h-full rounded-2xl bg-white p-4 dark:bg-gray-900">
                  {isSimple ? (
                    <SimpleCard {...(card as SimpleCardProps)} />
                  ) : (
                    <TeaserCard {...(card as TeaserCardProps)} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
<ViewMoreButton/>
        {/* CTA */}
        {action && (
          <div className="mt-14 text-center">
            <Button
              {...action}
              variant="outline"
              className="rounded-xl border-indigo-200 px-6 py-3 font-semibold text-indigo-600 transition-all hover:bg-indigo-50"
            />
          </div>
        )}
      </div>
    </div>
  );
};

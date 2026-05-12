import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef } from "react";
import { Accordion } from "@/components/primitives";
import { cn } from "@/lib/utils";

const faqVariants = cva(
  "w-full max-w-3xl mx-auto px-4 py-8 md:py-12 lg:py-16",
  {
    variants: {},
    defaultVariants: {},
  },
);

type QuestionProps = {
  question: string;
  answer: string;
};

export interface FAQProps
  extends ComponentPropsWithoutRef<"div">,
    VariantProps<typeof faqVariants> {
  heading: string;
  description?: string;
  questions: QuestionProps[];
}

export const FAQ = ({
  className,
  heading,
  description,
  questions,
  ...props
}: FAQProps) => {
  return (
    <div
  className={cn(
    "relative overflow-hidden",
    faqVariants(),
    className
  )}
  {...props}
>
  {/* background accents */}
  <div className="pointer-events-none absolute top-0 left-10 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />
  <div className="pointer-events-none absolute bottom-0 right-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />

  <div className="container relative mx-auto py-16">
    
    {/* HEADER */}
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="mb-6 text-3xl font-bold sm:text-4xl md:text-5xl">
        <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
          {heading}
        </span>
      </h2>

      {description && (
        <p className="text-gray-600 dark:text-gray-300">
          {description}
        </p>
      )}
    </div>

    {/* FAQ CONTAINER */}
    <div className="mx-auto max-w-3xl rounded-2xl border border-white/20 bg-white/70 p-4 shadow-lg backdrop-blur-md dark:bg-white/5">
      <Accordion
        items={questions.map((item) => ({
          title: item.question,
          content: item.answer,
        }))}
      />
    </div>
  </div>
</div>
  );
};

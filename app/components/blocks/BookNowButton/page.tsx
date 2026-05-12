"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BookNowButtonProps = {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  label?: string;
};

export default function BookNowButton({
  onClick,
  loading = false,
  disabled = false,
  className,
  label = "Book Now",
}: BookNowButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={cn(
        "mx-auto block", 
        "w-full sm:w-auto",
        "h-12 sm:h-14 px-8 sm:px-10",
        "text-base sm:text-lg font-semibold",
        "rounded-2xl",
        "shadow-lg shadow-indigo-500/20",
        "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white",
        "hover:opacity-90 active:scale-[0.98]",
        "transition-all duration-200",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
    >
      {loading ? "Booking..." : label}
    </Button>
  );
}
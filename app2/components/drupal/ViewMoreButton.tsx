"use client";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/dist/client/components/navigation";

export default function ViewMoreButton() {
  const router = useRouter();

  const navigateToBlog = () => {
    router.push("/blog");
  };
  return (
    <div className="mb-12 flex items-center justify-center">
      <Button
        className="rounded-xl px-6 py-3 font-semibold shadow-md transition-all
                   bg-gradient-to-r from-indigo-600 to-cyan-500 text-white
                   hover:opacity-90" onClick={navigateToBlog}
      >
        View More
      </Button>
    </div>
  );
}

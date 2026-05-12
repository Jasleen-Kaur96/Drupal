"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [location, setLocation] = useState("");

  // ✅ sync with URL
  useEffect(() => {
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  const handleSearch = () => {
    if (!location.trim()) return;

    const params = new URLSearchParams();
    params.set("location", location);

    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="sticky top-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-4xl items-center gap-4 rounded-2xl border border-white/20 bg-white/70 p-2 shadow-lg backdrop-blur-md dark:bg-white/5">
        
        {/* Location */}
        <div className="flex flex-1 flex-col rounded-xl px-4 py-2 transition hover:bg-gray-100/60 dark:hover:bg-white/10">
          <label className="text-xs font-medium text-gray-500">Where</label>
          <input
            type="text"
            placeholder="Search location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 dark:text-gray-100"
          />
        </div>

        {/* Divider */}
        <div className="h-10 w-px bg-gray-200 dark:bg-gray-700" />

        {/* Placeholder */}
        {/* <div className="hidden md:flex flex-1 items-center justify-center text-sm text-gray-400">
          Add dates / guests
        </div> */}

        {/* Button */}
        <button
          onClick={handleSearch}
          className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-md transition-all hover:opacity-90"
        >
          Search
        </button>
      </div>
    </div>
  );
}
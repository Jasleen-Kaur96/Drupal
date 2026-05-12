"use client";

import { useDebounce } from "@/lib/Debounce";
import { GET } from "@/services/GET";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [location, setLocation] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const debouncedLocation = useDebounce(location, 300);

  // ✅ sync with URL
  useEffect(() => {
    setLocation(searchParams.get("location") || "");
  }, [searchParams]);

  useEffect(() => {
    if (!debouncedLocation.trim()) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      try {
        const res = await GET(`api/locations?q=${debouncedLocation}`);
        const data = await res.json();
        setSuggestions(data || []);
        setShowDropdown(true);
      } catch (e) {
        console.log(e);
      }
    };

    fetchSuggestions();
  }, [debouncedLocation]);

  const handleSearch = (value?: string) => {
    const finalValue = value || location;
    if (!finalValue.trim()) return;

    const params = new URLSearchParams();
    params.set("location", finalValue);

    setShowDropdown(false);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="sticky top-20 z-50 flex justify-center px-4 pb-4">
      <div className="relative w-full max-w-4xl">
        <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/70 p-2 shadow-lg backdrop-blur-md dark:bg-white/5">
          
          <div className="flex flex-1 flex-col rounded-xl px-4 py-2">
            <label className="text-xs font-medium text-gray-500">Where</label>
            <input
              type="text"
              placeholder="Search location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => suggestions.length && setShowDropdown(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              className="bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400 dark:text-gray-100"
            />
          </div>

          <button
            onClick={() => handleSearch()}
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-3 font-semibold text-white shadow-md"
          >
            Search
          </button>
        </div>

        {/* Dropdown */}
        {showDropdown && suggestions.length > 0 && (
          <div className="absolute mt-2 w-full rounded-xl border bg-white shadow-lg dark:bg-gray-900">
            {suggestions.map((item, idx) => (
              <div
                key={idx}
                onClick={() => handleSearch(item)}
                className="cursor-pointer px-4 py-3 text-sm hover:bg-gray-100 hover:rounded-xl dark:hover:bg-white/10"
              >
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
  
}
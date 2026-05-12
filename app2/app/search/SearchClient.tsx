"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { GET } from "@/services/GET";

// mock type (replace with your real data)
type Result = {
  id: number;
  title: string;
  description: string;
  image: string;
  path: string
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialQuery = searchParams.get("location") || "";
  const [coupon, setCoupon] = useState<string | null>(null);
  const [query, setQuery] = useState(initialQuery);
  //  const [token, setToken] = useState<string|null>(null);
  const [results, setResults] = useState<Result[]>([]);
  const [loading, setLoading] = useState(false);

  // 🔁 Fetch data (replace with your API / GraphQL)
  const fetchResults = async (q: string) => {
    const token =
    typeof window !== "undefined"
      ? localStorage.getItem("auth_token")
      : null;
  console.log("Current auth token:", token);
    if (!q) {
      setResults([]);
      return;
    }
    setLoading(true);
    const res = await GET(`api/properties?location=${q}`, token);
    const data = await res.json();
    setResults(data.items || []);
    setCoupon(data.coupon || null);
    setLoading(false);
  };

  // 🔁 Sync query → URL (debounced)
  useEffect(() => {
    const timeout = setTimeout(() => {
      const params = new URLSearchParams();
      if (query) params.set("location", query);

      router.push(`/search?${params.toString()}`);
      fetchResults(query);
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  const navigateToDetail = (path: string) => {
    router.push(path);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
      
      <div className="container mx-auto px-4 py-12">
        
        {/* HEADER */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Search Properties
            </span>
          </h1>
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by location"
            className="rounded-xl bg-white/70 p-3 shadow-md backdrop-blur-md focus:ring-2 focus:ring-indigo-500/40 dark:bg-white/5"
          />
        </div>

        {/* STATES */}
        {loading && (
          <p className="text-center text-gray-500">Searching...</p>
        )}

        {!loading && query && results.length === 0 && (
          <p className="text-center text-gray-500">
            No results found for "{query}"
          </p>
        )}

        {/* RESULTS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {results.map((item:Result) => (
            <div
              onClick={() => navigateToDetail(item.path)}
              key={item.id}
              className="rounded-2xl border border-white/20 bg-white/70 p-4 shadow-md backdrop-blur-md dark:bg-white/5"
            >
              {/* 🎟️ COUPON BADGE */}
              {coupon && (
                <div className="absolute left-3 top-3 z-10 animate-pulse rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                  🎁 {coupon}
                </div>
              )}
              <img
                src={item.image}
                alt={item.title}
                className="mb-3 h-40 w-full rounded-xl object-cover"
              />

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                {item.title}
              </h3>

              <p className="text-sm text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
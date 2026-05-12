"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export default function Header() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
  const syncUser = () => {
    const storedUser = localStorage.getItem("user");
    setUser(storedUser);
  };

  syncUser();

  window.addEventListener("auth-change", syncUser);
  return () => window.removeEventListener("auth-change", syncUser);
}, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user");
    localStorage.removeItem("email");
    setUser(null);

    // optional redirect
    window.location.href = "/";
  };

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="border-b border-white/20 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500" />
            <span className="text-lg font-bold">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                PropertyHub
              </span>
            </span>
          </Link>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
            <Link href="/" className="hover:text-indigo-600 transition">Home</Link>
            <Link href="/about" className="hover:text-indigo-600 transition">About</Link>
            <Link href="/contact" className="hover:text-indigo-600 transition">Contact</Link>
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-700">
                  Hi, {user}
                </span>

                <Button
                  onClick={handleLogout}
                  variant="secondary"
                  className="rounded-xl bg-white/70 backdrop-blur-md border border-white/30 hover:bg-white/90"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/signin">
                  <Button
                    variant="secondary"
                    className="rounded-xl bg-white/70 backdrop-blur-md border border-white/30 hover:bg-white/90"
                  >
                    Login
                  </Button>
                </Link>

                <Link href="/signup">
                  <Button
                    className={cn(
                      "rounded-xl text-white font-medium shadow-md",
                      "bg-gradient-to-r from-indigo-600 to-cyan-500",
                      "hover:opacity-90 transition"
                    )}
                  >
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
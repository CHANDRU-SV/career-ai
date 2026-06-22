"use client";

import { ArrowRight, BriefcaseBusiness } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/profile", label: "Profile" },
  { href: "/resume-builder", label: "Resume Builder" },
  { href: "/career-advisor", label: "Career Advisor" },
  { href: "/interview-coach", label: "Interview Coach" },
];

export function Navbar() {
  const { initialLoading, user } = useAuth();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    setIsLoggingOut(true);
    const { error } = await supabase.auth.signOut();
    setIsLoggingOut(false);

    if (error) {
      setLogoutError(error.message);
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="flex items-center justify-between gap-4">
          <Link className="flex items-center gap-2 font-bold text-slate-950" href="/">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-blue-600 text-white">
              <BriefcaseBusiness aria-hidden="true" size={20} />
            </span>
            <span className="text-lg">CareerAI</span>
          </Link>
          <div className="flex items-center gap-2">
            {user ? (
              <>
                <span className="hidden max-w-44 truncate text-sm text-slate-600 md:inline">
                  {user.email}
                </span>
                <Button
                  disabled={isLoggingOut}
                  onClick={handleLogout}
                  size="sm"
                  variant="outline"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </Button>
              </>
            ) : (
              <>
                <Button
                  className={initialLoading ? "opacity-70" : ""}
                  href="/login"
                  size="sm"
                  variant="ghost"
                >
                  Log in
                </Button>
                <Button className="hidden sm:inline-flex" href="/signup" size="sm">
                  Get started
                  <ArrowRight aria-hidden="true" size={16} />
                </Button>
              </>
            )}
          </div>
        </div>
        {logoutError ? (
          <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {logoutError}
          </div>
        ) : null}
        <div className="flex gap-2 overflow-x-auto pb-1 text-sm text-slate-600 sm:justify-center md:gap-6 md:pb-0">
          {navItems.map((item) => (
            <Link
              className="whitespace-nowrap rounded-md px-2 py-1.5 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}

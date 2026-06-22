"use client";

import { Loader2 } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { useAuth } from "@/components/auth/auth-provider";

type ProtectedRouteProps = {
  children: ReactNode;
};

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { initialLoading, session } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!initialLoading && !session) {
      router.replace(`/login?redirectTo=${encodeURIComponent(pathname)}`);
    }
  }, [initialLoading, pathname, router, session]);

  if (initialLoading || !session) {
    return (
      <section className="flex min-h-[55vh] items-center justify-center bg-slate-50 px-4">
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-700 shadow-sm">
          <Loader2 aria-hidden="true" className="animate-spin text-blue-600" size={18} />
          Checking your session...
        </div>
      </section>
    );
  }

  return <>{children}</>;
}

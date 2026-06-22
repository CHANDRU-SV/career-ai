import type { Metadata } from "next";

import { AuthProvider } from "@/components/auth/auth-provider";

import "./globals.css";

export const metadata: Metadata = {
  title: "CareerAI | AI Resume Builder and Career Coach",
  description:
    "Build stronger resumes, plan career growth, and practice interviews with CareerAI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-slate-950">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

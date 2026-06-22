import Link from "next/link";

const footerLinks = [
  { href: "/resume-builder", label: "Resume Builder" },
  { href: "/career-advisor", label: "Career Advisor" },
  { href: "/interview-coach", label: "Interview Coach" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
        <div>
          <Link className="text-lg font-bold" href="/">
            CareerAI
          </Link>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
            A professional AI career workspace for resumes, career planning, and interview preparation.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-300 md:justify-end">
          {footerLinks.map((link) => (
            <Link
              className="rounded-md px-2 py-1 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        © 2026 CareerAI. Phase 1 UI prototype.
      </div>
    </footer>
  );
}

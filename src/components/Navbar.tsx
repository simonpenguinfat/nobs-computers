import Link from "next/link";
import BrandLogo from "./BrandLogo";
import LogoutButton from "./LogoutButton";

interface NavbarProps {
  user?: { email: string; role: string } | null;
  loading?: boolean;
}

export default function Navbar({ user, loading }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md border-b border-[#b9c0ca]/70 bg-[#c9ced6]/85">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-20 sm:h-24 flex items-center justify-between gap-3">
        <BrandLogo imageClassName="h-8 sm:h-9 w-auto" />

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {loading ? (
            <div className="h-9 w-24 bg-neutral-100 rounded-lg animate-pulse" />
          ) : user ? (
            <>
              <Link
                href={user.role === "builder" ? "/admin" : "/buyer"}
                className="text-sm text-neutral-700 hover:text-brand-600 transition-colors px-2 sm:px-3 py-2 font-medium"
              >
                {user.role === "builder" ? "Admin" : "Dashboard"}
              </Link>
              <LogoutButton className="text-sm px-3 sm:px-4 py-2 rounded-lg border border-border hover:bg-surface-light transition-colors text-neutral-700" />
            </>
          ) : (
            <>
              <Link
                href="/about"
                className="hidden sm:inline-flex text-sm transition-colors px-2 sm:px-3 py-2 font-medium text-[color:var(--ink)] hover:text-[color:var(--orange-ink)]"
              >
                About
              </Link>
              <Link
                href="/team"
                className="hidden md:inline-flex text-sm transition-colors px-2 sm:px-3 py-2 font-medium text-[color:var(--ink)] hover:text-[color:var(--orange-ink)]"
              >
                Team
              </Link>
              <Link
                href="/impact"
                className="text-sm transition-colors px-2 sm:px-3 py-2 font-medium text-[color:var(--ink)] hover:text-[color:var(--orange-ink)]"
              >
                Where it goes
              </Link>
              <Link
                href="/login"
                className="hidden sm:inline-flex text-sm transition-colors px-2 sm:px-3 py-2 font-medium text-[color:var(--ink)] hover:text-[color:var(--orange-ink)]"
              >
                Log in
              </Link>
              <Link
                href="/donate"
                className="press text-sm px-4 sm:px-5 py-2.5 font-semibold transition-colors text-[color:var(--ink)]"
                style={{ background: "var(--orange)", borderRadius: "var(--r-btn)" }}
              >
                Donate
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

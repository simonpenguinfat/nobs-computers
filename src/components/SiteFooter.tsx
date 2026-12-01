import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import site from "../../content/site.json";

export default function SiteFooter() {
  return (
    <footer className="py-10 sm:py-12 px-4" style={{ background: "var(--navy)", color: "#fff" }}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <BrandLogo imageClassName="h-9 sm:h-11 w-auto brightness-0 invert opacity-90" />
        <div className="text-sm text-center sm:text-right space-y-1.5" style={{ color: "rgba(223,227,234,.7)" }}>
          <p>&copy; {new Date().getFullYear()} {site.siteName}</p>
          {(site.contactEmail || site.youtubeUrl) && (
            <p className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
              {site.contactEmail && (<a href={`mailto:${site.contactEmail}`} className="hover:text-brand-600 transition-colors">{site.contactEmail}</a>)}
              {site.contactEmail && site.youtubeUrl && (<span className="text-neutral-300 hidden sm:inline" aria-hidden="true">|</span>)}
              {site.youtubeUrl && (<a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition-colors">YouTube</a>)}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

export function SiteFooterDark() {
  return (
    <footer className="border-t border-neutral-800 py-10 px-4 bg-neutral-950 text-neutral-400">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <BrandLogo href="/" imageClassName="h-8 sm:h-9 w-auto brightness-0 invert opacity-90" />
        <div className="text-sm text-center sm:text-right space-y-1.5">
          <p className="text-neutral-500">&copy; {new Date().getFullYear()} {site.siteName}</p>
          {(site.contactEmail || site.youtubeUrl) && (
            <p className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1">
              {site.contactEmail && (<a href={`mailto:${site.contactEmail}`} className="hover:text-brand-600 transition-colors">{site.contactEmail}</a>)}
              {site.contactEmail && site.youtubeUrl && (<span className="text-neutral-300 hidden sm:inline" aria-hidden="true">|</span>)}
              {site.youtubeUrl && (<a href={site.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand-600 transition-colors">YouTube</a>)}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

import Link from "next/link";
import site from "../../content/site.json";

interface BrandLogoProps {
  href?: string;
  className?: string;
  imageClassName?: string;
}

export default function BrandLogo({
  href = "/",
  className = "",
}: BrandLogoProps) {
  const content = (
    <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-950">{site.siteName}</span>
  );

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link href={href} className={`inline-flex items-center shrink-0 ${className}`}>
      {content}
    </Link>
  );
}

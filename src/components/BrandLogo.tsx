import Image from "next/image";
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
  imageClassName = "h-8 sm:h-9 w-auto",
}: BrandLogoProps) {
  const content = (
    <Image
      src="/logo.png"
      alt={site.siteName}
      width={720}
      height={169}
      priority
      className={imageClassName}
    />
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

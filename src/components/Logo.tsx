import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type LogoProps = {
  href?: string | false;
  showTagline?: boolean;
  showMark?: boolean;
  showWordmark?: boolean;
  tagline?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
};

export function Logo({
  href = "/",
  showTagline = true,
  showMark = true,
  showWordmark = true,
  tagline = site.role,
  size = "md",
  onClick,
  className = "",
}: LogoProps) {
  const markBox =
    size === "sm"
      ? "h-9 w-9"
      : size === "lg"
        ? "h-11 w-11 md:h-12 md:w-12"
        : "h-10 w-10 md:h-11 md:w-11";
  const nameSize =
    size === "sm"
      ? "text-base"
      : size === "lg"
        ? "text-[1.2rem] md:text-[1.45rem]"
        : "text-[1.15rem] md:text-[1.35rem]";

  const content = (
    <span
      className={`group inline-flex min-w-0 max-w-full flex-wrap items-center gap-2.5 md:gap-3 ${className}`}
    >
      {showMark && (
        <span
          className={`relative block shrink-0 transition-transform duration-200 group-hover:scale-[1.03] ${markBox}`}
        >
          <Image
            src={site.logoImage}
            alt=""
            fill
            sizes="44px"
            className="object-contain"
            priority={size === "md"}
          />
        </span>
      )}

      {(showWordmark || showTagline) && (
        <span className="flex min-w-0 flex-col leading-none">
          {showWordmark && (
            <span className={`${nameSize} tracking-tight`}>
              <span className="font-normal text-ink">Happy</span>{" "}
              <span className="relative inline-block font-bold text-ink">
                Gold
                <span
                  className="absolute -bottom-1 left-0 h-1 w-full rounded-full bg-brand"
                  aria-hidden
                />
              </span>
            </span>
          )}

          {showTagline && tagline && (
            <span className="mt-1 max-w-full pt-0.5 text-[10px] leading-[1.4] uppercase tracking-[0.22em] text-muted break-words md:text-[11px]">
              {tagline}
            </span>
          )}
        </span>
      )}
    </span>
  );

  const label = site.name;

  if (href !== false) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className="inline-flex min-w-0 max-w-full"
        aria-label={label}
      >
        {content}
      </Link>
    );
  }

  return (
    <span aria-label={label} className="inline-flex min-w-0 max-w-full">
      {content}
    </span>
  );
}

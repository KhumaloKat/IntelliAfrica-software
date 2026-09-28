import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "red" | "yellow";
  wrapScroll?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

export function ButtonLink({
  href,
  children,
  variant = "red",
  wrapScroll = false,
  onClick,
}: ButtonLinkProps) {
  const className = variant === "yellow" ? "main-button-yellow" : "main-button-red";
  const link = (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  );

  if (href.startsWith("/")) {
    return (
      <div className={className}>
        <Link href={href}>{children}</Link>
      </div>
    );
  }

  return (
    <div className={className}>
      {wrapScroll ? <div className="scroll-to-section">{link}</div> : link}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type UiCardProps = {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  image?: string;
  imageAlt?: string;
  icon?: string;
  badge?: string;
  className?: string;
  children?: ReactNode;
};

export function UiCard({
  title,
  description,
  href,
  ctaLabel,
  image,
  imageAlt = "",
  icon,
  badge,
  className = "",
  children,
}: UiCardProps) {
  const variant = image ? "ui-card--media" : "ui-card--icon";

  return (
    <article className={`ui-card ${variant}${className ? ` ${className}` : ""}`}>
      {image ? (
        <div className="ui-card-media">
          {badge ? <span className="ui-card-badge">{badge}</span> : null}
          {href ? (
            <Link href={href} aria-label={title}>
              <Image src={image} alt={imageAlt} width={640} height={360} />
            </Link>
          ) : (
            <Image src={image} alt={imageAlt} width={640} height={360} />
          )}
        </div>
      ) : null}
      {icon && !image ? (
        <div className="ui-card-icon" aria-hidden="true">
          <i className={`fa ${icon}`}></i>
        </div>
      ) : null}
      <div className="ui-card-body">
        {badge && !image ? <p className="ui-card-kicker">{badge}</p> : null}
        {href ? (
          <Link href={href}>
            <h3 className="ui-card-title">{title}</h3>
          </Link>
        ) : (
          <h3 className="ui-card-title">{title}</h3>
        )}
        <p className="ui-card-text">{description}</p>
        {children}
        {href && ctaLabel ? (
          <Link className="ui-card-cta" href={href}>
            {ctaLabel}
          </Link>
        ) : null}
      </div>
    </article>
  );
}

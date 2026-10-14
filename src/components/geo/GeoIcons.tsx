const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function GeoIcon({ name }: { name: string }) {
  switch (name) {
    case "lock":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="8" y="14" width="16" height="12" rx="2" {...stroke} />
          <path d="M12 14V10a4 4 0 0 1 8 0v4" {...stroke} />
        </svg>
      );
    case "bulb":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M12 18a6 6 0 1 1 8 0c-1.2 1.2-2 2.4-2 4h-4c0-1.6-.8-2.8-2-4z" {...stroke} />
          <path d="M14 24h4M14 27h4" {...stroke} />
        </svg>
      );
    case "people":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="12" cy="11" r="3.5" {...stroke} />
          <circle cx="21" cy="12" r="3" {...stroke} />
          <path d="M6 24c1-4 4-6 8-6s7 2 8 6M17 24c.5-2 2-3.5 4.5-3.5 3 0 5 1.6 6 4" {...stroke} />
        </svg>
      );
    case "drone":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="8" cy="8" r="3" {...stroke} />
          <circle cx="24" cy="8" r="3" {...stroke} />
          <circle cx="8" cy="24" r="3" {...stroke} />
          <circle cx="24" cy="24" r="3" {...stroke} />
          <rect x="12" y="12" width="8" height="8" rx="1.5" {...stroke} />
          <path d="M11 8h10M11 24h10M8 11v10M24 11v10" {...stroke} />
        </svg>
      );
    case "analytics":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="2" {...stroke} />
          <path d="M10 22V14M16 22v-8M22 22v-4M9 18l5-4 4 2 5-5" {...stroke} />
        </svg>
      );
    case "enterprise":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 28V10l10-6 10 6v18" {...stroke} />
          <path d="M12 28v-8h8v8M12 14h2M18 14h2M12 18h2M18 18h2" {...stroke} />
        </svg>
      );
    case "network":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="8" r="3" {...stroke} />
          <circle cx="7" cy="24" r="3" {...stroke} />
          <circle cx="25" cy="24" r="3" {...stroke} />
          <path d="M14 10 9 21M18 10l5 11M10 24h12" {...stroke} />
        </svg>
      );
    case "water":
    case "drop":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 5c0 0 9 11 9 16a9 9 0 1 1-18 0c0-5 9-16 9-16z" {...stroke} />
        </svg>
      );
    case "leaf":
    case "tree":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 28v-8M16 20c8-1 11-8 11-14-8 0-14 4-14 12 0-8-4-12-12-12 0 7 4 14 12 14" {...stroke} />
        </svg>
      );
    case "book":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 7h9a4 4 0 0 1 4 4v14H10a4 4 0 0 0-4 4V7zM26 7h-9" {...stroke} />
          <path d="M19 7h7v18h-7a4 4 0 0 0-4 4" {...stroke} />
        </svg>
      );
    case "gear":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="4" {...stroke} />
          <path d="M16 6v3M16 23v3M6 16h3M23 16h3M8.5 8.5l2.1 2.1M21.4 21.4l2.1 2.1M23.5 8.5l-2.1 2.1M10.6 21.4l-2.1 2.1" {...stroke} />
        </svg>
      );
    case "city":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M4 28V14h8V8h8v8h8v12H4z" {...stroke} />
          <path d="M10 18h2M10 22h2M20 18h2M20 22h2" {...stroke} />
        </svg>
      );
    case "gov":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 14h22M7 14v10M13 14v10M19 14v10M25 14v10M4 24h24M16 6l11 8H5l11-8z" {...stroke} />
        </svg>
      );
    case "soe":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="12" cy="12" r="5" {...stroke} />
          <circle cx="21" cy="14" r="5" {...stroke} />
          <path d="M6 26c1-4 4-6 8-6s7 2 8 6M17 26c.4-1.8 1.6-3 4-3 3 0 5 1.5 6 4" {...stroke} />
        </svg>
      );
    case "infra":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M4 24h24M8 24V12l4-4 4 4v12M20 24V16h8v8" {...stroke} />
        </svg>
      );
    case "mine":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M6 26h20L16 8 6 26zM12 22h8" {...stroke} />
        </svg>
      );
    case "private":
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="8" y="14" width="16" height="12" rx="2" {...stroke} />
          <path d="M12 14V10a4 4 0 0 1 8 0v4" {...stroke} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="10" {...stroke} />
        </svg>
      );
  }
}

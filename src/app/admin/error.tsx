"use client";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="admin-card">
      <h1>Something went wrong</h1>
      <p>The administration page could not be loaded.</p>
      <button type="button" className="admin-btn" onClick={reset}>
        Try again
      </button>
    </div>
  );
}

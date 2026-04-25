export function TagPill({
  children,
  variant = "neutral",
}: {
  children: React.ReactNode;
  variant?: "neutral" | "blue" | "red";
}) {
  const styles =
    variant === "blue"
      ? "bg-pill-blue text-pill-blue-text"
      : variant === "red"
        ? "bg-pill-red text-pill-red-text"
        : "bg-surface-muted text-text-muted border border-border";
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styles}`}
    >
      {children}
    </span>
  );
}

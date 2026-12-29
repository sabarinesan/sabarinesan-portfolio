interface TagPillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
  variant?: "default" | "accent";
}

export function TagPill({
  label,
  active = false,
  onClick,
  variant = "default",
}: TagPillProps) {
  const baseClasses =
    "inline-flex items-center rounded border px-2.5 py-1 font-mono text-xs transition-colors";

  if (onClick) {
    const activeClasses =
      variant === "accent"
        ? "border-lava-600 bg-lava-600 text-white"
        : "border-navy-900 bg-navy-900 text-white";

    const inactiveClasses =
      "border-border-subtle bg-surface-white text-slate-600 hover:border-navy-900 hover:text-navy-900";

    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`${baseClasses} cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lava-600 ${
          active ? activeClasses : inactiveClasses
        }`}
      >
        {label}
      </button>
    );
  }

  return (
    <span
      className={`${baseClasses} border-border-subtle bg-surface-subtle text-navy-900`}
    >
      {label}
    </span>
  );
}

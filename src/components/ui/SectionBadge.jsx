
export default function SectionBadge({ children, className = "" }) {
  return (
    <p
      className={`text-sm font-semibold uppercase tracking-[0.2em] text-orange-700 ${className}`}
    >
      {children}
    </p>
  );
}

export default function SectionTitle({ children, className = "" }) {
  return (
    <h3 className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${className}`}>
      {children}
    </h3>
  );
}
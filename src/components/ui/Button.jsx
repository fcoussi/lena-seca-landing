
export default function Button({
  children,
  href,
  target,
  rel,
  variant = "primary",
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-2xl px-6 py-3.5 font-semibold transition";

  const variants = {
    primary:
      "bg-orange-600 text-white shadow-md hover:bg-orange-700 hover:shadow-lg",
    secondary:
      "border border-stone-300 bg-white text-stone-800 hover:bg-stone-50",
    whatsapp:
      "bg-green-600 text-white shadow-md hover:bg-green-700 hover:shadow-lg",
    dark:
      "bg-stone-800 text-white hover:bg-stone-900",
    darkSoft:
      "bg-stone-700 text-white shadow-md hover:bg-stone-800 hover:shadow-lg",
  };

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

/*EL COMPONENTE EVITA REPETIR 

BADGE - TITULO - DESCRIPCION*/

import SectionBadge from "./SectionBadge";
import SectionTitle from "./SectionTitle";

export default function SectionHeader({
  badge,
  title,
  description,
  centered = true,
  light = false,
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      <SectionBadge className={light ? "text-orange-300" : ""}>
        {badge}
      </SectionBadge>

      <SectionTitle>{title}</SectionTitle>

      {description ? (
        <p
          className={`mx-auto mt-4 max-w-2xl leading-7 ${
            light ? "text-stone-300" : "text-stone-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
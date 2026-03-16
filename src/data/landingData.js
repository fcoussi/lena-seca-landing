//SOLO DATOS E IMPORTACIONES DE IMÁGENES

import lena_saco from "../assets/lena-saco.webp";
import lena_camioneta from "../assets/camioneta_lena.jpg";
import lena_camion from "../assets/camion_lena.jpg";
import lena_presentacion from "../assets/lena_presentacion.png";

export const WHATSAPP_NUMBER = "56912345678";
export const PHONE_NUMBER = "+56991499499";

export const beneficios = [
  {
    titulo: "Leña seca",
    descripcion:
      "Mayor rendimiento, mejor combustión y menos humo para calefaccionar tu hogar de forma eficiente.",
  },
  {
    titulo: "Despacho rápido",
    descripcion:
      "Coordinamos entregas según disponibilidad y zona para que recibas tu pedido sin complicaciones.",
  },
  {
    titulo: "Atención directa",
    descripcion:
      "Resolvemos tus dudas y tomamos pedidos por WhatsApp de forma simple y rápida.",
  },
];

export const productos = [
  {
    nombre: "Saco de leña",
    imagen: lena_saco,
    detalle: "Ideal para compras pequeñas, reposición rápida o uso ocasional.",
  },
  {
    nombre: "Media carga",
    imagen: lena_camioneta,
    detalle:
      "Excelente opción para abastecer tu hogar por más tiempo con mejor rendimiento.",
  },
  {
    nombre: "Carga completa",
    imagen: lena_camion,
    detalle:
      "Pensada para familias o temporadas de alto consumo durante el invierno.",
  },
];

export const zonas = ["Malalhue", "Melefquén", "Lanco", "Panguipulli"];

export const heroImage = lena_presentacion;
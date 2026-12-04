import { urlBase } from "./_componentes/sitio";

// sitemap.xml: las dos versiones de idioma, enlazadas entre sí.
export default function sitemap() {
  const idiomas = { es: `${urlBase}/`, en: `${urlBase}/en` };
  return [
    { url: idiomas.es, changeFrequency: "monthly", priority: 1, alternates: { languages: idiomas } },
    { url: idiomas.en, changeFrequency: "monthly", priority: 0.9, alternates: { languages: idiomas } },
  ];
}

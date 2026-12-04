import { urlBase } from "./_componentes/sitio";

// robots.txt: todo se puede indexar.
export default function robots() {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${urlBase}/sitemap.xml` };
}

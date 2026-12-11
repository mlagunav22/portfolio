import { Analytics } from "@vercel/analytics/next";

export default function Raiz({ lang, children }) {
  return (
    <html lang={lang}>
      <body>
        {children}
        {/* Estadísticas de visitas de Vercel: sin cookies. Solo envía datos cuando la web está en Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}

import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";

// Aplica el tema guardado antes de pintar, para que no haya parpadeo.
const aplicarTema = `try{var t=localStorage.getItem("tema");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}`;

export default function Raiz({ lang, children }) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        <Script id="tema-inicial" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: aplicarTema }} />
        {children}
        {/* Estadísticas de visitas de Vercel: sin cookies. Solo envía datos cuando la web está en Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}

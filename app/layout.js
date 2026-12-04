import Script from "next/script";
import "./globals.css";
import { perfil } from "../data/perfil";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const descripcion = `${perfil.titular}. ${perfil.resumen}`;

export const metadata = {
  metadataBase: new URL(base),
  title: `${perfil.nombre} · ${perfil.titular}`,
  description: descripcion,
  openGraph: { title: `${perfil.nombre} · ${perfil.titular}`, description: descripcion, type: "website", locale: "es_ES" },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#141416" },
  ],
};

// Aplica el tema guardado antes de pintar, para que no haya parpadeo.
const aplicarTema = `try{var t=localStorage.getItem("tema");if(t==="claro"||t==="oscuro")document.documentElement.dataset.tema=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <Script id="tema-inicial" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: aplicarTema }} />
        {children}
      </body>
    </html>
  );
}

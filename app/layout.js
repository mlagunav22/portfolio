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

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

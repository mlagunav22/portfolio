import "../globals.css";
import Raiz from "../_componentes/Raiz";
import { perfil } from "../../data/perfil.en";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const titulo = `${perfil.nombre} · ${perfil.titular}`;
const descripcion = `${perfil.titular}. ${perfil.resumen}`;

export const metadata = {
  metadataBase: new URL(base),
  title: titulo,
  description: descripcion,
  alternates: { canonical: "/en", languages: { en: "/en", es: "/" } },
  openGraph: { title: titulo, description: descripcion, type: "website", locale: "en_GB" },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#141416" },
  ],
};

export default function Layout({ children }) {
  return <Raiz lang="en">{children}</Raiz>;
}

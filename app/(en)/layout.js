import "../globals.css";
import Raiz from "../_componentes/Raiz";
import { urlBase } from "../_componentes/sitio";
import { perfil } from "../../data/perfil.en";

const titulo = `${perfil.nombre} · ${perfil.titular}`;
const descripcion = `${perfil.titular}. ${perfil.resumen}`;

export const metadata = {
  metadataBase: new URL(urlBase),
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

import "../globals.css";
import Raiz from "../_componentes/Raiz";
import { urlBase } from "../_componentes/sitio";
import { perfil } from "../../data/perfil";

const titulo = `${perfil.nombre} · ${perfil.titular}`;
const descripcion = `${perfil.titular}. ${perfil.resumen}`;

export const metadata = {
  metadataBase: new URL(urlBase),
  title: titulo,
  description: descripcion,
  alternates: { canonical: "/", languages: { es: "/", en: "/en" } },
  openGraph: { title: titulo, description: descripcion, type: "website", locale: "es_ES" },
};

export const viewport = {
  themeColor: "#050508",
  colorScheme: "dark",
};

export default function Layout({ children }) {
  return <Raiz lang="es">{children}</Raiz>;
}

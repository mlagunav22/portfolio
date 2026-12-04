"use client";

import { useEffect, useRef, useState } from "react";
import Icono from "./Iconos";

// Botón de correo: copia la dirección al portapapeles y avisa con "Copiado".
export default function CorreoCopiable({ email, textos }) {
  const [estado, setEstado] = useState("");
  const temporizador = useRef(null);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const avisar = (msg) => {
    setEstado(msg);
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setEstado(""), 2200);
  };

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(email);
      avisar(textos.copiado);
    } catch {
      // Sin permiso para el portapapeles (o conexión no segura): se abre el programa de correo.
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button type="button" className="icono" onClick={copiar} aria-label={`${textos.copiar}: ${email}`} title={`${textos.copiar}: ${email}`}>
        <Icono nombre="email" />
      </button>
      <span className={estado ? "copiado visible" : "copiado"} role="status" aria-live="polite">{estado}</span>
    </>
  );
}

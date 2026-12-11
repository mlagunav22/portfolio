"use client";

import { useMemo, useState } from "react";
import Carrusel from "./Carrusel";

// Carrusel de proyectos con filtro por etiqueta.
export default function Proyectos({ proyectos, textos }) {
  const [filtro, setFiltro] = useState(null);
  const etiquetas = useMemo(() => [...new Set(proyectos.flatMap((p) => p.etiquetas || []))], [proyectos]);
  const visibles = filtro ? proyectos.filter((p) => (p.etiquetas || []).includes(filtro)) : proyectos;

  return (
    <div data-aparece>
      {etiquetas.length > 1 && (
        <div className="filtros" role="group" aria-label={textos.filtrarPor}>
          <button type="button" className="filtro" aria-pressed={filtro === null} onClick={() => setFiltro(null)}>{textos.todos}</button>
          {etiquetas.map((e) => (
            <button type="button" key={e} className="filtro" aria-pressed={filtro === e} onClick={() => setFiltro(filtro === e ? null : e)}>{e}</button>
          ))}
        </div>
      )}
      <p className="solo-lectores" role="status" aria-live="polite">
        {filtro ? textos.resultado.replace("{n}", visibles.length).replace("{e}", filtro) : ""}
      </p>
      {/* key: al cambiar el filtro, el carrusel vuelve a empezar desde el primero */}
      <Carrusel key={filtro || "todos"} textos={textos.carrusel}>
        {visibles.map((p) => (
          <li key={p.titulo} className="proyecto">
            <div className="cab">
              <h3>
                {/* Toda la tarjeta es clicable: este enlace se estira sobre ella (ver .proyecto h3 a::after) */}
                <a href={p.enlace} rel="noopener noreferrer">{p.titulo} <span aria-hidden="true">↗</span></a>
              </h3>
              {p.estado && <span className="estado">{p.estado}</span>}
            </div>
            {p.descripcion && <p>{p.descripcion}</p>}
            {p.web && (
              <p className="codigo"><a href={p.web} rel="noopener noreferrer">{textos.web} <span aria-hidden="true">↗</span></a></p>
            )}
            {p.etiquetas?.length > 0 && (
              <ul className="etiquetas" aria-label={textos.tecnologias}>
                {p.etiquetas.map((e) => <li key={e}>{e}</li>)}
              </ul>
            )}
          </li>
        ))}
      </Carrusel>
    </div>
  );
}

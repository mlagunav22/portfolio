"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";

// Carrusel horizontal con scroll-snap: se puede arrastrar/deslizar, usar las flechas o los puntos.
export default function Carrusel({ children, textos }) {
  const pista = useRef(null);
  const [activo, setActivo] = useState(0);
  const [limites, setLimites] = useState({ inicio: true, fin: false });
  const items = Children.toArray(children);

  const medir = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    const tarjetas = Array.from(el.children);
    // Tarjeta cuyo borde izquierdo está más cerca del inicio visible.
    let mejor = 0;
    let dist = Infinity;
    tarjetas.forEach((t, i) => {
      const d = Math.abs(t.offsetLeft - el.offsetLeft - el.scrollLeft);
      if (d < dist) { dist = d; mejor = i; }
    });
    const fin = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setActivo(fin ? tarjetas.length - 1 : mejor);
    setLimites({ inicio: el.scrollLeft <= 2, fin });
  }, []);

  useEffect(() => {
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [medir]);

  const ir = (i) => {
    const el = pista.current;
    const t = el?.children[Math.max(0, Math.min(items.length - 1, i))];
    if (!t) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: t.offsetLeft - el.offsetLeft, behavior: suave ? "smooth" : "auto" });
  };

  // Anterior/siguiente según la posición real del scroll (al final, la última tarjeta no llega a alinearse).
  const paso = (dir) => {
    const el = pista.current;
    if (!el) return;
    const pos = Array.from(el.children).map((t) => t.offsetLeft - el.offsetLeft);
    const destino = dir > 0
      ? pos.findIndex((x) => x > el.scrollLeft + 2)
      : pos.map((x) => x < el.scrollLeft - 2).lastIndexOf(true);
    if (destino >= 0) ir(destino);
  };

  return (
    <div className="carrusel" data-aparece role="region" aria-roledescription="carrusel" aria-label={textos.region}>
      <ul
        className="pista"
        ref={pista}
        onScroll={medir}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); paso(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); paso(-1); }
        }}
      >
        {items}
      </ul>
      <div className="controles">
        <div className="puntos">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              className={i === activo ? "punto-c activo" : "punto-c"}
              aria-label={textos.ir.replace("{i}", i + 1).replace("{n}", items.length)}
              aria-current={i === activo ? "true" : undefined}
              onClick={() => ir(i)}
            />
          ))}
        </div>
        <div className="flechas">
          <button type="button" className="flecha" aria-label={textos.anterior} disabled={limites.inicio} onClick={() => paso(-1)}>←</button>
          <button type="button" className="flecha" aria-label={textos.siguiente} disabled={limites.fin} onClick={() => paso(1)}>→</button>
        </div>
      </div>
    </div>
  );
}

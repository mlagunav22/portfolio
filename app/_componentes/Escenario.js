"use client";

import { useEffect, useRef, useState } from "react";

// Portada a pantalla completa: fondo (resplandor, grano y viñeta), lámina holográfica en WebGL y el texto encima.
// El texto siempre está en el HTML normal; la lámina es un añadido. Si WebGL no está disponible (o aún está
// cargando) se ve un póster estático con el mismo nombre y rol.
export default function Escenario({ children, textos }) {
  const raiz = useRef(null);
  const lienzo = useRef(null);
  const hueco = useRef(null);
  const [estado, setEstado] = useState("poster");

  useEffect(() => {
    let lamina = null;
    let cancelado = false;
    (async () => {
      try {
        const { crearLamina } = await import("./lamina/escena");
        if (cancelado) return;
        lamina = crearLamina({
          raiz: raiz.current,
          lienzo: lienzo.current,
          hueco: hueco.current,
          alPerder: () => setEstado("poster"),
        });
        setEstado(lamina ? "listo" : "poster");
      } catch (e) {
        console.warn("No se pudo iniciar la lámina WebGL; se muestra el póster:", e?.message);
        setEstado("poster");
      }
    })();
    return () => {
      cancelado = true;
      lamina?.destruir();
    };
  }, []);

  return (
    <section id="inicio" className="portada" data-estado={estado} ref={raiz}>
      <div className="capas" aria-hidden="true">
        <div className="resplandor" />
        <div className="grano" />
        <div className="vineta" />
      </div>
      <canvas ref={lienzo} className="lienzo" role="img" aria-label={textos.lamina} />
      <div className="portada-in">
        <div className="portada-texto">{children}</div>
        <div className="hueco" ref={hueco}>
          <div className="poster" aria-hidden="true">
            <p className="p-nombre">MARINA</p>
            <p className="p-rol">JIRA + CONFLUENCE</p>
            <p className="p-sello">
              <span>ACP-120</span>
              <span>/</span>
              <span>ACP-620</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

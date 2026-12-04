"use client";

import { useEffect } from "react";

// Marca en el menú de la cabecera la sección que se está viendo (aria-current + clase "activo").
export default function SeccionActiva() {
  useEffect(() => {
    const enlaces = Array.from(document.querySelectorAll('.cabecera nav a[href^="#"]'));
    const secciones = enlaces
      .map((a) => ({ a, el: document.getElementById(a.getAttribute("href").slice(1)) }))
      .filter((x) => x.el);
    if (!secciones.length) return;

    let pendiente = false;
    const calcular = () => {
      pendiente = false;
      const linea = window.innerHeight * 0.35; // la sección cuyo inicio ya pasó esta línea
      const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let actual = null;
      for (const x of secciones) if (x.el.getBoundingClientRect().top <= linea) actual = x;
      if (alFinal) actual = secciones[secciones.length - 1];
      for (const x of secciones) {
        const on = x === actual;
        x.a.classList.toggle("activo", on);
        if (on) x.a.setAttribute("aria-current", "true"); else x.a.removeAttribute("aria-current");
      }
    };
    const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(calcular); } };

    calcular();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);
  return null;
}

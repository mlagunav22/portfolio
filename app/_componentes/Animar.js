"use client";

import { useEffect } from "react";

// Hace aparecer suavemente los elementos con data-aparece al llegar a ellos con el scroll.
// Si el sistema pide menos movimiento, o no hay IntersectionObserver, no se anima nada.
export default function Animar() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const raiz = document.documentElement;
    const els = Array.from(document.querySelectorAll("[data-aparece]"));

    // Lo que ya se ve al cargar se deja como está, para que no parpadee al activar las animaciones.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("visto");
    });
    raiz.classList.add("anim");

    const io = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => { if (!el.classList.contains("visto")) io.observe(el); });

    return () => { io.disconnect(); raiz.classList.remove("anim"); };
  }, []);
  return null;
}

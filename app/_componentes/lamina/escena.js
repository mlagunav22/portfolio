import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  DynamicDrawUsage,
  Mesh,
  PerspectiveCamera,
  Plane,
  Raycaster,
  Scene,
  ShaderMaterial,
  Triangle,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { ALTO, ANCHO, COLS, FILAS, PASO, crearTela } from "./tela";
import { dibujarEstampado } from "./estampado";
import { fragmento, vertice } from "./foil";

const FOV = 32;
const LIMITES = { yaw: 1.0, pitchMin: -0.5, pitchMax: 0.6, zoomMin: 0.55, zoomMax: 1.6 };

// Crea la escena WebGL dentro de `lienzo`. Devuelve { destruir } o null si WebGL no está disponible.
export function crearLamina({ raiz, lienzo, hueco, alPerder }) {
  // Se comprueba WebGL antes de pedirle nada a three, para que un navegador sin WebGL no llene la consola de errores.
  try {
    const prueba = document.createElement("canvas");
    const gl = prueba.getContext("webgl2") || prueba.getContext("webgl");
    if (!gl) return null;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return null;
  }
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return null;
  }
  if (!renderer.getContext()) return null;
  renderer.setClearColor(0x000000, 0);

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducido = mq.matches;

  // ---------- Tela y geometría ----------
  const tela = crearTela();
  const geometria = new BufferGeometry();
  const posiciones = new BufferAttribute(tela.pos, 3);
  posiciones.setUsage(DynamicDrawUsage);
  const normales = new BufferAttribute(new Float32Array(tela.n * 3), 3);
  normales.setUsage(DynamicDrawUsage);
  const uvs = new Float32Array(tela.n * 2);
  const indices = [];
  for (let j = 0; j < FILAS; j++) {
    for (let i = 0; i < COLS; i++) {
      const p = j * COLS + i;
      uvs[p * 2] = i / (COLS - 1);
      uvs[p * 2 + 1] = 1 - j / (FILAS - 1);
      if (i < COLS - 1 && j < FILAS - 1) {
        indices.push(p, p + COLS, p + 1, p + 1, p + COLS, p + COLS + 1);
      }
    }
  }
  geometria.setAttribute("position", posiciones);
  geometria.setAttribute("normal", normales);
  geometria.setAttribute("uv", new BufferAttribute(uvs, 2));
  geometria.setIndex(indices);

  const estampado = new CanvasTexture(dibujarEstampado(document.createElement("canvas")));
  estampado.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const material = new ShaderMaterial({
    vertexShader: vertice,
    fragmentShader: fragmento,
    side: DoubleSide,
    uniforms: { uEstampado: { value: estampado }, uTiempo: { value: 0 }, uMovimiento: { value: reducido ? 0 : 1 } },
  });
  const malla = new Mesh(geometria, material);
  malla.frustumCulled = false;
  const escena = new Scene();
  escena.add(malla);

  function calcularNormales() {
    const p = tela.pos;
    const n = normales.array;
    for (let j = 0; j < FILAS; j++) {
      for (let i = 0; i < COLS; i++) {
        const c = j * COLS + i;
        const l = (i > 0 ? c - 1 : c) * 3;
        const r = (i < COLS - 1 ? c + 1 : c) * 3;
        const u = (j > 0 ? c - COLS : c) * 3;
        const d = (j < FILAS - 1 ? c + COLS : c) * 3;
        const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2]; // hacia la derecha
        const bx = p[d] - p[u], by = p[d + 1] - p[u + 1], bz = p[d + 2] - p[u + 2]; // hacia abajo
        let nx = by * az - bz * ay;
        let ny = bz * ax - bx * az;
        let nz = bx * ay - by * ax;
        const m = Math.hypot(nx, ny, nz) || 1;
        n[c * 3] = nx / m;
        n[c * 3 + 1] = ny / m;
        n[c * 3 + 2] = nz / m;
      }
    }
    normales.needsUpdate = true;
    posiciones.needsUpdate = true;
    geometria.computeBoundingSphere();
  }
  calcularNormales();

  // Centro de la lámina ya caída: hacia ahí mira la cámara.
  const destino = new Vector3();
  {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (let p = 0; p < tela.n; p++) {
      const x = tela.pos[p * 3], y = tela.pos[p * 3 + 1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    destino.set((minX + maxX) / 2, (minY + maxY) / 2, 0);
  }

  // ---------- Cámara ----------
  const camara = new PerspectiveCamera(FOV, 1, 0.1, 60);
  const vista = { yaw: 0.22, pitch: 0.07, zoom: 1, yawV: 0, pitchV: 0 };
  let distBase = 10;

  function colocarCamara(t) {
    const derivaYaw = reducido ? 0 : Math.sin(t * 0.23) * 0.035;
    const derivaPitch = reducido ? 0 : Math.sin(t * 0.17 + 1) * 0.02;
    const d = distBase * vista.zoom;
    const yaw = vista.yaw + derivaYaw;
    const pitch = vista.pitch + derivaPitch;
    camara.position.set(
      destino.x + d * Math.sin(yaw) * Math.cos(pitch),
      destino.y + d * Math.sin(pitch),
      destino.z + d * Math.cos(yaw) * Math.cos(pitch),
    );
    camara.lookAt(destino);
  }

  // La lámina se coloca en el «hueco» que deja el diseño (a la derecha en escritorio, debajo del texto en móvil).
  function ajustar() {
    const caja = raiz.getBoundingClientRect();
    const w = Math.max(1, Math.round(caja.width));
    const h = Math.max(1, Math.round(caja.height));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    let cx = w / 2, cy = h / 2, rw = w, rh = h;
    const r = hueco.getBoundingClientRect();
    if (r.width > 10 && r.height > 10) {
      cx = r.left - caja.left + r.width / 2;
      cy = r.top - caja.top + r.height / 2;
      rw = r.width;
      rh = r.height;
    }
    const pxPorUnidad = Math.min(rh / (ALTO * 1.08), rw / (ANCHO * 1.3));
    distBase = h / (2 * Math.tan((FOV * Math.PI) / 360) * pxPorUnidad);
    camara.setViewOffset(w, h, -(cx - w / 2), -(cy - h / 2), w, h);
    camara.updateProjectionMatrix();
    pedirFotograma();
  }

  // ---------- Interacción ----------
  const rayo = new Raycaster();
  const ndc = new Vector2();
  const plano = new Plane();
  const normalCamara = new Vector3();
  const punto = new Vector3();
  const va = new Vector3(), vb = new Vector3(), vc = new Vector3(), bari = new Vector3();
  const punteros = new Map();
  let modo = null; // "tela" | "orbita" | "pellizco"
  let pellizco = { dist: 0, zoom: 1 };
  let ultimoToque = null;

  function apuntar(e) {
    const c = lienzo.getBoundingClientRect();
    camara.updateMatrixWorld();
    ndc.set(((e.clientX - c.left) / c.width) * 2 - 1, -((e.clientY - c.top) / c.height) * 2 + 1);
    rayo.setFromCamera(ndc, camara);
  }
  function golpe(e) {
    apuntar(e);
    return rayo.intersectObject(malla, false)[0] || null;
  }
  function cursor(valor) {
    lienzo.style.cursor = valor;
  }

  function alBajar(e) {
    lienzo.setPointerCapture?.(e.pointerId);
    punteros.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now() });
    if (punteros.size === 2) {
      tela.soltar();
      const [p, q] = [...punteros.values()];
      pellizco = { dist: Math.hypot(p.x - q.x, p.y - q.y) || 1, zoom: vista.zoom };
      modo = "pellizco";
      cursor("");
      return;
    }
    if (punteros.size > 2) return;
    const h = golpe(e);
    if (h && h.face) {
      modo = "tela";
      punto.copy(h.point);
      camara.getWorldDirection(normalCamara);
      plano.setFromNormalAndCoplanarPoint(normalCamara, punto);
      const [a, b, c] = [h.face.a, h.face.b, h.face.c];
      tela.agarrar([{ i: a }, { i: b }, { i: c }], punto);
      cursor("grabbing");
    } else {
      modo = "orbita";
      vista.yawV = 0;
      vista.pitchV = 0;
    }
    pedirFotograma();
  }

  function alMover(e) {
    const p = punteros.get(e.pointerId);
    if (!p) {
      if (e.pointerType === "mouse") cursor(golpe(e) ? "grab" : "");
      return;
    }
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    p.x = e.clientX;
    p.y = e.clientY;
    if (modo === "tela") {
      apuntar(e);
      camara.getWorldDirection(normalCamara);
      plano.setFromNormalAndCoplanarPoint(normalCamara, punto);
      if (rayo.ray.intersectPlane(plano, bari)) tela.mover(bari.x, bari.y, bari.z);
    } else if (modo === "orbita") {
      vista.yawV = -dx * 0.006;
      vista.pitchV = dy * 0.004;
      vista.yaw += vista.yawV;
      vista.pitch += vista.pitchV;
      limitarVista();
    } else if (modo === "pellizco" && punteros.size === 2) {
      const [a, b] = [...punteros.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      vista.zoom = limitar(pellizco.zoom * (pellizco.dist / d), LIMITES.zoomMin, LIMITES.zoomMax);
    }
    pedirFotograma();
  }

  function alSubir(e) {
    const p = punteros.get(e.pointerId);
    punteros.delete(e.pointerId);
    if (lienzo.hasPointerCapture?.(e.pointerId)) lienzo.releasePointerCapture(e.pointerId);
    if (modo === "tela") {
      tela.soltar();
      cursor(e.pointerType === "mouse" ? "grab" : "");
    }
    if (punteros.size === 0) {
      // Doble toque / doble clic: reinicia la forma.
      const ahora = performance.now();
      const corto = p && ahora - p.t0 < 320 && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 10;
      if (modo !== "pellizco" && corto) {
        if (ultimoToque && ahora - ultimoToque.t < 380 && Math.hypot(e.clientX - ultimoToque.x, e.clientY - ultimoToque.y) < 40) {
          tela.reiniciar();
          ultimoToque = null;
        } else {
          ultimoToque = { t: ahora, x: e.clientX, y: e.clientY };
        }
      } else {
        ultimoToque = null;
      }
      modo = null;
    } else if (punteros.size === 1) {
      modo = null; // al soltar un dedo del pellizco no se agarra nada por sorpresa
    }
    pedirFotograma();
  }

  function alSalir() {
    if (!modo) cursor("");
  }

  // La rueda acerca/aleja solo sobre la lámina (o con Ctrl, como el pellizco del trackpad): así la página sigue pudiendo desplazarse.
  function alRodar(e) {
    if (!(e.ctrlKey || e.metaKey) && !golpe(e)) return;
    e.preventDefault();
    vista.zoom = limitar(vista.zoom * Math.exp(e.deltaY * 0.0015), LIMITES.zoomMin, LIMITES.zoomMax);
    pedirFotograma();
  }

  const limitar = (v, a, b) => Math.min(b, Math.max(a, v));
  function limitarVista() {
    vista.yaw = limitar(vista.yaw, -LIMITES.yaw, LIMITES.yaw);
    vista.pitch = limitar(vista.pitch, LIMITES.pitchMin, LIMITES.pitchMax);
  }

  lienzo.addEventListener("pointerdown", alBajar);
  lienzo.addEventListener("pointermove", alMover);
  lienzo.addEventListener("pointerup", alSubir);
  lienzo.addEventListener("pointercancel", alSubir);
  lienzo.addEventListener("pointerleave", alSalir);
  lienzo.addEventListener("wheel", alRodar, { passive: false });

  // ---------- Bucle ----------
  let raf = 0;
  let ultimo = 0;
  let acumulado = 0;
  let t = 0;
  let visible = true;
  let destruida = false;

  function dibujar() {
    colocarCamara(t);
    material.uniforms.uTiempo.value = t;
    renderer.render(escena, camara);
  }

  function bucle(ahora) {
    raf = requestAnimationFrame(bucle);
    const dt = Math.min((ahora - ultimo) / 1000, 0.1);
    ultimo = ahora;
    acumulado = Math.min(acumulado + dt, PASO * 3); // como mucho 3 pasos por fotograma
    let movimiento = 0;
    while (acumulado >= PASO) {
      movimiento = Math.max(movimiento, tela.paso(t, reducido ? 0 : 1));
      t += PASO;
      acumulado -= PASO;
    }
    if (modo !== "orbita") {
      // Al soltar tras girar la vista, sigue un poco con la inercia.
      vista.yaw += vista.yawV;
      vista.pitch += vista.pitchV;
      vista.yawV *= 0.92;
      vista.pitchV *= 0.92;
      limitarVista();
    }
    calcularNormales();
    dibujar();
    // Con «reducir movimiento» la lámina se duerme cuando se queda quieta y se despierta al tocarla.
    if (reducido && !modo && !tela.agarrada && movimiento < 2e-5 && Math.abs(vista.yawV) + Math.abs(vista.pitchV) < 1e-4) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function pedirFotograma() {
    if (raf || destruida || !visible || document.hidden) return;
    ultimo = performance.now();
    acumulado = 0;
    raf = requestAnimationFrame(bucle);
  }
  function pausar() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  const alCambiarVisibilidad = () => (document.hidden ? pausar() : pedirFotograma());
  document.addEventListener("visibilitychange", alCambiarVisibilidad);
  const observadorVisible = new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting;
    if (visible) pedirFotograma();
    else pausar();
  });
  observadorVisible.observe(raiz);
  const observadorTamano = new ResizeObserver(ajustar);
  observadorTamano.observe(raiz);
  observadorTamano.observe(hueco);
  const alCambiarMovimiento = () => {
    reducido = mq.matches;
    material.uniforms.uMovimiento.value = reducido ? 0 : 1;
    pedirFotograma();
  };
  mq.addEventListener?.("change", alCambiarMovimiento);
  const alPerderContexto = (e) => {
    e.preventDefault();
    destruir();
    alPerder?.();
  };
  lienzo.addEventListener("webglcontextlost", alPerderContexto);

  function destruir() {
    if (destruida) return;
    destruida = true;
    pausar();
    document.removeEventListener("visibilitychange", alCambiarVisibilidad);
    observadorVisible.disconnect();
    observadorTamano.disconnect();
    mq.removeEventListener?.("change", alCambiarMovimiento);
    lienzo.removeEventListener("pointerdown", alBajar);
    lienzo.removeEventListener("pointermove", alMover);
    lienzo.removeEventListener("pointerup", alSubir);
    lienzo.removeEventListener("pointercancel", alSubir);
    lienzo.removeEventListener("pointerleave", alSalir);
    lienzo.removeEventListener("wheel", alRodar);
    lienzo.removeEventListener("webglcontextlost", alPerderContexto);
    cursor("");
    geometria.dispose();
    material.dispose();
    estampado.dispose();
    renderer.dispose();
  }

  ajustar();
  dibujar(); // primer fotograma: la lámina ya está caída y drapeada
  return { destruir };
}

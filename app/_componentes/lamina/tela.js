// Simulación de la tela (integración de Verlet con restricciones de distancia). No depende de three:
// solo mueve partículas; la escena las dibuja. Unidades arbitrarias: la lámina mide ANCHO × ALTO.

export const COLS = 23;
export const FILAS = 31;
export const ANCHO = 3;
export const ALTO = 4;
export const PASO = 1 / 60; // paso fijo de simulación (60 Hz)

const GRAVEDAD = -5.5;
const AMORTIGUACION = 0.991;
const ITERACIONES = 7;
// La tela cuelga de unos puntos más juntos que su ancho real: sobra tela y por eso se pliega (drapea).
const COMPRESION = 0.74;

// Pseudoaleatorio determinista: la lámina cae igual en cada carga.
function semilla(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function crearTela() {
  const n = COLS * FILAS;
  const pos = new Float32Array(n * 3);
  const prev = new Float32Array(n * 3);
  const reposo = new Float32Array(n * 3);
  const inv = new Float32Array(n).fill(1);
  const sx = ANCHO / (COLS - 1);
  const sy = ALTO / (FILAS - 1);
  const idx = (i, j) => j * COLS + i;

  // Restricciones: [a, b, longitud, rigidez]
  const A = [];
  const B = [];
  const L = [];
  const K = [];
  const unir = (a, b, largo, rigidez) => {
    A.push(a);
    B.push(b);
    L.push(largo);
    K.push(rigidez);
  };
  const diagonal = Math.hypot(sx, sy);
  for (let j = 0; j < FILAS; j++) {
    for (let i = 0; i < COLS; i++) {
      if (i + 1 < COLS) unir(idx(i, j), idx(i + 1, j), sx, 1);
      if (j + 1 < FILAS) unir(idx(i, j), idx(i, j + 1), sy, 1);
      if (i + 1 < COLS && j + 1 < FILAS) {
        unir(idx(i, j), idx(i + 1, j + 1), diagonal, 0.7);
        unir(idx(i + 1, j), idx(i, j + 1), diagonal, 0.7);
      }
      // «Flexión»: da cuerpo de papel foil, no de pañuelo.
      if (i + 2 < COLS) unir(idx(i, j), idx(i + 2, j), 2 * sx, 0.12);
      if (j + 2 < FILAS) unir(idx(i, j), idx(i, j + 2), 2 * sy, 0.12);
    }
  }
  const total = A.length;
  const ca = Uint32Array.from(A);
  const cb = Uint32Array.from(B);
  const cl = Float32Array.from(L);
  const ck = Float32Array.from(K);

  // Puntos de sujeción: una de cada tres partículas del borde superior.
  for (let i = 0; i < COLS; i++) if (i % 3 === 0 || i === COLS - 1) inv[idx(i, 0)] = 0;

  function colocar() {
    for (let j = 0; j < FILAS; j++) {
      for (let i = 0; i < COLS; i++) {
        const k = idx(i, j) * 3;
        const u = i / (COLS - 1) - 0.5;
        // Un poco de onda en z para decidir hacia dónde se pliega y que las arrugas no sean simétricas.
        pos[k] = u * ANCHO * COMPRESION;
        pos[k + 1] = ALTO / 2 - j * sy * 0.97;
        pos[k + 2] = Math.sin(i * 1.05 + 0.6) * 0.32 * (0.35 + j / FILAS) + (semilla(i * 31 + j) - 0.5) * 0.08;
        prev[k] = pos[k];
        prev[k + 1] = pos[k + 1];
        prev[k + 2] = pos[k + 2];
      }
    }
  }

  // Agarre: partículas que siguen a un punto objetivo mientras se arrastra.
  let agarradas = [];
  let objetivo = [0, 0, 0];

  function paso(t = 0, viento = 0) {
    const dt2 = PASO * PASO;
    let mayor = 0;
    for (let p = 0; p < n; p++) {
      if (inv[p] === 0) continue;
      const k = p * 3;
      const i = p % COLS;
      const j = (p / COLS) | 0;
      const x = pos[k];
      const y = pos[k + 1];
      const z = pos[k + 2];
      const ráfaga = Math.sin(t * 0.9 + i * 0.55 + j * 0.31) * 0.6 + Math.sin(t * 0.47 + j * 0.74 - i * 0.2) * 0.4;
      const ax = viento * Math.sin(t * 0.37 + j * 0.5) * 0.12;
      const az = viento * (0.18 + ráfaga * 0.34) * (0.3 + j / FILAS);
      const vx = (x - prev[k]) * AMORTIGUACION;
      const vy = (y - prev[k + 1]) * AMORTIGUACION;
      const vz = (z - prev[k + 2]) * AMORTIGUACION;
      prev[k] = x;
      prev[k + 1] = y;
      prev[k + 2] = z;
      pos[k] = x + vx + ax * dt2;
      pos[k + 1] = y + vy + GRAVEDAD * dt2;
      pos[k + 2] = z + vz + az * dt2;
      const v = Math.abs(vx) + Math.abs(vy) + Math.abs(vz);
      if (v > mayor) mayor = v;
    }

    for (let it = 0; it < ITERACIONES; it++) {
      // La mano mueve las partículas agarradas hacia el objetivo; la tela las sigue por las restricciones.
      for (const g of agarradas) {
        const k = g.i * 3;
        pos[k] += (objetivo[0] + g.ox - pos[k]) * 0.16;
        pos[k + 1] += (objetivo[1] + g.oy - pos[k + 1]) * 0.16;
        pos[k + 2] += (objetivo[2] + g.oz - pos[k + 2]) * 0.16;
      }
      for (let c = 0; c < total; c++) {
        const a = ca[c];
        const b = cb[c];
        const wa = inv[a];
        const wb = inv[b];
        const w = wa + wb;
        if (w === 0) continue;
        const ka = a * 3;
        const kb = b * 3;
        const dx = pos[kb] - pos[ka];
        const dy = pos[kb + 1] - pos[ka + 1];
        const dz = pos[kb + 2] - pos[ka + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
        const f = ((d - cl[c]) / d) * ck[c] / w;
        pos[ka] += dx * f * wa;
        pos[ka + 1] += dy * f * wa;
        pos[ka + 2] += dz * f * wa;
        pos[kb] -= dx * f * wb;
        pos[kb + 1] -= dy * f * wb;
        pos[kb + 2] -= dz * f * wb;
      }
    }

    // Límites de seguridad: la lámina nunca sale volando fuera de la escena.
    for (let p = 0; p < n; p++) {
      const k = p * 3;
      if (pos[k] > 5) pos[k] = 5;
      else if (pos[k] < -5) pos[k] = -5;
      if (pos[k + 1] > 5) pos[k + 1] = 5;
      else if (pos[k + 1] < -7) pos[k + 1] = -7;
      if (pos[k + 2] > 3) pos[k + 2] = 3;
      else if (pos[k + 2] < -3) pos[k + 2] = -3;
    }
    return mayor;
  }

  function asentar(pasos) {
    for (let s = 0; s < pasos; s++) paso(0, 0);
    // Sin velocidad: la forma de reposo es la que queda tras caer.
    prev.set(pos);
    reposo.set(pos);
  }

  colocar();
  asentar(260);

  return {
    n,
    pos,
    cols: COLS,
    filas: FILAS,
    paso,
    // Vuelve a la forma de reposo con un pequeño balanceo, para que se note el reinicio.
    reiniciar() {
      agarradas = [];
      pos.set(reposo);
      prev.set(reposo);
      for (let p = 0; p < n; p++) {
        if (inv[p] === 0) continue;
        prev[p * 3 + 2] += (semilla(p) - 0.5) * 0.05;
      }
    },
    agarrar(lista, punto) {
      objetivo = [punto.x, punto.y, punto.z];
      // Los puntos de sujeción del borde superior no se pueden arrancar.
      agarradas = lista.filter(({ i }) => inv[i] !== 0).map(({ i }) => {
        const k = i * 3;
        return { i, ox: pos[k] - punto.x, oy: pos[k + 1] - punto.y, oz: pos[k + 2] - punto.z };
      });
    },
    mover(x, y, z) {
      objetivo = [x, y, z];
    },
    soltar() {
      agarradas = [];
    },
    get agarrada() {
      return agarradas.length > 0;
    },
  };
}

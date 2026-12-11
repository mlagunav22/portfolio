// Material del foil holográfico. Todo el color depende del ángulo entre la cámara y la superficie:
// reflejos de arcoíris suaves (violeta, azul, rosa, naranja; sin verde), borde fresnel y destellos al mirar de frente.

export const vertice = /* glsl */ `
  varying vec3 vN;
  varying vec3 vP;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vP = wp.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const fragmento = /* glsl */ `
  precision highp float;
  uniform sampler2D uEstampado;
  uniform float uTiempo;
  uniform float uMovimiento;
  varying vec3 vN;
  varying vec3 vP;
  varying vec2 vUv;

  const vec3 LAMINA = vec3(0.1176, 0.1373, 0.1843); // #1e232f
  const vec3 TINTA1 = vec3(0.1098, 0.0392, 0.2039); // #1c0a34
  const vec3 TINTA2 = vec3(0.3608, 0.1490, 0.1647); // #5c262a
  const vec3 TINTA3 = vec3(0.5804, 0.1098, 0.3216); // #941c52
  const vec3 SELLO  = vec3(0.4863, 0.7373, 0.3294); // #7cbc54

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float ruido(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // Arcoíris recortado a violeta → azul → lila → rosa → naranja → orquídea (sin verdes).
  vec3 arcoiris(float t) {
    float x = fract(t) * 6.0;
    float f = smoothstep(0.0, 1.0, fract(x));
    int i = int(floor(x));
    vec3 a; vec3 b;
    if (i == 0)      { a = vec3(0.42, 0.30, 0.95); b = vec3(0.25, 0.55, 1.00); }
    else if (i == 1) { a = vec3(0.25, 0.55, 1.00); b = vec3(0.72, 0.45, 1.00); }
    else if (i == 2) { a = vec3(0.72, 0.45, 1.00); b = vec3(1.00, 0.35, 0.65); }
    else if (i == 3) { a = vec3(1.00, 0.35, 0.65); b = vec3(1.00, 0.62, 0.38); }
    else if (i == 4) { a = vec3(1.00, 0.62, 0.38); b = vec3(0.80, 0.40, 0.85); }
    else             { a = vec3(0.80, 0.40, 0.85); b = vec3(0.42, 0.30, 0.95); }
    return mix(a, b, f);
  }

  void main() {
    vec3 N = normalize(vN);
    if (!gl_FrontFacing) N = -N;
    vec3 V = normalize(cameraPosition - vP);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, 2.4);

    // Tintas: manchas grandes y suaves sobre la lámina.
    float n1 = ruido(vUv * vec2(2.2, 3.0) + vec2(1.7, 0.3));
    float n2 = ruido(vUv * vec2(3.5, 2.4) + vec2(8.2, 4.1));
    float n3 = ruido(vUv * vec2(1.6, 2.0) + vec2(3.3, 9.1));
    vec3 base = mix(LAMINA, TINTA1, smoothstep(0.25, 0.8, n1) * 0.9);
    base = mix(base, TINTA2, smoothstep(0.45, 0.85, n2) * 0.6);
    base = mix(base, TINTA3, smoothstep(0.55, 0.95, n3) * 0.55);

    vec3 L1 = normalize(vec3(-0.45, 0.65, 0.62));
    vec3 L2 = normalize(vec3(0.7, 0.2, 0.5));
    float dif = 0.7 + 0.6 * max(dot(N, L1), 0.0) + 0.25 * max(dot(N, L2), 0.0);
    vec3 col = base * dif;

    // Iridiscencia: el tono cambia con el ángulo de vista y deriva muy despacio.
    float t = (1.0 - ndv) * 1.35 + dot(N, vec3(0.35, 0.8, 0.25)) * 0.4 + vUv.y * 0.18 + n1 * 0.25 + uTiempo * 0.004 * uMovimiento;
    vec3 film = arcoiris(t);
    col += film * (0.1 + 0.62 * fres);

    // Brillo especular y borde fresnel luminoso.
    float espec = pow(max(dot(N, normalize(L1 + V)), 0.0), 64.0) * 0.9 + pow(max(dot(N, normalize(L2 + V)), 0.0), 36.0) * 0.35;
    col += film * espec * 1.3 + vec3(1.0, 0.96, 1.0) * espec * 0.22;
    col += vec3(0.62, 0.52, 0.98) * pow(1.0 - ndv, 4.0) * 0.55;
    float borde = 1.0 - smoothstep(0.0, 0.018, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
    col += arcoiris(t + 0.2) * borde * 0.5;

    // Destellos: solo cuando la lámina mira de frente a la cámara.
    vec2 celda = floor(vUv * vec2(120.0, 160.0));
    vec2 local = fract(vUv * vec2(120.0, 160.0)) - 0.5;
    float h = hash(celda);
    float titileo = 0.5 + 0.5 * sin(uTiempo * 2.2 * uMovimiento + h * 40.0);
    float punto = smoothstep(0.34, 0.0, length(local + (vec2(hash(celda + 3.1), hash(celda + 7.7)) - 0.5) * 0.4));
    col += vec3(0.95, 0.9, 1.0) * step(0.9935, h) * punto * titileo * smoothstep(0.86, 1.0, ndv) * 0.95;

    // Estampado en foil (texto) y sello verde.
    vec4 m = texture2D(uEstampado, vUv);
    vec3 foil = arcoiris(t * 1.7 + 0.12) * 0.85 + vec3(0.32);
    foil *= 0.78 + 0.55 * espec + 0.45 * fres;
    col = mix(col, foil, clamp(m.r, 0.0, 1.0) * 0.94);
    vec3 sello = SELLO * (0.62 + 0.45 * dif) + film * 0.12 + vec3(1.0) * espec * 0.5;
    col = mix(col, sello, clamp(m.g, 0.0, 1.0) * 0.96);

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

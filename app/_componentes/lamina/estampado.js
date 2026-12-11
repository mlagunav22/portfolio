// Textura del estampado: lo que va «impreso en foil» sobre la lámina. Se dibuja con Courier New / monospace
// (fuentes del sistema, nunca web). Canal rojo = texto en foil; canal verde = sello verde.

export const TEXTO_NOMBRE = "MARINA";
export const TEXTO_ROL = "JIRA + CONFLUENCE";
export const TEXTO_SELLO = ["ACP-120", "ACP-620"];
const FUENTE = '"Courier New", Courier, "Liberation Mono", "DejaVu Sans Mono", monospace';

function espaciado(ctx, texto, cx, y, separacion) {
  const ancho = [...texto].reduce((s, c) => s + ctx.measureText(c).width + separacion, -separacion);
  let x = cx - ancho / 2;
  for (const c of texto) {
    ctx.fillText(c, x, y);
    x += ctx.measureText(c).width + separacion;
  }
}

export function dibujarEstampado(lienzo) {
  const w = 1024;
  const h = 1366; // 3:4, igual que la lámina
  lienzo.width = w;
  lienzo.height = h;
  const ctx = lienzo.getContext("2d");
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  // Nombre y rol (canal rojo)
  ctx.fillStyle = "#ff0000";
  ctx.font = `bold 170px ${FUENTE}`;
  espaciado(ctx, TEXTO_NOMBRE, w / 2, h * 0.36, 14);
  ctx.font = `bold 58px ${FUENTE}`;
  espaciado(ctx, TEXTO_ROL, w / 2, h * 0.445, 6);
  ctx.fillRect(w * 0.18, h * 0.395, w * 0.64, 6);

  // Sello (canal verde): doble aro con las dos acreditaciones
  const cx = w * 0.5;
  const cy = h * 0.69;
  const r = 190;
  ctx.strokeStyle = "#00ff00";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#00ff00";
  ctx.font = `bold 56px ${FUENTE}`;
  espaciado(ctx, TEXTO_SELLO[0], cx, cy - 66, 2);
  espaciado(ctx, "/", cx, cy, 0);
  espaciado(ctx, TEXTO_SELLO[1], cx, cy + 66, 2);
  return lienzo;
}

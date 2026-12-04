// Dirección pública de la web. En Vercel se toma sola; con un dominio propio puedes fijarla con la variable SITE_URL.
export const urlBase = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/$/, "");

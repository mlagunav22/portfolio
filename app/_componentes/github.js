// Proyectos reales: se leen de los repositorios PÚBLICOS de tu GitHub (nombre, descripción, lenguaje, temas y fecha).
// No se inventa nada: si un repositorio no tiene descripción, la tarjeta sale sin ella.
// La página se vuelve a generar cada hora, así que un repositorio nuevo aparece solo.

const API = process.env.GITHUB_API || "https://api.github.com";

// Sin repetidos aunque cambien las mayúsculas (JavaScript / javascript).
const unicas = (lista) => lista.filter(Boolean).filter((e, i, a) => a.findIndex((x) => x.toLowerCase() === e.toLowerCase()) === i);

const embellecer = (nombre) => nombre.replace(/[-_]+/g, " ").trim();

export async function proyectosDeGithub({ usuario, max = 6, ocultar = [], fijar = [] }, { idioma = "es", actualizado = "{fecha}" } = {}) {
  if (!usuario) return [];
  try {
    const pedir = (token) =>
      fetch(`${API}/users/${usuario}/repos?per_page=100&sort=pushed&type=owner`, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": `portfolio-${usuario}`,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        next: { revalidate: 3600 },
      });
    // GITHUB_TOKEN es opcional (sube el límite de peticiones). Si el token no vale, se reintenta sin él.
    let res = await pedir(process.env.GITHUB_TOKEN);
    if (res.status === 401 && process.env.GITHUB_TOKEN) res = await pedir();
    if (!res.ok) throw new Error(`GitHub respondió ${res.status}`);
    const repos = await res.json();

    const fuera = new Set([usuario, ...ocultar].map((n) => n.toLowerCase()));
    const orden = fijar.map((n) => n.toLowerCase());
    const locale = idioma === "en" ? "en-GB" : "es-ES";

    return repos
      .filter((r) => !r.fork && !r.archived && !r.private && !fuera.has(r.name.toLowerCase()))
      .sort((a, b) => {
        const ia = orden.indexOf(a.name.toLowerCase());
        const ib = orden.indexOf(b.name.toLowerCase());
        if (ia !== -1 || ib !== -1) return (ia === -1 ? 1e6 : ia) - (ib === -1 ? 1e6 : ib);
        return new Date(b.pushed_at) - new Date(a.pushed_at);
      })
      .slice(0, max)
      .map((r) => ({
        titulo: embellecer(r.name),
        estado: actualizado.replace("{fecha}", new Date(r.pushed_at).toLocaleDateString(locale, { month: "short", year: "numeric" })),
        descripcion: r.description || "",
        etiquetas: unicas([r.language, ...(r.topics || [])]).slice(0, 5),
        enlace: r.homepage?.startsWith("http") ? r.homepage : r.html_url,
        repo: r.html_url,
      }));
  } catch (e) {
    console.warn("No se pudieron leer los proyectos de GitHub:", e.message);
    return [];
  }
}

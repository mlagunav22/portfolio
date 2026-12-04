# Portfolio

Portfolio personal hecho con [Next.js](https://nextjs.org). Una sola página, sin dependencias extra, con tema claro/oscuro (automático o con botón), versión en español e inglés y animaciones suaves que respetan «reducir movimiento».

## Cambiar el contenido

Todo el texto está en **`data/perfil.js`** (español): nombre, resumen, sobre mí, proyectos, experiencia, certificaciones y contacto.
La versión en inglés (`/en`) está en **`data/perfil.en.js`**; el nombre, la foto y el contacto se comparten, así que solo se cambian en `perfil.js`.
Los **proyectos** no se escriben a mano: salen solos de tus repositorios públicos de GitHub (se actualizan cada hora). Para que una tarjeta quede bien, rellena en GitHub la descripción y los temas del repositorio. Lo que se muestra se ajusta en `github` (`max`, `ocultar`, `fijar`) dentro de `data/perfil.js`; los repositorios privados, los forks y los archivados no salen.
Lo que dejes vacío no se muestra (por ejemplo, si no pones `email`, no sale el botón «Escríbeme»).

Para enlazar un proyecto, pon su URL en `enlace` (solo cuando sea público).
Los colores están al principio de `app/globals.css`.

## Probarlo en tu ordenador

```powershell
npm install
npm run dev
```

y abre http://localhost:3000.

## Publicarlo en Vercel

1. Sube esta carpeta a un repositorio de GitHub (por ejemplo, `portfolio`).
2. En [vercel.com/new](https://vercel.com/new) elige **Import** sobre ese repositorio. Vercel detecta Next.js solo: no hay que tocar nada.
3. Pulsa **Deploy**. Cada vez que hagas `git push`, se vuelve a publicar.

Para usar tu propio dominio: Settings → Domains en el proyecto de Vercel.

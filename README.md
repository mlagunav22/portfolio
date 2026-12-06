# Portfolio

Portfolio personal de una sola página, hecho con [Next.js](https://nextjs.org) y publicado en [Vercel](https://vercel.com).

## Características

- **Bilingüe:** versión en español (`/`) e inglés (`/en`), enlazadas entre sí.
- **Tema claro y oscuro:** sigue el del sistema y se puede cambiar con un botón.
- **Proyectos desde GitHub:** las tarjetas se generan a partir de los repositorios públicos del perfil y se actualizan cada hora. No se muestran repositorios privados, forks ni archivados.
- **Animaciones suaves** que respetan la preferencia «reducir movimiento».
- **SEO y accesibilidad:** sitemap, `robots`, datos estructurados y etiquetas semánticas.
- **Métricas:** [Vercel Analytics](https://vercel.com/analytics).
- Sin dependencias extra: solo Next.js, React y Vercel Analytics.

## Estructura

```
app/
├── (es)/              Página en español
├── (en)/en/           Página en inglés
├── _componentes/      Secciones y piezas de la interfaz
├── globals.css        Estilos y colores del tema
├── sitemap.js         Mapa del sitio
└── robots.js
data/
├── perfil.js          Contenido en español y datos compartidos
└── perfil.en.js       Textos en inglés
```

## Contenido

Todo el texto vive en `data/perfil.js`: nombre, resumen, sobre mí, experiencia, certificaciones y contacto. Los textos en inglés están en `data/perfil.en.js`; el nombre, la foto y el contacto se comparten y se definen solo en `perfil.js`.

Los campos vacíos no se muestran (por ejemplo, sin `email` no aparece el botón de contacto por correo).

### Proyectos

Los proyectos no se escriben a mano: se leen de la API pública de GitHub. Para que una tarjeta se vea bien, el repositorio necesita descripción y temas (*topics*). Qué se muestra se controla con la clave `github` de `data/perfil.js`:

| Opción | Efecto |
| --- | --- |
| `max` | Número máximo de tarjetas |
| `ocultar` | Repositorios que no deben aparecer |
| `fijar` | Repositorios que van siempre primero |

Para enlazar un proyecto con una demo, se indica su URL en `enlace` (solo si es pública).

### Colores

Las variables de color están al principio de `app/globals.css`.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:3000
npm run build    # compilación de producción
npm start        # sirve la compilación
```

## Despliegue

El proyecto se despliega en Vercel importando el repositorio: Vercel detecta Next.js y no necesita configuración. Cada `push` a la rama principal publica una nueva versión, y las demás ramas generan una vista previa.

Un dominio propio se añade en *Settings → Domains* del proyecto de Vercel.

# Portfolio

Mi portfolio personal: una sola página con quién soy, mi experiencia, mis certificaciones y mis proyectos, en español e inglés.

Hecho con [Next.js](https://nextjs.org) y [React](https://react.dev). La única librería extra es [three.js](https://threejs.org), solo para la lámina de la portada.

## Qué incluye

- Versión en español (`/`) e inglés (`/en`)
- Tema oscuro y portada a pantalla completa con una lámina holográfica en WebGL: se agarra y se tira de ella, arrastrando fuera gira la vista, se hace zoom con pellizco o rueda y con doble toque recupera su forma. Si el navegador no tiene WebGL se ve un póster con el mismo texto
- Proyectos que se leen directamente de mis repositorios públicos de GitHub (se actualizan cada hora). Cada tarjeta lleva a su repositorio. Si GitHub falla, tarda más de 6 segundos o no devuelve nada, se muestran seis de respaldo (`github.respaldo` en `data/perfil.js`)
- Animaciones suaves que respetan la opción «reducir movimiento»
- Accesible y optimizado para buscadores

## Estructura

```
app/        Páginas, componentes y estilos
app/_componentes/lamina/   Lámina de la portada (tela, estampado y shader)
data/       Textos del portfolio (español e inglés)
```

## Ejecutarlo en local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Se abre en <http://localhost:3000>.

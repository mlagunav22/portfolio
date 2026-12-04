// Aquí está TODO el contenido del portfolio. Edita este archivo y la web se actualiza sola.
// Lo que dejes vacío ("" o []) simplemente no se muestra.

// Textos de la interfaz (botones, títulos de sección…). Los de la versión en inglés están en data/perfil.en.js.
export const textos = {
  idioma: "es",
  saltar: "Saltar al contenido",
  secciones: "Secciones",
  saludo: "Hola, soy",
  fotoDe: "Foto de",
  escribeme: "Escríbeme",
  verProyectos: "Ver proyectos",
  navProyectos: "Proyectos",
  navExperiencia: "Experiencia",
  navContacto: "Contacto",
  sobreMi: "Sobre mí",
  proyectos: "Proyectos",
  experiencia: "Experiencia",
  saber: "Lo que sé",
  certificaciones: "Certificaciones y acreditaciones",
  contacto: "Contacto",
  hablamos: "¿Hablamos? Aquí me encuentras:",
  copiar: "Copiar correo",
  copiado: "¡Copiado!",
  todos: "Todos",
  filtrarPor: "Filtrar proyectos por etiqueta",
  resultado: "{n} proyecto(s) con la etiqueta {e}",
  arriba: "Volver arriba",
  correo: "Correo",
  tecnologias: "Tecnologías",
  carrusel: { region: "Carrusel de proyectos", anterior: "Proyecto anterior", siguiente: "Proyecto siguiente", ir: "Ir al proyecto {i} de {n}" },
  tema: { claro: "Cambiar a modo claro", oscuro: "Cambiar a modo oscuro" },
  // Botón para cambiar de idioma: texto corto, a dónde lleva y su descripción.
  otroIdioma: { texto: "EN", href: "/en", lang: "en", etiqueta: "EN · Read this page in English" },
};

// nombre, foto y contacto son comunes a los dos idiomas; titular, resumen y ubicación cambian en data/perfil.en.js.
export const perfil = {
  nombre: "Marina",
  // Foto de perfil: aquí usa la de tu GitHub. Para usar una propia, ponla en la carpeta public/ y escribe "/foto.jpg". Vacío = sin foto.
  foto: "https://github.com/mlagunav22.png?size=320",
  titular: "Soporte y administración de Jira y Confluence",
  resumen:
    "Hago que las herramientas de trabajo funcionen bien y que nadie tenga que pelearse con ellas. Fuera del trabajo construyo apps y juego con electrónica.",
  ubicacion: "Ciudad Real, España",
  // Contacto: rellena los que quieras enseñar.
  email: "marinalaguna2004@gmail.com",
  github: "https://github.com/mlagunav22",
  linkedin: "https://www.linkedin.com/in/marina-laguna-887498278/",
};

export const sobreMi = [
  "Trabajo en soporte de Jira y Confluence para proyectos de clientes de gran tamaño: resuelvo incidencias, ajusto flujos y permisos, y ayudo a los equipos a sacarle partido a las herramientas.",
  "Me gusta entender cómo funciona algo por dentro antes de tocarlo.",
  "En mi tiempo libre programo proyectos propios y aprendo Arduino.",
];

// Experiencia: puesto y empresa arriba, y debajo lo que haces (una frase por línea).
export const experiencia = {
  puesto: "Administradora de Jira y Confluence",
  empresa: "Indra",
  tareas: [
    "Atención de incidencias y peticiones de usuarios sobre Jira y Confluence.",
    "Configuración de proyectos, flujos de trabajo, campos, pantallas y permisos.",
    "Validación y mantenimiento de scripts de ScriptRunner tras actualizaciones, como el paso a Jira 11.",
    "Migraciones y actualizaciones de las herramientas, con revisión de lo que deja de funcionar.",
    "Integraciones de Jira con otras herramientas, como GitLab.",
  ],
};

export const certificaciones = [
  { nombre: "Atlassian ACP-120", tipo: "Examen" },
  { nombre: "Atlassian ACP-620", tipo: "Examen" },
  { nombre: "Teamwork Foundations", tipo: "Acreditación de partner" },
  { nombre: "Service Management", tipo: "Acreditación de partner" },
  { nombre: "Cloud Migration", tipo: "Acreditación de partner" },
];

export const habilidades = [
  { grupo: "Atlassian", cosas: ["Jira", "Confluence", "ScriptRunner", "Jira Service Management", "Migración a Cloud"] },
  { grupo: "Desarrollo", cosas: ["JavaScript", "Kotlin", "Python", "Git y GitHub"] },
  { grupo: "Aprendiendo", cosas: ["Arduino", "ESP32"] },
];

// estado: "En desarrollo" | "En marcha" | "Aprendiendo" … lo que quieras.
// enlace: pon la URL cuando el proyecto sea público (si no, déjalo vacío).
export const proyectos = [
  {
    titulo: "Bitácora",
    estado: "En desarrollo",
    descripcion:
      "App de notas en local, mezcla de Obsidian y Notion: Markdown con enlaces [[así]], propiedades, tablas y tableros, grafo 3D, lienzo, calendario y tareas con fecha. Las notas son archivos .md normales.",
    etiquetas: ["Python", "JavaScript", "Markdown"],
    enlace: "",
  },
  {
    titulo: "LimpiaSwipe",
    estado: "En desarrollo",
    descripcion:
      "App móvil para limpiar la galería deslizando, estilo Tinder: conserva o descarta fotos con un gesto. Para Android e iOS.",
    etiquetas: ["Móvil", "Android", "iOS"],
    enlace: "",
  },
  {
    titulo: "Publicador de dibujos",
    estado: "En desarrollo",
    descripcion:
      "Automatiza la publicación de mis dibujos en Instagram y Threads desde el ordenador, con los hashtags generados automáticamente.",
    etiquetas: ["Automatización", "Windows"],
    enlace: "",
  },
  {
    titulo: "Integración Jira y GitLab",
    estado: "En marcha",
    descripcion:
      "Un README en GitLab con una tabla de PBIs que se mantiene a partir de Jira, para ver el estado del trabajo sin salir del repositorio.",
    etiquetas: ["Jira", "GitLab"],
    enlace: "",
  },
  {
    titulo: "Mascota virtual",
    estado: "Aprendiendo",
    descripcion:
      "Una mascota virtual con ESP32 y pantalla OLED, hecha con un kit de electrónica. Mi puerta de entrada al hardware.",
    etiquetas: ["Arduino", "ESP32"],
    enlace: "",
  },
];

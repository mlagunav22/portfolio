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
  escribemeGithub: "Escríbeme en GitHub",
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
  actualizado: "Actualizado {fecha}",
  web: "Ver web",
  correo: "Correo",
  tecnologias: "Tecnologías",
  carrusel: { region: "Carrusel de proyectos", anterior: "Proyecto anterior", siguiente: "Proyecto siguiente", ir: "Ir al proyecto {i} de {n}" },
  lamina: "Lámina holográfica interactiva: agárrala y tira de ella, o arrastra fuera de ella para girar la vista.",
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
  // Contacto: rellena los que quieras enseñar (lo que dejes vacío no se muestra).
  email: "",
  github: "https://github.com/mlagunav22",
  linkedin: "",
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
  {
    grupo: "Atlassian y herramientas",
    cosas: ["Jira", "Confluence", "Jira Service Management", "ScriptRunner / Groovy", "Automatización de Jira", "eazyBI", "Tempo", "Jira Plans", "Migración a Cloud"],
  },
  {
    grupo: "Desarrollo",
    cosas: [
      "JavaScript", "TypeScript", "Angular", "Astro", "Laravel", "Node.js", "Java", "PHP", "Kotlin", "Python", "Docker", "Git y GitHub",
      "MariaDB", "MySQL", "Oracle", "MongoDB",
    ],
  },
  { grupo: "Aprendiendo", cosas: ["Arduino", "ESP32"] },
];

// PROYECTOS: salen solos de tus repositorios públicos de GitHub (no hay que escribirlos aquí).
// Para que una tarjeta quede bien, rellena en GitHub la descripción del repositorio («About») y sus temas (topics).
export const github = {
  usuario: "mlagunav22",
  max: 6, // cuántos mostrar, de más a menos reciente
  ocultar: ["portfolio"], // nombres de repositorios que NO quieres enseñar (el de tu perfil, mlagunav22, y los forks ya se saltan solos)
  fijar: [], // nombres que quieres que salgan primero, en este orden, p. ej. ["bitacora_python"]
  // Respaldo: si GitHub falla, tarda o no devuelve nada, se enseñan estos seis (solo nombre y enlace a su repositorio).
  respaldo: [
    { titulo: "hojea", repo: "https://github.com/mlagunav22/hojea" },
    { titulo: "OnyxTunes", repo: "https://github.com/mlagunav22/OnyxTunes" },
    { titulo: "Sonix", repo: "https://github.com/mlagunav22/Sonix" },
    { titulo: "Piedra Papel Tijera", repo: "https://github.com/mlagunav22/Piedra_Papel_Tijera" },
    { titulo: "heartConnect", repo: "https://github.com/mlagunav22/heartConnect" },
    { titulo: "Dioses", repo: "https://github.com/mlagunav22/Dioses" },
  ],
};

// Proyectos extra que no estén en GitHub (opcional). Cada uno: { titulo, estado, descripcion, etiquetas: [], enlace }.
export const proyectos = [];

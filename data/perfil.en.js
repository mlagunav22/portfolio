// English version of the portfolio content. The Spanish original is data/perfil.js:
// name, photo and contact details are shared from there, so edit them only once.
import { perfil as base } from "./perfil";

export const textos = {
  idioma: "en",
  saltar: "Skip to content",
  secciones: "Sections",
  saludo: "Hi, I'm",
  fotoDe: "Photo of",
  escribeme: "Email me",
  verProyectos: "See projects",
  navProyectos: "Projects",
  navExperiencia: "Experience",
  navContacto: "Contact",
  sobreMi: "About me",
  proyectos: "Projects",
  experiencia: "Experience",
  saber: "What I know",
  certificaciones: "Certifications and accreditations",
  contacto: "Contact",
  hablamos: "Let's talk. You can find me here:",
  copiar: "Copy email",
  copiado: "Copied!",
  todos: "All",
  filtrarPor: "Filter projects by tag",
  resultado: "{n} project(s) tagged {e}",
  arriba: "Back to top",
  correo: "Email",
  tecnologias: "Technologies",
  carrusel: { region: "Projects carousel", anterior: "Previous project", siguiente: "Next project", ir: "Go to project {i} of {n}" },
  tema: { claro: "Switch to light mode", oscuro: "Switch to dark mode" },
  otroIdioma: { texto: "ES", href: "/", lang: "es", etiqueta: "ES · Leer esta página en español" },
};

export const perfil = {
  ...base,
  titular: "Jira and Confluence support and administration",
  resumen:
    "I make work tools run smoothly so nobody has to fight with them. Outside work, I build apps and play with electronics.",
  ubicacion: "Ciudad Real, Spain",
};

export const sobreMi = [
  "I work in Jira and Confluence support for large client projects: I resolve incidents, adjust workflows and permissions, and help teams get more out of their tools.",
  "I like to understand how something works on the inside before I touch it.",
  "In my free time I code side projects and I'm learning Arduino.",
];

export const experiencia = {
  puesto: "Jira and Confluence Administrator",
  empresa: "Indra",
  tareas: [
    "Handling user incidents and requests for Jira and Confluence.",
    "Configuring projects, workflows, fields, screens and permissions.",
    "Validating and maintaining ScriptRunner scripts after upgrades, such as the move to Jira 11.",
    "Tool migrations and upgrades, checking what stops working.",
    "Integrating Jira with other tools, such as GitLab.",
  ],
};

export const certificaciones = [
  { nombre: "Atlassian ACP-120", tipo: "Exam" },
  { nombre: "Atlassian ACP-620", tipo: "Exam" },
  { nombre: "Teamwork Foundations", tipo: "Partner accreditation" },
  { nombre: "Service Management", tipo: "Partner accreditation" },
  { nombre: "Cloud Migration", tipo: "Partner accreditation" },
];

export const habilidades = [
  { grupo: "Atlassian", cosas: ["Jira", "Confluence", "ScriptRunner", "Jira Service Management", "Cloud migration"] },
  { grupo: "Development", cosas: ["JavaScript", "Kotlin", "Python", "Git and GitHub"] },
  { grupo: "Learning", cosas: ["Arduino", "ESP32"] },
];

export const proyectos = [
  {
    titulo: "Bitácora",
    estado: "In development",
    descripcion:
      "Local notes app, a mix of Obsidian and Notion: Markdown with [[links]], properties, tables and boards, 3D graph, canvas, calendar and tasks with dates. Notes are plain .md files.",
    etiquetas: ["Python", "JavaScript", "Markdown"],
    enlace: "",
  },
  {
    titulo: "LimpiaSwipe",
    estado: "In development",
    descripcion:
      "Mobile app to clean up your gallery by swiping, Tinder-style: keep or discard photos with one gesture. For Android and iOS.",
    etiquetas: ["Mobile", "Android", "iOS"],
    enlace: "",
  },
  {
    titulo: "Drawing publisher",
    estado: "In development",
    descripcion:
      "Automates publishing my drawings to Instagram and Threads from my computer, with automatically generated hashtags.",
    etiquetas: ["Automation", "Windows"],
    enlace: "",
  },
  {
    titulo: "Jira and GitLab integration",
    estado: "Up and running",
    descripcion:
      "A README in GitLab with a table of PBIs kept up to date from Jira, so you can see the work status without leaving the repository.",
    etiquetas: ["Jira", "GitLab"],
    enlace: "",
  },
  {
    titulo: "Virtual pet",
    estado: "Learning",
    descripcion:
      "A virtual pet built with an ESP32 and an OLED screen, using an electronics kit. My way into hardware.",
    etiquetas: ["Arduino", "ESP32"],
    enlace: "",
  },
];

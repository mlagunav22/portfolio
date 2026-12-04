import Carrusel from "./Carrusel";
import Tema from "./Tema";
import { perfil, sobreMi, experiencia, certificaciones, habilidades, proyectos } from "../data/perfil";

const mostrar = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

// Iconos de contacto (GitHub y Gmail: Simple Icons, CC0; LinkedIn: dibujado a mano).
const ICONOS = {
  github: (
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  ),
  linkedin: (
    <>
      <rect x="1.5" y="1.5" width="21" height="21" rx="4" />
      <g className="recorte">
        <circle cx="7.6" cy="7.7" r="1.5" />
        <rect x="6.3" y="10" width="2.6" height="7.8" />
        <path d="M10.6 10h2.5v1.1c.5-.8 1.4-1.3 2.6-1.3 2.2 0 3.1 1.4 3.1 3.8v4.2h-2.6v-3.8c0-1.1-.4-1.8-1.4-1.8-1.1 0-1.6.8-1.6 1.9v3.7h-2.6z" />
      </g>
    </>
  ),
  email: (
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
  ),
};

function Icono({ nombre }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false">
      {ICONOS[nombre]}
    </svg>
  );
}

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`}>{titulo}</h2>
      {children}
    </section>
  );
}

export default function Inicio() {
  const enlaces = [
    perfil.email && { icono: "email", texto: "Correo", href: `mailto:${perfil.email}` },
    perfil.github && { icono: "github", texto: "GitHub", href: perfil.github },
    perfil.linkedin && { icono: "linkedin", texto: "LinkedIn", href: perfil.linkedin },
  ].filter(Boolean);

  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <header className="cabecera">
        <a className="marca" href="#inicio">{perfil.nombre}</a>
        <div className="acciones">
          <nav aria-label="Secciones">
          {mostrar(proyectos) && <a href="#proyectos">Proyectos</a>}
          {mostrar(experiencia.tareas) && <a href="#experiencia">Experiencia</a>}
          {mostrar(enlaces) && <a href="#contacto">Contacto</a>}
        </nav>
          <Tema />
        </div>
      </header>

      <main id="contenido">
        <section id="inicio" className="portada">
          <p className="etiqueta">{perfil.ubicacion}</p>
          <div className="presentacion">
            {perfil.foto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="foto" src={perfil.foto} alt={`Foto de ${perfil.nombre}`} width="144" height="144" />
            )}
            <h1>Hola, soy {perfil.nombre}.</h1>
          </div>
          <p className="titular suave">{perfil.titular}.</p>
          <p className="resumen">{perfil.resumen}</p>
          {mostrar(enlaces) && (
            <p className="botones">
              {perfil.email ? (
                <a className="boton primario" href={`mailto:${perfil.email}`}>Escríbeme</a>
              ) : (
                <a className="boton primario" href="#proyectos">Ver proyectos</a>
              )}
              {perfil.github && <a className="boton" href={perfil.github} rel="noopener noreferrer">GitHub</a>}
            </p>
          )}
        </section>

        {mostrar(sobreMi) && (
          <Seccion id="sobre-mi" titulo="Sobre mí">
            {sobreMi.map((p) => <p key={p}>{p}</p>)}
          </Seccion>
        )}

        {mostrar(proyectos) && (
          <Seccion id="proyectos" titulo="Proyectos">
            <Carrusel etiqueta="Proyectos">
              {proyectos.map((p) => (
                <li key={p.titulo} className="proyecto">
                  <div className="cab">
                    <h3>
                      {p.enlace ? <a href={p.enlace} rel="noopener noreferrer">{p.titulo} <span aria-hidden="true">↗</span></a> : p.titulo}
                    </h3>
                    {p.estado && <span className="estado">{p.estado}</span>}
                  </div>
                  <p>{p.descripcion}</p>
                  {mostrar(p.etiquetas) && (
                    <ul className="etiquetas" aria-label="Tecnologías">
                      {p.etiquetas.map((e) => <li key={e}>{e}</li>)}
                    </ul>
                  )}
                </li>
              ))}
            </Carrusel>
          </Seccion>
        )}

        {mostrar(experiencia.tareas) && (
          <Seccion id="experiencia" titulo="Experiencia">
            <div className="empleo">
              <h3>{experiencia.puesto}</h3>
              <p className="suave">{experiencia.empresa}</p>
            </div>
            <ul className="tareas-puesto">
              {experiencia.tareas.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </Seccion>
        )}

        {(mostrar(habilidades) || mostrar(certificaciones)) && (
          <Seccion id="saber" titulo="Lo que sé">
            {habilidades.map((g) => (
              <div key={g.grupo} className="grupo">
                <h3>{g.grupo}</h3>
                <ul className="etiquetas">{g.cosas.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            ))}
            {mostrar(certificaciones) && (
              <div className="grupo">
                <h3>Certificaciones y acreditaciones</h3>
                <ul className="certs">
                  {certificaciones.map((c) => (
                    <li key={c.nombre}><strong>{c.nombre}</strong> <span className="suave">{c.tipo}</span></li>
                  ))}
                </ul>
              </div>
            )}
          </Seccion>
        )}

        {mostrar(enlaces) && (
          <Seccion id="contacto" titulo="Contacto">
            <p>¿Hablamos? Aquí me encuentras:</p>
            <ul className="contacto">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a className="icono" href={e.href} rel="noopener noreferrer" aria-label={e.texto} title={e.texto}>
                    <Icono nombre={e.icono} />
                  </a>
                </li>
              ))}
            </ul>
          </Seccion>
        )}
      </main>

      <footer className="pie">
        <p>© {new Date().getFullYear()} {perfil.nombre}</p>
      </footer>
    </>
  );
}

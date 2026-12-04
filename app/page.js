import { perfil, sobreMi, experiencia, certificaciones, habilidades, proyectos } from "../data/perfil";

const mostrar = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));
const limpio = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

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
    perfil.email && { texto: perfil.email, href: `mailto:${perfil.email}` },
    perfil.github && { texto: "GitHub", href: perfil.github },
    perfil.linkedin && { texto: "LinkedIn", href: perfil.linkedin },
  ].filter(Boolean);

  return (
    <>
      <a className="salto" href="#contenido">Saltar al contenido</a>
      <header className="cabecera">
        <a className="marca" href="#inicio">{perfil.nombre}</a>
        <nav aria-label="Secciones">
          {mostrar(proyectos) && <a href="#proyectos">Proyectos</a>}
          {mostrar(experiencia.tareas) && <a href="#experiencia">Experiencia</a>}
          {mostrar(enlaces) && <a href="#contacto">Contacto</a>}
        </nav>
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
            <ul className="lista">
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
            </ul>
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
            <p>¿Hablamos? Estas son las mejores formas de encontrarme:</p>
            <ul className="contacto">
              {enlaces.map((e) => (
                <li key={e.href}><a href={e.href} rel="noopener noreferrer">{e.href.startsWith("mailto:") ? e.texto : `${e.texto} · ${limpio(e.href)}`}</a></li>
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

import Animar from "./Animar";
import CorreoCopiable from "./CorreoCopiable";
import Escenario from "./Escenario";
import Icono from "./Iconos";
import Proyectos from "./Proyectos";
import SeccionActiva from "./SeccionActiva";
import VolverArriba from "./VolverArriba";
import { proyectosDeGithub } from "./github";
import { urlBase } from "./sitio";

const mostrar = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

// Cada bloque con data-aparece se anima al llegar a él; --i escalona los que van seguidos.
const orden = (i) => ({ "--i": Math.min(i, 6) });

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`}>
      <h2 id={`${id}-t`} data-aparece>{titulo}</h2>
      {children}
    </section>
  );
}

export default async function Portfolio({ datos }) {
  const { perfil, textos: t, sobreMi, experiencia, certificaciones, habilidades, github } = datos;
  const proyectos = [...(await proyectosDeGithub(github, { idioma: t.idioma, actualizado: t.actualizado })), ...datos.proyectos];
  const usuarioGithub = perfil.github ? perfil.github.replace(/\/+$/, "").split("/").pop() : "";

  // Datos estructurados (schema.org) para que los buscadores sepan quién es la persona de la página.
  const personaJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: perfil.nombre,
    jobTitle: experiencia.puesto || perfil.titular,
    description: perfil.resumen,
    url: t.idioma === "en" ? `${urlBase}/en` : `${urlBase}/`,
    inLanguage: t.idioma,
    ...(perfil.foto ? { image: perfil.foto } : {}),
    ...(experiencia.empresa ? { worksFor: { "@type": "Organization", name: experiencia.empresa } } : {}),
    sameAs: [perfil.github, perfil.linkedin].filter(Boolean),
    knowsAbout: habilidades.flatMap((g) => g.cosas),
  }).replace(/</g, "\\u003c");
  const enlaces = [
    perfil.email && { icono: "email", texto: t.correo, href: `mailto:${perfil.email}` },
    perfil.github && { icono: "github", texto: "GitHub", href: perfil.github },
    perfil.linkedin && { icono: "linkedin", texto: "LinkedIn", href: perfil.linkedin },
  ].filter(Boolean);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personaJsonLd }} />
      <a className="salto" href="#contenido">{t.saltar}</a>
      <header className="cabecera">
        <a className="marca" href="#inicio">{perfil.nombre}</a>
        <div className="acciones">
          <nav aria-label={t.secciones}>
            {mostrar(proyectos) && <a href="#proyectos">{t.navProyectos}</a>}
            {mostrar(experiencia.tareas) && <a href="#experiencia">{t.navExperiencia}</a>}
            {mostrar(enlaces) && <a href="#contacto">{t.navContacto}</a>}
          </nav>
          <a className="idioma" href={t.otroIdioma.href} hrefLang={t.otroIdioma.lang} lang={t.otroIdioma.lang} aria-label={t.otroIdioma.etiqueta} title={t.otroIdioma.etiqueta}>
            {t.otroIdioma.texto}
          </a>
        </div>
      </header>

      <main id="contenido">
        <Escenario textos={t}>
          <div className="fila-ubicacion">
            {perfil.foto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="foto" src={perfil.foto} alt={`${t.fotoDe} ${perfil.nombre}`} width="64" height="64" decoding="async" />
            )}
            <p className="etiqueta">{perfil.ubicacion}</p>
          </div>
          <h1>{t.saludo} {perfil.nombre}.</h1>
          <p className="titular suave">{perfil.titular}.</p>
          <p className="resumen">{perfil.resumen}</p>
          <p className="botones">
            {mostrar(proyectos) && <a className="boton primario" href="#proyectos">{t.verProyectos}</a>}
            {perfil.email && <a className="boton" href={`mailto:${perfil.email}`}>{t.escribeme}</a>}
            {perfil.github && (
              <a className="boton" href={perfil.github} rel="noopener noreferrer">{perfil.email ? "GitHub" : t.escribemeGithub}</a>
            )}
          </p>
        </Escenario>

        <div className="columna">
        {mostrar(sobreMi) && (
          <Seccion id="sobre-mi" titulo={t.sobreMi}>
            {sobreMi.map((p, i) => <p key={p} data-aparece style={orden(i)}>{p}</p>)}
          </Seccion>
        )}

        {mostrar(proyectos) && (
          <Seccion id="proyectos" titulo={t.proyectos}>
            <Proyectos proyectos={proyectos} textos={t} />
          </Seccion>
        )}

        {mostrar(experiencia.tareas) && (
          <Seccion id="experiencia" titulo={t.experiencia}>
            <div className="empleo" data-aparece>
              <h3>{experiencia.puesto}</h3>
              <p className="suave">{experiencia.empresa}</p>
            </div>
            <ul className="tareas-puesto">
              {experiencia.tareas.map((tarea, i) => <li key={tarea} data-aparece style={orden(i + 1)}>{tarea}</li>)}
            </ul>
          </Seccion>
        )}

        {(mostrar(habilidades) || mostrar(certificaciones)) && (
          <Seccion id="saber" titulo={t.saber}>
            {habilidades.map((g, i) => (
              <div key={g.grupo} className="grupo" data-aparece style={orden(i)}>
                <h3>{g.grupo}</h3>
                <ul className="etiquetas">{g.cosas.map((c) => <li key={c}>{c}</li>)}</ul>
              </div>
            ))}
            {mostrar(certificaciones) && (
              <div className="grupo" data-aparece style={orden(habilidades.length)}>
                <h3>{t.certificaciones}</h3>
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
          <Seccion id="contacto" titulo={t.contacto}>
            <p data-aparece>{t.hablamos}</p>
            <ul className="contacto" data-aparece style={orden(1)}>
              {enlaces.map((e) => (
                <li key={e.href}>
                  {e.icono === "email" ? (
                    <CorreoCopiable email={perfil.email} textos={t} />
                  ) : (
                  <a className={e.icono === "github" && usuarioGithub ? "icono con-texto" : "icono"} href={e.href} rel="noopener noreferrer" aria-label={e.texto} title={e.texto}>
                    <Icono nombre={e.icono} />
                    {e.icono === "github" && usuarioGithub && <span>GitHub {usuarioGithub}</span>}
                  </a>
                  )}
                </li>
              ))}
            </ul>
          </Seccion>
        )}
        </div>
      </main>

      <Animar />
      <SeccionActiva />
      <VolverArriba texto={t.arriba} />

      <footer className="pie">
        <p>© {new Date().getFullYear()} {perfil.nombre}</p>
      </footer>
    </>
  );
}

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import SplitText from './components/SplitText.jsx';
import Threads from './components/Threads.jsx';
import { projects } from './data/projects.js';
import { contact, instagramUrl, whatsappUrl } from './data/contact.js';

const nav = [
  { to: '/proyectos', label: 'Proyectos' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/contacto', label: 'Contacto' },
];

function Brand() {
  return <Link className="brand" to="/" aria-label="RTW, inicio"><img src="/assets/rtw-logo.png" alt="RTW" /></Link>;
}

/** La apertura editorial avanza con el scroll y nunca bloquea la navegación. */
function OpeningScrollSequence() {
  const stageRef = useRef(null);
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setEnabled(!preference.matches);
    preference.addEventListener?.('change', updatePreference);
    return () => preference.removeEventListener?.('change', updatePreference);
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!enabled || !stage) return undefined;
    let frame = 0;

    // Mapea el avance del tramo sticky a propiedades CSS sin re-renderizar React.
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const distance = Math.max(1, stage.offsetHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, -rect.top / distance));
        const reveal = Math.max(0, Math.min(1, (progress - 0.05) / 0.36));
        // El logo permanece centrado y nítido hasta el último tramo, antes de entrar al sitio.
        const fade = Math.max(0, Math.min(1, (progress - 0.94) / 0.06));
        stage.style.setProperty('--logo-reveal', `${reveal * 100}%`);
        stage.style.setProperty('--logo-scale', `${0.82 + reveal * 0.18}`);
        stage.style.setProperty('--logo-opacity', `${1 - fade}`);
        stage.style.setProperty('--dot-scale', `${1 + reveal * 5}`);
        stage.style.setProperty('--dot-opacity', `${1 - Math.min(1, progress / 0.2)}`);
        stage.style.setProperty('--line-progress', `${Math.max(0, Math.min(1, (progress - 0.06) / 0.34))}`);
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [enabled]);

  if (!enabled) return null;
  return <section ref={stageRef} className="opening-scroll" aria-label="Apertura RTW">
    <div className="opening-sticky" aria-hidden="true">
      <div className="opening-artboard">
        <span className="opening-caption opening-caption--top">RTW / ESTUDIO DIGITAL</span>
        <svg className="opening-lines" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path pathLength="1000" d="M-20 205 C170 205 280 220 410 244 S690 275 1020 280" />
          <path pathLength="1000" d="M-20 220 C150 222 275 237 415 263 S690 290 1020 296" />
          <path pathLength="1000" d="M-20 237 C160 240 282 254 423 282 S704 310 1020 313" />
          <path pathLength="1000" d="M-20 253 C172 257 300 274 438 302 S710 328 1020 332" />
          <path pathLength="1000" d="M-20 269 C170 274 300 293 445 320 S710 348 1020 352" />
          <path pathLength="1000" d="M-20 284 C165 291 300 310 447 338 S720 367 1020 372" />
          <path pathLength="1000" d="M-20 300 C165 307 303 328 450 356 S718 388 1020 392" />
          <path pathLength="1000" d="M-20 316 C166 323 302 345 449 374 S715 410 1020 414" />
          <path pathLength="1000" d="M-20 332 C165 340 302 362 446 392 S712 430 1020 435" />
          <path pathLength="1000" d="M-20 348 C160 356 296 380 441 410 S706 452 1020 458" />
        </svg>
        <div className="opening-caption opening-caption--bottom"><span>Diseño con intención</span><span>Desarrollo a medida</span></div>
      </div>
      <span className="opening-dot" />
      <img className="opening-logo" src="/assets/rtw-logo.png" alt="" />
      <span className="opening-hint">Deslizá para entrar <span>↓</span></span>
    </div>
  </section>;
}

function SocialLinks({ compact = false }) {
  const wa = whatsappUrl();
  const ig = instagramUrl();
  return <div className={compact ? 'social-links social-links--compact' : 'social-links'}>
    <a className={`button button--dark${!wa ? ' is-disabled' : ''}`} href={wa || undefined} aria-disabled={!wa} target={wa ? '_blank' : undefined} rel="noreferrer">
      WhatsApp <span aria-hidden="true">↗</span>
    </a>
    <a className={`button button--outline${!ig ? ' is-disabled' : ''}`} href={ig || undefined} aria-disabled={!ig} target={ig ? '_blank' : undefined} rel="noreferrer">
      Instagram <span aria-hidden="true">↗</span>
    </a>
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="header-inner wrap">
      <Brand />
      <button className="menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
        {nav.map(item => <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => isActive ? 'nav-link is-active' : 'nav-link'}>{item.label}</NavLink>)}
        <SocialLinks compact />
      </nav>
    </div>
  </header>;
}

function BrowserPreview({ project, className = '' }) {
  return <div className={`browser-preview ${className}`}>
    {project.url && <div className="browser-bar">
      <span className="browser-dots" aria-hidden="true"><i /><i /><i /></span>
      <span className="browser-url">{project.url.replace('https://', '')}</span>
      <a className="browser-open" href={project.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${project.titulo} en otra pestaña`}>↗</a>
    </div>}
    {project.video ? (
      <video
        aria-label={`Video de ${project.titulo}`}
        controls
        playsInline
        preload="none"
        poster={project.imagen}
        src={project.video}
      />
    ) : (
      <img src={project.imagen} alt={`Captura del sitio ${project.titulo}`} loading="lazy" />
    )}
  </div>;
}

function ProjectCard({ project, index = 0 }) {
  return <article data-reveal style={{ '--reveal-delay': `${Math.min(index * 90, 270)}ms` }} className={`project-card project-card--${index % 2 ? 'wide' : 'standard'}`}>
    <div className="project-image-link">
      <BrowserPreview project={project} className={project.url ? '' : 'browser-preview--capture'} />
    </div>
    <div className="project-meta">
      <div>
        <p className="project-category">{project.categoria} <span>·</span> {project.rubro}</p>
        <h3>{project.titulo}</h3>
        <p className="project-description">{project.descripcion}</p>
      </div>
      <a className="text-link" href={project.url || project.video || project.imagen} target="_blank" rel="noreferrer">
        {project.url ? 'Ver sitio' : project.video ? 'Abrir video' : 'Ver captura'} <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>;
}

function SectionHeading({ title, note }) {
  return <div className="section-heading" data-reveal>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </div>;
}

function Home() {
  const featured = projects.filter(project => project.destacado).slice(0, 2);
  return <>
    <main>
      <section className="hero wrap">
        <div className="hero-copy" data-reveal>
          <div className="availability"><span className="availability-dot" /> Diseño y desarrollo web</div>
          <h1><SplitText text="Diseño web" tag="span" className="hero-line" textAlign="left" delay={36} duration={0.7} effect="rise" /> <em>a medida.</em></h1>
          <p className="hero-intro">Diseño y desarrollo sitios web y sistemas para negocios y profesionales. Cada proyecto se construye a medida, con una experiencia clara en celular y computadora.</p>
          <SocialLinks />
          <Link to="/proyectos" className="hero-project-link">Explorar proyectos <span aria-hidden="true">↓</span></Link>
        </div>
        <div className="hero-art" data-reveal aria-hidden="true">
          <div className="hero-art-caption">RTW / ESTUDIO DIGITAL</div>
          <div className="hero-art-monogram">RTW</div>
          <div className="hero-art-bottom"><span>Diseño con intención</span><span>Desarrollo a medida</span></div>
          <Threads className="hero-threads" color={[0.17, 0.19, 0.21]} accentColor={[0.3, 0.39, 0.48]} lineCount={24} amplitude={0.55} distance={0.35} thickness={0.28} softness={0.7} speed={0.14} opacity={0.42} angle={-8} />
        </div>
      </section>

      <section className="home-projects wrap" id="proyectos">
        <SectionHeading title="Trabajo seleccionado" note="Sitios reales, hechos para resolver necesidades concretas." />
        <div className="project-grid project-grid--home">
          {featured.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>
        <Link to="/proyectos" className="more-projects">Ver todos los proyectos <span aria-hidden="true">→</span></Link>
      </section>

      <section className="home-services wrap">
        <div className="home-services-copy">
          <SectionHeading title="Una web clara, desde la idea hasta su publicación." note="Diseño, desarrollo y acompañamiento en un mismo proceso." />
          <Link to="/servicios" className="text-link" data-reveal>Conocer servicios <span aria-hidden="true">→</span></Link>
        </div>
        <div className="service-index" data-reveal aria-label="Servicios principales">
          <div><span>01</span><p>Landing pages</p></div>
          <div><span>02</span><p>Tiendas y catálogos</p></div>
          <div><span>03</span><p>Sistemas web</p></div>
        </div>
      </section>
    </main>
    <Footer />
  </>;
}

function ProjectsPage() {
  const categories = useMemo(() => ['Todos', ...new Set(projects.map(project => project.categoria))], []);
  const [active, setActive] = useState('Todos');
  const visible = active === 'Todos' ? projects : projects.filter(project => project.categoria === active);
  return <>
    <main className="page wrap">
      <div className="page-intro" data-reveal>
        <p className="eyebrow">PORTAFOLIO RTW</p>
        <h1>Proyectos con <em>propósito.</em></h1>
        <p>Una selección de sitios y experiencias digitales desarrolladas para negocios reales.</p>
      </div>
      <div className="filter-row" data-reveal role="group" aria-label="Filtrar proyectos">
        {categories.map(category => <button key={category} className={active === category ? 'filter is-active' : 'filter'} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}
      </div>
      <div className="project-grid project-grid--catalog">
        {visible.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
      </div>
    </main>
    <Footer />
  </>;
}

const services = [
  { name: 'Landing page', description: 'Una página directa y bien enfocada para presentar un servicio, producto o propuesta.', details: 'Presentación · Consultas · Adaptación móvil' },
  { name: 'Tienda o catálogo', description: 'Productos organizados en un sitio cómodo de recorrer y sencillo de consultar.', details: 'Catálogo · Categorías · Pedidos online' },
  { name: 'Web institucional', description: 'Un espacio propio para mostrar qué hace tu negocio, cómo trabaja y cómo contactarlo.', details: 'Secciones a medida · Contenido · Contacto' },
  { name: 'Sistemas web', description: 'Herramientas digitales diseñadas para acompañar tareas y procesos del negocio.', details: 'Relevamiento · Diseño funcional · Desarrollo' },
];

function ServicesPage() {
  return <>
    <main className="page wrap">
      <div className="page-intro" data-reveal>
        <p className="eyebrow">SERVICIOS</p>
        <h1>Soluciones para <em>tu negocio.</em></h1>
        <p>El alcance y el presupuesto se definen según lo que necesites construir.</p>
      </div>
      <div className="service-list">
        {services.map((service, i) => <article className="service-row" data-reveal style={{ '--reveal-delay': `${i * 80}ms` }} key={service.name}>
          <span className="service-number">0{i + 1}</span>
          <h2>{service.name}</h2>
          <p>{service.description}</p>
          <span className="service-details">{service.details}</span>
        </article>)}
      </div>
    </main>
    <Footer />
  </>;
}

function ContactPage() {
  const wa = whatsappUrl('Hola, quiero consultar por un proyecto web.');
  const ig = instagramUrl();
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    if (!contact.email) return;
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Consulta web de ${data.get('nombre')}`);
    const body = encodeURIComponent(`Rubro o idea: ${data.get('rubro')}\n\n${data.get('mensaje')}`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return <>
    <main className="page wrap contact-page">
      <div className="page-intro" data-reveal>
        <p className="eyebrow">CONTACTO</p>
        <h1>Contame qué tenés <em>en mente.</em></h1>
        <p>Una primera consulta sirve para entender la idea, conversar opciones y definir los próximos pasos.</p>
      </div>
      <div className="contact-layout">
        <div className="contact-actions">
          <a data-reveal className={`contact-action contact-action--dark${!wa ? ' is-disabled' : ''}`} href={wa || undefined} aria-disabled={!wa} target={wa ? '_blank' : undefined} rel="noreferrer">
            <span><small>CONVERSACIÓN DIRECTA</small><strong>Escribime por WhatsApp</strong></span><b aria-hidden="true">↗</b>
          </a>
          <a data-reveal className={`contact-action${!ig ? ' is-disabled' : ''}`} href={ig || undefined} aria-disabled={!ig} target={ig ? '_blank' : undefined} rel="noreferrer">
            <span><small>REDES</small><strong>Instagram</strong></span><b aria-hidden="true">↗</b>
          </a>
          {!wa && <p className="contact-note">Los enlaces de WhatsApp e Instagram aparecerán acá cuando RTW tenga sus perfiles listos.</p>}
        </div>
        <form className="contact-form" data-reveal onSubmit={submit}>
          <h2>También podés dejar tu consulta</h2>
          <label>Nombre<input name="nombre" autoComplete="name" required placeholder="Cómo te llamás" /></label>
          <label>Rubro o idea<input name="rubro" required placeholder="Qué querés crear" /></label>
          <label>Mensaje<textarea name="mensaje" rows="4" required placeholder="Contame brevemente sobre tu proyecto" /></label>
          <button className="button button--dark" type="submit" disabled={!contact.email}>{sent ? 'Abriendo tu correo…' : 'Preparar consulta'} <span aria-hidden="true">→</span></button>
          {!contact.email && <p className="form-hint">El formulario se activa al configurar un correo en <code>src/data/contact.js</code>.</p>}
        </form>
      </div>
    </main>
    <Footer />
  </>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand"><Brand /><p>Diseño y desarrollo web<br />para ideas que quieren crecer.</p></div>
      <div className="footer-nav"><span>EXPLORAR</span>{nav.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div>
      <div className="footer-cta"><span>¿Tenés una idea?</span><Link to="/contacto" className="text-link">Hablemos del proyecto <b>↗</b></Link></div>
    </div>
    <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} RTW</span><span>Diseño y desarrollo independiente</span><a href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Volver arriba ↑</a></div>
  </footer>;
}

function FloatingWhatsApp() {
  const href = whatsappUrl();
  if (!href) return null;
  return <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label="Escribir a RTW por WhatsApp">WA</a>;
}

export default function App() {
  const location = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [location.pathname]);
  useLayoutEffect(() => {
    const root = document.documentElement;
    const targets = [...document.querySelectorAll('[data-reveal]')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(target => target.classList.add('is-visible'));
      root.classList.remove('rtw-motion-ready');
      return undefined;
    }

    targets.forEach(target => target.classList.remove('is-visible'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
    targets.forEach(target => observer.observe(target));
    root.classList.add('rtw-motion-ready');
    return () => {
      observer.disconnect();
      root.classList.remove('rtw-motion-ready');
    };
  }, [location.pathname]);
  return <div id="top" className="app-shell">
    {location.pathname === '/' && <OpeningScrollSequence />}
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/proyectos" element={<ProjectsPage />} />
      <Route path="/servicios" element={<ServicesPage />} />
      <Route path="/contacto" element={<ContactPage />} />
      <Route path="*" element={<Home />} />
    </Routes>
    <FloatingWhatsApp />
  </div>;
}


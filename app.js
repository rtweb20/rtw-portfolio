// Navegación y vistas del sitio. Los proyectos se mantienen en projects.js.
(() => {
  const projects = window.projects || [];
  const categories = ['Todos', 'Landing', 'Catálogos', 'Webs'];
  let activeCategory = 'Todos';

  // Reemplazá estos valores por los datos reales de la agencia.
  const contact = {
    whatsapp: 'https://wa.me/5491100000000?text=' + encodeURIComponent('Hola, quiero consultar por una página web.'),
    instagram: 'https://instagram.com/surestudio.web'
  };

  const routes = [
    { path: '/', label: 'Inicio' },
    { path: '/proyectos', label: 'Proyectos' },
    { path: '/servicios', label: 'Servicios' },
    { path: '/contacto', label: 'Contacto' }
  ];

  const routeLink = (route, label = route.label, extra = '') => `<a href="${route.path}" data-route="${route.path}" ${extra}>${label}</a>`;

  function header(path) {
    return `
      <header class="site-header">
        ${routeLink(routes[0], '<span class="brand-mark">S</span><span>sur <i>estudio</i></span>', 'class="brand" aria-label="Sur Estudio, inicio"')}
        <button class="menu-toggle" type="button" aria-expanded="false" aria-label="Abrir menú"><span></span><span></span></button>
        <nav class="main-nav" aria-label="Navegación principal">
          ${routes.map(route => routeLink(route, route.label, `class="nav-link" ${path === route.path ? 'aria-current="page"' : ''}`)).join('')}
        </nav>
        <div class="header-social">
          <a class="social-link" href="${contact.instagram}" target="_blank" rel="noreferrer" aria-label="Instagram">Instagram ↗</a>
          <a class="header-whatsapp" href="${contact.whatsapp}" target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
      </header>`;
  }

  function browserPreview(project, index) {
    const host = new URL(project.url).host;
    return `
      <a class="project-preview" href="${project.url}" target="_blank" rel="noreferrer" aria-label="Abrir ${project.titulo} en una pestaña nueva">
        <span class="browser-chrome"><i></i><i></i><i></i><span>${host}</span></span>
        <img src="${project.imagen}" alt="Vista de ${project.titulo}" loading="lazy">
        <span class="preview-index">${String(index + 1).padStart(2, '0')}</span>
      </a>`;
  }

  function projectCard(project, index) {
    return `
      <article class="project-card${project.destacado ? ' featured' : ''}">
        ${browserPreview(project, index)}
        <div class="project-details">
          <div class="project-heading"><h3>${project.titulo}</h3><span class="category-label">${project.categoria}</span></div>
          <p>${project.descripcion}</p>
          <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">Ver sitio <span>↗</span></a>
        </div>
      </article>`;
  }

  function projectGrid(list) {
    return list.length
      ? `<div class="project-grid">${list.map(project => projectCard(project, projects.indexOf(project))).join('')}</div>`
      : `<div class="empty-state"><span>+</span><h3>Más proyectos, pronto.</h3><p>Esta categoría está lista para cuando quieras sumar un nuevo trabajo.</p></div>`;
  }

  function homeView() {
    const featured = projects.filter(project => project.destacado).slice(0, 2);
    return `
      <main class="page home-page">
        <section class="home-intro">
          <div class="intro-copy">
            <p class="eyebrow"><span class="status-dot"></span> Diseño & desarrollo web</p>
            <h1>Tu próximo sitio<br>empieza <em>acá.</em></h1>
            <p class="intro-lede">Diseñamos y desarrollamos páginas web para negocios, marcas y profesionales.</p>
            <div class="intro-actions">
              <a class="button button-dark" href="${contact.whatsapp}" target="_blank" rel="noreferrer">WhatsApp ↗</a>
              <a class="button button-outline" href="${contact.instagram}" target="_blank" rel="noreferrer">Instagram ↗</a>
            </div>
            <a class="text-link" href="/proyectos" data-route="/proyectos">Explorar proyectos <span>→</span></a>
          </div>
          <div class="intro-aside"><span class="aside-index">ESTUDIO WEB <b>01 / 04</b></span><p>Ideas claras.<br><em>Buenas páginas.</em></p><span class="aside-rule"></span><span class="aside-place">Diseño a medida · Argentina</span></div>
        </section>
        <section class="home-projects">
          <div class="section-title-row"><div><p class="eyebrow">Trabajo reciente <span class="eyebrow-index">/ 01</span></p><h2>Proyectos <em>destacados</em></h2></div>${routeLink(routes[1], 'Ver todos los proyectos →', 'class="text-link"')}</div>
          ${projectGrid(featured)}
        </section>
        <section class="home-services"><div><p class="eyebrow">Servicios <span class="eyebrow-index">/ 02</span></p><h2>Una web para<br><em>cada idea.</em></h2></div><p>Landing pages, catálogos online y sitios institucionales, diseñados según lo que tu negocio necesita.</p>${routeLink(routes[2], 'Conocer servicios →', 'class="text-link"')}</section>
      </main>`;
  }

  function projectsView() {
    const visible = activeCategory === 'Todos' ? projects : projects.filter(project => project.categoria === activeCategory);
    return `
      <main class="page inner-page projects-page">
        <section class="page-heading"><p class="eyebrow">Sur Estudio <span class="eyebrow-index">/ 01</span></p><h1>Proyectos <em>hechos web.</em></h1><p>Tiendas y sitios diseñados para que cada negocio tenga un espacio propio en internet.</p></section>
        <div class="filter-bar"><div class="filters" role="group" aria-label="Filtrar por categoría">${categories.map(category => `<button type="button" class="filter-button${activeCategory === category ? ' active' : ''}" data-category="${category}" aria-pressed="${activeCategory === category}">${category}</button>`).join('')}</div><span class="project-count">${String(visible.length).padStart(2, '0')} ${visible.length === 1 ? 'proyecto' : 'proyectos'}</span></div>
        ${projectGrid(visible)}
      </main>`;
  }

  function servicesView() {
    const services = [
      ['01', 'Landing pages', 'Páginas directas para presentar un servicio, lanzar una idea y recibir consultas.'],
      ['02', 'Catálogos online', 'Tiendas con productos organizados, filtros claros y pedidos simples por WhatsApp.'],
      ['03', 'Webs institucionales', 'Sitios para contar quién sos, mostrar lo que hacés y facilitar el contacto.']
    ];
    return `
      <main class="page inner-page services-page">
        <section class="page-heading"><p class="eyebrow">Qué hacemos <span class="eyebrow-index">/ 02</span></p><h1>Servicios <em>web.</em></h1><p>Diseño y desarrollo a medida para que tu negocio tenga una presencia online clara y útil.</p></section>
        <div class="service-list">${services.map(([number, title, description]) => `<article class="service-row"><span class="service-number">${number}</span><h2>${title}</h2><p>${description}</p><span class="service-arrow">↗</span></article>`).join('')}</div>
        <div class="service-cta"><p>¿No sabés cuál te conviene?</p><a class="text-link" href="/contacto" data-route="/contacto">Hablemos de tu proyecto <span>→</span></a></div>
      </main>`;
  }

  function contactView() {
    return `
      <main class="page inner-page contact-page">
        <section class="contact-panel"><div><p class="eyebrow">Contacto <span class="eyebrow-index">/ 03</span></p><h1>Contanos tu<br><em>idea.</em></h1><p class="contact-lede">Escribinos y charlamos sobre la página que necesitás. Te respondemos directamente.</p></div>
          <div class="contact-options"><a class="contact-option" href="${contact.whatsapp}" target="_blank" rel="noreferrer"><span class="contact-symbol">◉</span><span><small>Consulta directa</small><strong>WhatsApp</strong></span><span class="contact-arrow">↗</span></a><a class="contact-option" href="${contact.instagram}" target="_blank" rel="noreferrer"><span class="contact-symbol">◎</span><span><small>Redes y novedades</small><strong>Instagram</strong></span><span class="contact-arrow">↗</span></a></div>
        </section>
      </main>`;
  }

  function footer() {
    return `<footer class="site-footer"><span>© ${new Date().getFullYear()} Sur Estudio</span><span>Diseño & desarrollo web</span><div>${routeLink(routes[1], 'Proyectos')}<a href="${contact.instagram}" target="_blank" rel="noreferrer">Instagram ↗</a></div></footer><a class="floating-whatsapp" href="${contact.whatsapp}" target="_blank" rel="noreferrer" aria-label="Escribinos por WhatsApp">◉</a>`;
  }

  function currentPath() {
    const path = window.location.pathname.replace(/\/+$/, '');
    return routes.some(route => route.path === path) ? path : '/';
  }

  function render() {
    const path = currentPath();
    const content = path === '/proyectos' ? projectsView() : path === '/servicios' ? servicesView() : path === '/contacto' ? contactView() : homeView();
    document.title = `${routes.find(route => route.path === path)?.label || 'Inicio'} — Sur Estudio`;
    document.querySelector('#app').innerHTML = `${header(path)}${content}${footer()}`;
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    const routeAnchor = event.target.closest('[data-route]');
    if (routeAnchor) {
      event.preventDefault();
      const nextPath = routeAnchor.dataset.route;
      if (nextPath !== window.location.pathname) history.pushState({}, '', nextPath);
      activeCategory = 'Todos';
      render();
      return;
    }
    const filter = event.target.closest('[data-category]');
    if (filter) {
      activeCategory = filter.dataset.category;
      render();
      return;
    }
    const menuButton = event.target.closest('.menu-toggle');
    if (menuButton) {
      const nav = document.querySelector('.main-nav');
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    }
  });
  window.addEventListener('popstate', render);
  render();
})();

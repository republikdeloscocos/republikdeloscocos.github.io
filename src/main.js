const slides = [...document.querySelectorAll('.hero-slide')];
const dots = [...document.querySelectorAll('.hero-dots button')];
let currentSlide = 0;
let slideTimer;
let transitionRequest = 0;
const slideDuration = 7000;

async function showSlide(index) {
  window.clearTimeout(slideTimer);
  const nextSlide = (index + slides.length) % slides.length;
  const request = ++transitionRequest;
  const background = slides[nextSlide].querySelector('.hero-background');
  if (background && typeof background.decode === 'function') {
    try { await background.decode(); } catch { /* El navegador puede rechazar decode en archivos locales. */ }
  }
  if (request !== transitionRequest) return;
  currentSlide = nextSlide;
  slides.forEach((slide, i) => {
    slide.classList.toggle('is-active', i === currentSlide);
    slide.setAttribute('aria-hidden', String(i !== currentSlide));
  });
  dots.forEach((dot, i) => dot.classList.toggle('is-active', i === currentSlide));
  slideTimer = window.setTimeout(() => showSlide(currentSlide + 1), slideDuration);
}
document.querySelector('[data-next]').addEventListener('click', () => showSlide(currentSlide + 1));
document.querySelector('[data-prev]').addEventListener('click', () => showSlide(currentSlide - 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
showSlide(0);

const serviceData = [
  { title: 'Branding e Identidad Visual', text: 'Construimos identidades visuales auténticas y coherentes que transmiten la esencia, personalidad y valores de cada marca.', icon: './src/assets/icons/icon-foco.svg', eye: './src/assets/icons/icon-ojos-1.svg' },
  { title: 'Producto Editorial', text: 'Damos forma a ideas e historias a través de composiciones visuales que combinan estética, estructura y comunicación.', icon: './src/assets/icons/icon-papel.svg', eye: './src/assets/icons/icon-ojos-2.svg' },
  { title: 'Contenido para redes sociales', text: 'Creamos contenido visual estratégico que conecta con las audiencias y comunica la personalidad de cada marca en entornos digitales.', icon: './src/assets/icons/icon-megafono.svg', eye: './src/assets/icons/icon-ojos-3.svg' },
  { title: 'Diseño de merchandising', text: 'Objetos que cuentan quién eres. Llevamos tu identidad a piezas útiles, especiales y hechas para quedarse.', icon: './src/assets/icons/icon-clip.svg', eye: './src/assets/icons/icon-ojos-4.svg' },
  { title: 'Fotografía', text: 'Una buena imagen también sabe contar historias. Capturamos momentos, productos y espacios a través de imágenes que transmiten la esencia de cada marca.', icon: './src/assets/icons/icon-camara.svg', eye: './src/assets/icons/icon-ojos-5.svg' },
];
const serviceNodes = [...document.querySelectorAll('.service-node')];
const serviceDetail = document.querySelector('.service-detail');
const wheelEye = document.querySelector('#wheel-eye');
function activateService(index, moveFocus = false) {
  const service = serviceData[index];
  serviceNodes.forEach((item, itemIndex) => {
    const active = itemIndex === index;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  serviceDetail.setAttribute('aria-labelledby', serviceNodes[index].id);
  serviceDetail.querySelector('.detail-number').textContent = `SERVICIO 0${index + 1}`;
  serviceDetail.querySelector('.detail-illustration img').src = service.icon;
  serviceDetail.querySelector('h3').textContent = service.title;
  serviceDetail.querySelector('p').textContent = service.text;
  wheelEye.src = service.eye;
  if (moveFocus) serviceNodes[index].focus();
}
serviceNodes.forEach((node, index) => node.addEventListener('click', () => {
  activateService(index);
}));
serviceNodes.forEach((node, index) => node.addEventListener('keydown', event => {
  let next = index;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % serviceNodes.length;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + serviceNodes.length) % serviceNodes.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = serviceNodes.length - 1;
  else return;
  event.preventDefault();
  activateService(next, true);
}));

const philosophyCopy = [
  {
    lead: '¿Por qué somos Cocos? Porque detrás de una apariencia sencilla puede existir un universo entero de ideas por descubrir.',
    description: 'Ser cocos es ser firmes en nuestra estructura, frescas y creativas en nuestro interior. Somos una mezcla de organización, autenticidad y creatividad que busca romper esquemas y acompañar a marcas que se atreven a ser diferentes.',
  },
  {
    lead: 'Diseñamos con empatía, contamos con autenticidad y conectamos a través de historias.',
    description: 'La empatía, autenticidad, storytelling y calidez son los pilares de nuestra forma de trabajar. Nos permiten comprender cada proyecto desde su esencia y crear relaciones cercanas, honestas y significativas.',
  },
  {
    lead: 'Crear para dar forma a todo aquello que las palabras no alcanzan, convirtiendo nuestro trabajo en una huella que inspire a seguir creando.',
    description: 'Transformamos ideas en experiencias visuales que comunican, conectan y transmiten la esencia de cada proyecto. Buscamos construir un estudio que trascienda lo visual, donde cada proyecto sea una oportunidad para generar conexiones, compartir ideas a través del diseño.',
  },
  {
    lead: 'Toda marca tiene una historia. Nosotros encontramos la manera de contarla.',
    description: 'Nuestra cultura comunicacional nace del storytelling como complemento esencial del diseño. Lo utilizamos para construir narrativas que captan la atención, dan sentido a los mensajes y generan conexiones genuinas entre las personas.',
  },
];
const philosophyTabs = [...document.querySelectorAll('.philosophy-tab')];
const philosophyPanel = document.querySelector('#philosophy-panel');
const philosophyLead = document.querySelector('#philosophy-lead');
const philosophyDescription = document.querySelector('#philosophy-description');
function activatePhilosophyTab(index, moveFocus = false) {
  const content = philosophyCopy[index];
  philosophyTabs.forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  philosophyPanel.setAttribute('aria-labelledby', philosophyTabs[index].id);
  philosophyLead.textContent = content.lead;
  philosophyDescription.textContent = content.description;
  if (moveFocus) philosophyTabs[index].focus();
}
philosophyTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activatePhilosophyTab(index));
  tab.addEventListener('keydown', event => {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % philosophyTabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + philosophyTabs.length) % philosophyTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = philosophyTabs.length - 1;
    else return;
    event.preventDefault();
    activatePhilosophyTab(next, true);
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
  nav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.section-label, .philosophy-grid > *, .services-heading, .service-explorer, .projects-heading, .project-card, .team-heading, .team-card, .contact-inner').forEach(element => {
  element.classList.add('reveal');
  revealObserver.observe(element);
});

const sections = [...document.querySelectorAll('main section[id]')];
const activeObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    nav.querySelectorAll('a[href^="#"]').forEach(link => link.classList.toggle('is-current', link.hash === `#${entry.target.id}`));
  }
}), { rootMargin: '-40% 0px -50% 0px' });
sections.forEach(section => activeObserver.observe(section));

const siteHeader = document.querySelector('.site-header');
const brandLogo = document.querySelector('.brand-logo');
const heroSection = document.querySelector('.hero');
const contactSection = document.querySelector('#contacto');
function syncHeaderContrast() {
  const headerBottom = siteHeader.getBoundingClientRect().bottom;
  const heroVisible = heroSection.getBoundingClientRect().bottom > headerBottom;
  const contactRect = contactSection.getBoundingClientRect();
  const contactVisible = contactRect.top < headerBottom + 120 && contactRect.bottom > 0;
  const useWhite = heroVisible || contactVisible;
  siteHeader.classList.toggle('on-dark', useWhite);
  const desiredLogo = useWhite ? brandLogo.dataset.whiteLogo : brandLogo.dataset.lightLogo;
  if (desiredLogo && brandLogo.getAttribute('src') !== desiredLogo) brandLogo.setAttribute('src', desiredLogo);
}
brandLogo.dataset.whiteLogo = brandLogo.getAttribute('src');
window.addEventListener('scroll', syncHeaderContrast, { passive: true });
window.addEventListener('resize', syncHeaderContrast);
syncHeaderContrast();

const projectLightbox = document.querySelector('.project-lightbox');
const lightboxImage = projectLightbox.querySelector('.lightbox-image');
document.querySelectorAll('.project-card').forEach(card => {
  const image = card.querySelector('img');
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Ampliar imagen: ${image.alt}`);
  const openImage = () => {
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    projectLightbox.showModal();
  };
  card.addEventListener('click', openImage);
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openImage();
    }
  });
});
projectLightbox.querySelector('.lightbox-close').addEventListener('click', () => projectLightbox.close());
projectLightbox.addEventListener('click', event => {
  if (event.target === projectLightbox) projectLightbox.close();
});

document.querySelector('#year').textContent = new Date().getFullYear();

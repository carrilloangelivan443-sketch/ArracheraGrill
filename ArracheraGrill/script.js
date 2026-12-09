
'use strict';

/* =========================================
   ARRACHERA'S GRILL
   Interacciones y animaciones
   ========================================= */

document.documentElement.classList.add('js');


/* =========================================
   ELEMENTOS DEL DOM
   ========================================= */

const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('navigation');

const searchInput = document.getElementById('menu-search');

const filterButtons = document.querySelectorAll('[data-filter]');

const dishCards = document.querySelectorAll('.dish-card');

const emptyMessage = document.getElementById('empty-message');

const yearElement = document.getElementById('year');


/* =========================================
   NORMALIZACIÓN DE TEXTO
   Ignora acentos en las búsquedas.
   ========================================= */

function normalizeText(text) {

  return text
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

}


/* =========================================
   BUSCADOR Y FILTROS
   ========================================= */

let activeCategory = 'todos';


function filterMenu() {

  if (!searchInput || !emptyMessage) return;

  const searchTerm = normalizeText(
    searchInput.value.trim()
  );

  let visibleItems = 0;

  dishCards.forEach((card) => {

    const category = card.dataset.category;

    const searchableText = normalizeText(
      `${card.dataset.search || ''} ${card.textContent}`
    );

    const categoryMatches =
      activeCategory === 'todos' ||
      category === activeCategory;

    const searchMatches =
      searchTerm === '' ||
      searchableText.includes(searchTerm);

    const isVisible = categoryMatches && searchMatches;

    card.hidden = !isVisible;

    if (isVisible) {
      visibleItems++;
    }

  });

  emptyMessage.hidden = visibleItems > 0;

}


/* =========================================
   BOTONES DE CATEGORÍAS
   ========================================= */

filterButtons.forEach((button) => {

  button.addEventListener('click', () => {

    activeCategory = button.dataset.filter;

    filterButtons.forEach((item) => {

      const selected = item === button;

      item.classList.toggle('active', selected);

      item.setAttribute(
        'aria-pressed',
        String(selected)
      );

    });

    filterMenu();

  });

});


/* =========================================
   EVENTO DEL BUSCADOR
   ========================================= */

if (searchInput) {

  searchInput.addEventListener('input', filterMenu);

}


/* =========================================
   NAVEGACIÓN MÓVIL
   ========================================= */

function closeNavigation() {

  if (!menuToggle || !navigation) return;

  menuToggle.setAttribute('aria-expanded', 'false');

  menuToggle.setAttribute(
    'aria-label',
    'Abrir navegación'
  );

  navigation.classList.remove('open');

}


if (menuToggle && navigation) {

  menuToggle.addEventListener('click', () => {

    const currentlyOpen =
      menuToggle.getAttribute('aria-expanded') === 'true';

    const shouldOpen = !currentlyOpen;

    menuToggle.setAttribute(
      'aria-expanded',
      String(shouldOpen)
    );

    menuToggle.setAttribute(
      'aria-label',
      shouldOpen ? 'Cerrar navegación' : 'Abrir navegación'
    );

    navigation.classList.toggle('open', shouldOpen);

  });


  // Cerrar al pulsar un enlace.

  navigation.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', closeNavigation);

  });


  // Cerrar al pulsar fuera.

  document.addEventListener('click', (event) => {

    const clickedInsideNavigation =
      navigation.contains(event.target);

    const clickedToggle =
      menuToggle.contains(event.target);

    if (!clickedInsideNavigation && !clickedToggle) {
      closeNavigation();
    }

  });


  // Cerrar con Escape.

  document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
      closeNavigation();
    }

  });


  // Cerrar si se cambia a escritorio.

  window.addEventListener('resize', () => {

    if (window.innerWidth > 640) {
      closeNavigation();
    }

  });

}


/* =========================================
   ANIMACIONES AL DESPLAZARSE
   ========================================= */

const revealElements = document.querySelectorAll('.reveal');

const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


if (
  'IntersectionObserver' in window &&
  !prefersReducedMotion
) {

  const revealObserver = new IntersectionObserver(

    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          // Deja de observar el elemento después de aparecer.

          observer.unobserve(entry.target);

        }

      });

    },

    {
      threshold: 0.12,
      rootMargin: '0px 0px -25px 0px'
    }

  );


  revealElements.forEach((element) => {

    revealObserver.observe(element);

  });

} else {

  // Alternativa para movimiento reducido
  // o navegadores sin IntersectionObserver.

  revealElements.forEach((element) => {

    element.classList.add('visible');

  });

}


/* =========================================
   MANEJO DE IMÁGENES
   ========================================= */

function handleImageError(image) {

  image.hidden = true;

  const dishContainer = image.closest('.dish-image');

  const heroContainer = image.closest('.hero');

  if (dishContainer) {

    dishContainer.classList.add('image-error');

    dishContainer.dataset.fallback =
      image.alt || 'Fotografía no disponible';

  }

  if (heroContainer) {

    heroContainer.classList.add('image-error');

  }

}


const images = document.querySelectorAll(
  '.hero-image, .dish-image img, .intro-image, .branch-image'
);


images.forEach((image) => {

  image.addEventListener('error', () => {

    handleImageError(image);

  });

  // También detecta imágenes que fallaron antes
  // de que se instalara el evento.

  if (image.complete && image.naturalWidth === 0) {

    handleImageError(image);

  }

});


/* =========================================
   AÑO AUTOMÁTICO
   ========================================= */

if (yearElement) {

  yearElement.textContent = new Date().getFullYear();

}


/* =========================================
   INICIALIZACIÓN
   ========================================= */

filterMenu();

console.log("Arrachera's Grill iniciado correctamente.");


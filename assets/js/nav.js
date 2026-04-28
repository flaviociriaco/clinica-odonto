/**
 * nav.js – Marca o link ativo na navegação
 * conforme a seção visível no viewport.
 */
'use strict';

(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  function setActive(id) {
    navLinks.forEach(link => {
      link.setAttribute('aria-current',
        link.getAttribute('href') === `#${id}` ? 'page' : 'false'
      );
    });
  }

  const observer = new IntersectionObserver(
    entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
    { threshold: 0.4 }
  );

  sections.forEach(sec => observer.observe(sec));
}());

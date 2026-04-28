/**
 * utils.js – Utilitários gerais do site.
 */
'use strict';

/* Ano dinâmico no rodapé */
(function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}());

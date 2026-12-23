/* Carrossel da família CSO (index.html#familia) — incremento progressivo:
   sem este script os quatro slides ficam empilhados e legíveis.
   Navegação: botões anterior/próximo, indicadores, setas do teclado
   (esquerda/direita, Home/End com o carrossel focado) e gesto de arrastar
   na horizontal no toque. Não há avanço automático. */
(function () {
  'use strict';
  var root = document.querySelector('[data-carrossel]');
  if (!root) return;
  var slides = Array.prototype.slice.call(root.querySelectorAll('.cso-slide'));
  if (slides.length < 2) return;
  var dotsWrap = root.querySelector('[data-carrossel-dots]');
  var status = root.querySelector('[data-carrossel-status]');
  var prev = root.querySelector('[data-carrossel-prev]');
  var next = root.querySelector('[data-carrossel-next]');
  var atual = 0;
  var dots = [];

  if (dotsWrap) {
    slides.forEach(function (s, n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cso-dot';
      b.setAttribute('aria-label', 'Ir para a ilustração ' + (n + 1) + ' de ' + slides.length);
      b.addEventListener('click', function () { mostrar(n); });
      dotsWrap.appendChild(b);
      dots.push(b);
    });
  }

  function mostrar(n) {
    atual = (n + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      var ligado = k === atual;
      s.classList.toggle('is-active', ligado);
      s.setAttribute('aria-hidden', ligado ? 'false' : 'true');
    });
    dots.forEach(function (d, k) {
      d.classList.toggle('is-active', k === atual);
      if (k === atual) { d.setAttribute('aria-current', 'true'); } else { d.removeAttribute('aria-current'); }
    });
    if (status) {
      status.textContent = 'Ilustração ' + (atual + 1) + ' de ' + slides.length + ': ' + (slides[atual].getAttribute('data-titulo') || '');
    }
  }

  if (prev) prev.addEventListener('click', function () { mostrar(atual - 1); });
  if (next) next.addEventListener('click', function () { mostrar(atual + 1); });

  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { mostrar(atual - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { mostrar(atual + 1); e.preventDefault(); }
    else if (e.key === 'Home') { mostrar(0); e.preventDefault(); }
    else if (e.key === 'End') { mostrar(slides.length - 1); e.preventDefault(); }
  });

  var x0 = null, y0 = null;
  root.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { x0 = null; return; }
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      mostrar(atual + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  root.classList.add('cso-carrossel-js');
  mostrar(0);
})();

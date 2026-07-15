/* =============================================
   EQUIDADE EM FOCO — carousel.js
   ============================================= */

(function () {
  const carousel = document.getElementById('mainCarousel');
  const items = Array.from(carousel.querySelectorAll('.carousel-item'));
  const indicators = Array.from(document.querySelectorAll('.carousel-indicators .indicator'));

  let current = 0;
  let autoTimer = null;
  const INTERVAL = 5000; // ms entre slides automáticos

  /* ── Ativa o slide pelo índice ── */
  function goToSlide(index) {
    // Normaliza índice (loop)
    const total = items.length;
    index = ((index % total) + total) % total;

    // Atualiza itens
    items[current].classList.remove('active');
    items[index].classList.add('active');

    // Atualiza indicadores
    indicators[current].classList.remove('active');
    indicators[index].classList.add('active');

    current = index;

    // Reinicia o timer ao navegar manualmente
    resetAutoPlay();
  }

  /* ── Avança ou recua um slide ── */
  function moveSlide(direction) {
    goToSlide(current + direction);
  }

  /* ── Autoplay ── */
  function startAutoPlay() {
    autoTimer = setInterval(function () {
      moveSlide(1);
    }, INTERVAL);
  }

  function resetAutoPlay() {
    clearInterval(autoTimer);
    startAutoPlay();
  }

  /* ── Navegação por teclado ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') moveSlide(-1);
    if (e.key === 'ArrowRight') moveSlide(1);
  });

  /* ── Suporte a swipe em touch ── */
  let touchStartX = 0;

  carousel.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  carousel.addEventListener('touchend', function (e) {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 50) {
      moveSlide(delta < 0 ? 1 : -1);
    }
  }, { passive: true });

  /* ── Pausa o autoplay quando o usuário passa o mouse ── */
  carousel.addEventListener('mouseenter', function () { clearInterval(autoTimer); });
  carousel.addEventListener('mouseleave', function () { startAutoPlay(); });

  /* ── Expõe as funções chamadas inline no HTML ── */
  window.moveSlide = moveSlide;
  window.goToSlide = goToSlide;

  /* ── Inicia ── */
  startAutoPlay();
})();


-movimento - lob


  (function () {
    const el = document.getElementById('gini-number');
    let v = 0; const target = 0.53;
    const step = () => {
      v += (target - v) * 0.06;
      if (Math.abs(target - v) < 0.002) { v = target; el.textContent = v.toFixed(3); return; }
      el.textContent = v.toFixed(3);
      requestAnimationFrame(step);
    };
    setTimeout(step, 400);
  })();

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// Counter stats
const counters = document.querySelectorAll('.counter');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const target = parseFloat(e.target.dataset.target);
      const decimals = parseInt(e.target.dataset.decimals);
      let v = 0;
      const step = () => {
        v += (target - v) * 0.08;
        if (Math.abs(target - v) < 0.01) { v = target; e.target.textContent = v.toFixed(decimals); return; }
        e.target.textContent = v.toFixed(decimals);
        requestAnimationFrame(step);
      };
      step();
      cio.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
counters.forEach(c => cio.observe(c));

// Painel comparativo — tab data + bar chart
const datasets = {
  renda: {
    unit: 'renda média (SM)', rows: [
      ['Sudeste', 3.4], ['Sul', 3.1], ['Centro-Oeste', 2.9], ['Nordeste', 1.8], ['Norte', 1.7]
    ]
  },
  raca: {
    unit: 'renda média (R$)', rows: [
      ['Amarela', 3450], ['Branca', 3200], ['Parda', 1850], ['Preta', 1690], ['Indígena', 1420]
    ]
  },
  genero: {
    unit: '% ocupação', rows: [
      ['Homens — formal', 68], ['Homens — informal', 41], ['Mulheres — formal', 54], ['Mulheres — informal', 46], ['Diferença salarial', 20]
    ]
  },
  regiao: {
    unit: 'índice de Gini', rows: [
      ['Norte', 0.56], ['Nordeste', 0.55], ['Centro-Oeste', 0.52], ['Sudeste', 0.51], ['Sul', 0.47]
    ]
  }
};

function renderTab(key) {
  const data = datasets[key];
  const max = Math.max(...data.rows.map(r => r[1]));
  const body = document.getElementById('tabBody');
  body.innerHTML = data.rows.map(([name, val]) => `
      <div class="bar-row">
        <div class="name">${name}</div>
        <div class="bar-track"><div class="bar-fill" data-width="${(val / max * 100).toFixed(1)}"></div></div>
        <div class="val mono">${val}</div>
      </div>
    `).join('');
  requestAnimationFrame(() => {
    body.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.width + '%'; });
  });
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderTab(tab.dataset.tab);
  });
});


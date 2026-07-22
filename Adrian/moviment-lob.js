  // Gini counter in hero card
  (function(){
    const el = document.getElementById('gini-number');
    let v = 0; const target = 0.53;
    const step = () => {
      v += (target - v) * 0.06;
      if (Math.abs(target - v) < 0.002){ v = target; el.textContent = v.toFixed(3); return; }
      el.textContent = v.toFixed(3);
      requestAnimationFrame(step);
    };
    setTimeout(step, 400);
  })();

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('show'); io.unobserve(e.target); } });
  }, { threshold:0.15 });
  revealEls.forEach(el=>io.observe(el));

  // Counter stats
  const counters = document.querySelectorAll('.counter');
  const cio = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const target = parseFloat(e.target.dataset.target);
        const decimals = parseInt(e.target.dataset.decimals);
        let v = 0;
        const step = ()=>{
          v += (target - v) * 0.08;
          if (Math.abs(target - v) < 0.01){ v = target; e.target.textContent = v.toFixed(decimals); return; }
          e.target.textContent = v.toFixed(decimals);
          requestAnimationFrame(step);
        };
        step();
        cio.unobserve(e.target);
      }
    });
  }, { threshold:0.4 });
  counters.forEach(c=>cio.observe(c));

  // Painel comparativo — tab data + bar chart
  const datasets = {
    renda: { unit:'renda média (SM)', rows:[
      ['Sudeste', 3.4], ['Sul', 3.1], ['Centro-Oeste', 2.9], ['Nordeste', 1.8], ['Norte', 1.7]
    ]},
    raca: { unit:'renda média (R$)', rows:[
      ['Amarela', 3450], ['Branca', 3200], ['Parda', 1850], ['Preta', 1690], ['Indígena', 1420]
    ]},
    genero: { unit:'% ocupação', rows:[
      ['Homens — formal', 68], ['Homens — informal', 41], ['Mulheres — formal', 54], ['Mulheres — informal', 46], ['Diferença salarial', 20]
    ]},
    regiao: { unit:'índice de Gini', rows:[
      ['Norte', 0.56], ['Nordeste', 0.55], ['Centro-Oeste', 0.52], ['Sudeste', 0.51], ['Sul', 0.47]
    ]}
  };

  function renderTab(key){
    const data = datasets[key];
    const max = Math.max(...data.rows.map(r=>r[1]));
    const body = document.getElementById('tabBody');
    body.innerHTML = data.rows.map(([name,val])=>`
      <div class="bar-row">
        <div class="name">${name}</div>
        <div class="bar-track"><div class="bar-fill" data-width="${(val/max*100).toFixed(1)}"></div></div>
        <div class="val mono">${val}</div>
      </div>
    `).join('');
    requestAnimationFrame(()=>{
      body.querySelectorAll('.bar-fill').forEach(b=>{ b.style.width = b.dataset.width + '%'; });
    });
  }

  document.querySelectorAll('.tab').forEach(tab=>{
    tab.addEventListener('click', ()=>{
      document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      renderTab(tab.dataset.tab);
    });
  });

  renderTab('renda');
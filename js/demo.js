// Petit menu de démonstration, discret : passer d'un point de vue à l'autre et remettre la démo à zéro.
(function () {
  const ici = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  const vues = [['index', 'Le site vitrine', 'Ce que voit un visiteur'], ['client', 'Côté client', 'Léa et ses billets'], ['etudiant', 'Côté étudiant', 'Clara et ses séances'], ['connexion', 'Connexion', 'Créer un compte, se connecter']];
  const css = `
  .demo-btn{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:60;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px 0 10px;border:0;border-radius:999px;background:rgba(28,10,15,.82);color:#F3D3DA;font:600 12px/1 var(--sans,system-ui);letter-spacing:.02em;cursor:pointer;opacity:.55;transition:opacity .25s,background-color .25s;backdrop-filter:blur(6px)}
  .demo-btn:hover,.demo-btn:focus-visible,.demo-btn[aria-expanded="true"]{opacity:1;background:#1C0A0F}
  .demo-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
  .demo-menu{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(58px + env(safe-area-inset-bottom,0px));z-index:61;width:min(300px,calc(100vw - 28px));padding:8px;border-radius:18px;background:#1C0A0F;color:#fff;box-shadow:0 24px 50px -20px rgba(20,3,8,.8);font-family:var(--sans,system-ui)}
  .demo-menu[hidden]{display:none}
  .demo-menu p{margin:6px 10px 8px;font-size:12px;font-weight:600;color:#E7C2CA}
  .demo-menu a,.demo-menu button{display:grid;gap:1px;width:100%;text-align:left;padding:10px 12px;border:0;border-radius:12px;background:none;color:#fff;text-decoration:none;font:600 15px/1.3 var(--sans,system-ui);cursor:pointer}
  .demo-menu a span,.demo-menu button span{font-weight:500;font-size:12px;color:#E7C2CA}
  .demo-menu a:hover,.demo-menu a:focus-visible,.demo-menu button:hover,.demo-menu button:focus-visible{background:rgba(255,255,255,.1);outline:none}
  .demo-menu a[aria-current="page"]{background:#B71936}
  .demo-menu a:focus-visible,.demo-menu button:focus-visible{box-shadow:0 0 0 2px #fff inset}
  @media (max-width:980px){.demo-btn{padding:0 10px;min-height:32px;font-size:11px}}
  .demo-menu hr{border:0;border-top:1px solid rgba(255,255,255,.14);margin:6px 4px}
  @media (max-width:980px){body[data-role] .demo-btn{bottom:calc(84px + env(safe-area-inset-bottom,0px))}body[data-role] .demo-menu{bottom:calc(128px + env(safe-area-inset-bottom,0px))}}
  @media (prefers-reduced-motion:reduce){.demo-btn{transition:none}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'demo-btn'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'demo-menu');
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>Démo';
  const menu = document.createElement('nav');
  menu.id = 'demo-menu'; menu.className = 'demo-menu'; menu.hidden = true; menu.setAttribute('aria-label', 'Points de vue de la démo');
  menu.innerHTML = '<p>Points de vue de la maquette</p>' + vues.map(([f, t, s]) => `<a href="${f}.html"${f === ici ? ' aria-current="page"' : ''}>${t}<span>${s}</span></a>`).join('') +
    '<hr><button type="button" id="demo-reset">Réinitialiser la démo<span>Remet billets, talons et points à l’état de départ</span></button>';
  const internes = [...document.querySelectorAll('[data-demo]')];
  document.body.append(menu);
  if (!internes.length) document.body.append(btn);
  const declencheurs = internes.length ? internes : [btn];
  declencheurs.forEach(d => { d.setAttribute('aria-expanded', 'false'); d.setAttribute('aria-controls', 'demo-menu'); });
  let courant = declencheurs[0];
  function place(d) { // le menu s'ouvre sous le déclencheur interne, ou au-dessus du bouton flottant
    if (d === btn) { menu.style.top = ''; menu.style.left = ''; return; }
    const r = d.getBoundingClientRect(), w = Math.min(300, innerWidth - 28);
    menu.style.top = Math.round(r.bottom + 8) + 'px'; menu.style.bottom = 'auto';
    menu.style.left = Math.round(Math.max(14, Math.min(r.left, innerWidth - w - 14))) + 'px'; menu.style.right = 'auto';
  }
  const fermer = () => { menu.hidden = true; declencheurs.forEach(d => d.setAttribute('aria-expanded', 'false')); };
  declencheurs.forEach(d => d.addEventListener('click', e => { e.stopPropagation(); const o = menu.hidden || courant !== d; courant = d; fermer(); if (o) { place(d); menu.hidden = false; d.setAttribute('aria-expanded', 'true'); menu.querySelector('a,button').focus(); } }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { fermer(); courant.focus(); } });
  menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget) && !declencheurs.includes(e.relatedTarget)) fermer(); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) fermer(); });
  addEventListener('resize', () => { if (!menu.hidden) place(courant); });
  menu.querySelector('#demo-reset').addEventListener('click', () => {
    if (window.ABE_RESET) window.ABE_RESET(); else { try { sessionStorage.removeItem('abe-demo-v1'); } catch (e) {} }
    location.href = location.pathname;
  });
})();

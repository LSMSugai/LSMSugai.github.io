/* Painel de visitas do curso: lê o resumo diário em dados/visitas.json e desenha o mapa dentro de <div id="visitas">.
   Mostra só totais por país. */
(function () {
  var box = document.getElementById('visitas');
  if (!box || !window.fetch) return;
  var pt = box.getAttribute('data-lang') !== 'en', loc = pt ? 'pt-BR' : 'en-US';
  var CORES = ['#7FA6F0', '#5A86DE', '#3D68BE', '#264A93', '#132D63'];
  var T = pt
    ? { titulo: 'Visitas ao curso pelo mundo', espera: 'O mapa de visitas aparece aqui depois da primeira atualização diária.', visita: 'visita', visitas: 'visitas', desde: 'desde ', dica: 'Passe o mouse ou toque em um país para ver as visitas. ', atualizado: 'Atualizado em ', mapa: 'Mapa-múndi com os países coloridos pelo número de visitas' }
    : { titulo: 'Course visits around the world', espera: 'The visitor map will appear here after the first daily update.', visita: 'visit', visitas: 'visits', desde: 'since ', dica: 'Hover over or tap a country to see its visits. ', atualizado: 'Updated on ', mapa: 'World map with countries colored by number of visits' };
  var estilo = document.createElement('style');
  estilo.textContent = '.visitas{max-width:1080px;margin:0 auto;padding:0 max(5vw,16px) clamp(28px,4.5vw,54px);color:var(--ink,#3a2618)}' +
    '@media(min-width:1200px){.visitas{padding-inline:0}}' +
    '.visitas .visitas__titulo{margin:0 0 10px;padding-top:24px;border-top:1px solid var(--grid,#e7dfd3);font-size:20px}' +
    '.visitas p{margin:0;max-width:none}' +
    '.visitas__numero{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px}' +
    '.visitas__total{font-size:36px;line-height:1.1}' +
    '.visitas__mapa{position:relative;margin:14px 0 8px}' +
    '.visitas__mapa svg{display:block;width:100%;height:auto}' +
    '.visitas__mapa path{fill:#e7dfd3;stroke:var(--bg,#faf7f1);stroke-width:.8;vector-effect:non-scaling-stroke}' +
    '.visitas__mapa path.ativo{stroke:#3a2618;stroke-width:1.5}' +
    '.visitas__dica{position:absolute;z-index:1;padding:4px 10px;border-radius:6px;background:#3a2618;color:#fff;font-size:14px;line-height:1.4;white-space:nowrap;pointer-events:none}' +
    '.visitas__legenda{display:flex;align-items:center;min-height:20px;font-size:14px}' +
    '.visitas__legenda i{width:24px;height:10px;margin-left:2px}' +
    '.visitas__legenda span:first-child{margin-right:6px}' +
    '.visitas__legenda span:last-child{margin-left:8px}' +
    '.visitas .visitas__data{margin-top:10px;font-size:14px;color:var(--mut,#75604f)}' +
    '.visitas [hidden]{display:none!important}';
  document.head.appendChild(estilo);
  box.className = 'visitas';
  box.innerHTML = '<h2 class="visitas__titulo"></h2><p class="visitas__espera"></p><div class="visitas__conteudo" hidden>' +
    '<p class="visitas__numero"><span class="visitas__total"></span><span class="visitas__desde"></span></p>' +
    '<div class="visitas__mapa"><div class="visitas__dica" hidden></div></div>' +
    '<div class="visitas__legenda"></div><p class="visitas__data"></p></div>';
  var q = function (c) { return box.querySelector('.visitas__' + c); };
  q('titulo').textContent = T.titulo;
  q('espera').textContent = T.espera;
  var num = function (n) { return Number(n).toLocaleString(loc); };
  var conta = function (n) { return num(n) + ' ' + (n === 1 ? T.visita : T.visitas); };
  var regioes = null;
  try { regioes = new Intl.DisplayNames([loc], { type: 'region' }); } catch (e) {}
  function nome(id) {
    try { return regioes.of(id); } catch (e) { return id; }
  }
  function data(s, utc) {
    var o = { year: 'numeric', month: 'long', day: 'numeric' };
    if (utc) o.timeZone = 'UTC';
    return new Date(s).toLocaleDateString(loc, o);
  }
  function json(u) {
    return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  /* O commit diário da tarefa automática não republica o site, então o painel lê o arquivo direto do repositório.
     Se não conseguir, usa a cópia publicada com o site. */
  var dados = json('https://raw.githubusercontent.com/LSMSugai/LSMSugai.github.io/master/dados/visitas.json')
    .catch(function () { return json('/dados/visitas.json'); });

  Promise.all([dados, json('mapa.json')]).then(function (r) {
    var d = r[0], m = r[1], NS = 'http://www.w3.org/2000/svg', por = {}, max = 0;
    var paises = (d.paises || []).filter(function (p) { return p.visitas > 0; }).sort(function (a, b) { return b.visitas - a.visitas; });
    paises.forEach(function (p) { por[p.id] = p.visitas; if (/^[A-Z]{2}$/.test(p.id)) max = Math.max(max, p.visitas); });
    var cor = function (v) { return CORES[max < 2 ? 2 : Math.min(4, Math.floor(5 * Math.log(v) / Math.log(max)))]; };

    q('total').textContent = num(d.total);
    q('desde').textContent = (d.total === 1 ? T.visita : T.visitas) + ' ' + T.desde + data(d.desde + 'T00:00:00Z', true);
    q('data').textContent = T.dica + T.atualizado + data(d.atualizado) + '.';

    var svg = document.createElementNS(NS, 'svg'), dica = q('dica'), mapa = q('mapa');
    svg.setAttribute('viewBox', '0 0 ' + m.w + ' ' + m.h);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', T.mapa + ': ' + paises.filter(function (p) { return m.p[p.id]; }).map(function (p) { return nome(p.id) + ', ' + conta(p.visitas); }).join('; '));
    Object.keys(m.p).forEach(function (id) {
      var c = document.createElementNS(NS, 'path');
      c.setAttribute('d', m.p[id]);
      c.setAttribute('data-id', id);
      if (por[id]) c.style.fill = cor(por[id]);
      svg.appendChild(c);
    });
    var ativo = null;
    function marca(c) {
      if (ativo) ativo.classList.remove('ativo');
      ativo = c;
      if (c) { c.classList.add('ativo'); if (c !== svg.lastChild) svg.appendChild(c); }
      else dica.hidden = true;
    }
    function mostra(e) {
      var id = e.target.getAttribute && e.target.getAttribute('data-id');
      if (!id) { marca(null); return; }
      if (e.target !== ativo) marca(e.target);
      dica.textContent = nome(id) + ': ' + conta(por[id] || 0);
      dica.hidden = false;
      var b = mapa.getBoundingClientRect(), l = dica.offsetWidth, x = e.clientX - b.left, y = e.clientY - b.top;
      dica.style.left = Math.max(0, Math.min(b.width - l, x - l / 2)) + 'px';
      dica.style.top = (y < 44 ? y + 18 : y - 38) + 'px';
    }
    svg.addEventListener('pointermove', mostra);
    svg.addEventListener('pointerdown', mostra);
    svg.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') marca(null); });
    mapa.insertBefore(svg, dica);

    if (max > 1) {
      var leg = q('legenda');
      leg.appendChild(document.createElement('span')).textContent = '1';
      CORES.forEach(function (c) { leg.appendChild(document.createElement('i')).style.background = c; });
      leg.appendChild(document.createElement('span')).textContent = conta(max);
    }
    q('conteudo').hidden = false;
    q('espera').hidden = true;
  }).catch(function () {});
})();

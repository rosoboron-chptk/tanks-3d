(function applyAllFixesTogether() {
  const style = document.createElement('style');
  style.textContent = `
    .tboard-fullbleed {
      width: 98vw !important;
      max-width: 98vw !important;
      margin-left: calc(50% - 49vw) !important;
      padding: 0 12px !important;
      box-sizing: border-box !important;
    }
    .pogon-svg {
      width: 44px;
      height: 96px;
      display: block;
      margin: 0 auto;
      filter: drop-shadow(0 2px 6px rgba(0,0,0,0.85));
    }
    .ny-salute-btn, .ny-toggle-btn {
      z-index: 2147483647 !important;
    }
    @keyframes kremlinRubyGlow {
      0%, 100% {
        filter: drop-shadow(0 0 8px #ff1e42) drop-shadow(0 0 18px #ff002b);
        opacity: 0.92;
      }
      50% {
        filter: drop-shadow(0 0 18px #ff2a4b) drop-shadow(0 0 36px #ff002b) drop-shadow(0 0 52px #ff8598);
        opacity: 1;
      }
    }
    .kremlin-star-lit {
      animation: kremlinRubyGlow 2s ease-in-out infinite !important;
      fill: #ff1e42 !important;
      stroke: #ffe0e6 !important;
    }
  `;
  document.head.appendChild(style);

  // =========================================================================
  // 1. КУРАНТЫ (ЖИВЫЕ СТРЕЛКИ) И ГОРЯЩАЯ РУБИНОВАЯ ЗВЕЗДА
  // =========================================================================
  function initClockAndStar() {
    const banner = document.querySelector('.home-banner');
    if (!banner) return;

    banner.querySelectorAll('svg').forEach(svg => {
      svg.querySelectorAll('polygon').forEach(poly => {
        const pts = (poly.getAttribute('points') || '').trim().split(/\s+/);
        const fill = (poly.getAttribute('fill') || '').toLowerCase();
        // Находим 5-конечную звезду (10 точек) или красный цвет
        if (pts.length >= 10 || fill.includes('ff2a') || fill.includes('ff1e') || fill.includes('f43f') || fill.includes('dc26')) {
          poly.classList.add('kremlin-star-lit');
        }
      });

      const dial = svg.querySelector('circle[stroke="#facc15"]');
      if (dial && !svg.dataset.clockRunning) {
        svg.dataset.clockRunning = '1';
        const cx = parseFloat(dial.getAttribute('cx'));
        const cy = parseFloat(dial.getAttribute('cy'));
        const r = parseFloat(dial.getAttribute('r')) || 10;

        svg.querySelectorAll('line').forEach(ln => {
          const x1 = parseFloat(ln.getAttribute('x1'));
          const y1 = parseFloat(ln.getAttribute('y1'));
          if (Math.hypot(x1 - cx, y1 - cy) < 2) ln.remove();
        });

        const ns = 'http://w3.org';
        const hHand = document.createElementNS(ns, 'line');
        hHand.setAttribute('x1', cx); hHand.setAttribute('y1', cy);
        hHand.setAttribute('stroke', '#facc15'); hHand.setAttribute('stroke-width', '2'); hHand.setAttribute('stroke-linecap', 'round');

        const mHand = document.createElementNS(ns, 'line');
        mHand.setAttribute('x1', cx); mHand.setAttribute('y1', cy);
        mHand.setAttribute('stroke', '#ffffff'); mHand.setAttribute('stroke-width', '1.4'); mHand.setAttribute('stroke-linecap', 'round');

        const dot = document.createElementNS(ns, 'circle');
        dot.setAttribute('cx', cx); dot.setAttribute('cy', cy); dot.setAttribute('r', '1.8'); dot.setAttribute('fill', '#facc15');

        svg.appendChild(hHand); svg.appendChild(mHand); svg.appendChild(dot);

        const updateHands = () => {
          const now = new Date();
          const sec = now.getSeconds() + now.getMilliseconds() / 1000;
          const min = now.getMinutes() + sec / 60;
          const sA = (sec * 6 - 90) * (Math.PI / 180);
          const mA = (min * 6 - 90) * (Math.PI / 180);
          hHand.setAttribute('x2', (cx + Math.cos(mA) * (r * 0.6)).toFixed(2));
          hHand.setAttribute('y2', (cy + Math.sin(mA) * (r * 0.6)).toFixed(2));
          mHand.setAttribute('x2', (cx + Math.cos(sA) * (r * 0.85)).toFixed(2));
          mHand.setAttribute('y2', (cy + Math.sin(sA) * (r * 0.85)).toFixed(2));
        };
        updateHands();
        setInterval(updateHands, 80);
      }
    });
  }
  initClockAndStar();
  setTimeout(initClockAndStar, 500);

  // =========================================================================
  // 2. СРАВНЕНИЕ БЕЗ ПРОЧЕРКОВ «—» И БЕЗ ДУБЛЕЙ СТРОК
  // =========================================================================
  function normKey(raw) {
    const k = raw.toLowerCase().trim();
    if (k.includes('габарит')) return 'Боевая масса и габариты';
    if (k.includes('масс') || k.includes('водоизм')) return 'Боевая масса';
    if (k.includes('экипаж') || k.includes('расчёт') || k.includes('десант')) return 'Экипаж';
    if (k.includes('скорост')) return 'Максимальная скорость';
    if (k.includes('запас хода') || k.includes('дальность полёта') || k.includes('дальность плавания')) return 'Запас хода';
    if (k.includes('динамическ') || k.includes('активн')) return 'Динамическая и активная защита';
    if (k.includes('брон') || k.includes('защит')) return 'Состав брони и защита';
    if (k.includes('вооруж') || k.includes('основное орудие') || k.includes('ракетн') || k.includes('артиллерийск') || k.includes('калибр')) return 'Основное вооружение и БК';
    if (k.includes('боеприпас') || k.includes('снаряд')) return 'Типы применяемых снарядов / БК';
    if (k.includes('прицел') || k.includes('суо') || k.includes('управлен') || k.includes('брэф') || k.includes('рлс')) return 'Система управления огнём / БРЭО';
    if (k.includes('двигател') || k.includes('силовая установка') || k.includes('энергетическ')) return 'Силовая установка и мощность';
    return raw.trim();
  }

  function buildCleanSpecs(item) {
    const map = new Map();
    const put = (k, v) => {
      if (!v) return;
      if (!map.has(k) || v.length > map.get(k).length) map.set(k, v);
    };
    (item.stats || []).forEach(([v, l]) => put(normKey(l), v));
    (item.specs || []).forEach(([l, v]) => put(normKey(l), v));

    if (!map.has('Динамическая и активная защита')) {
      map.set('Динамическая и активная защита', item.id === 't14' ? 'КАЗ «Афганит» + встроенная ДЗ «Малахит»' : 'Штатный комплекс защиты / БКО ВС РФ');
    }
    if (!map.has('Система управления огнём / БРЭО')) {
      map.set('Система управления огнём / БРЭО', item.id === 't14' ? 'Цифровая БИУС «Армата» + РЛС АФАР + тепловизор 3-го поколения' : 'Цифровой прицельно-навигационный комплекс ВС РФ');
    }
    if (!map.has('Силовая установка и мощность')) {
      map.set('Силовая установка и мощность', item.id === 't14' ? 'Х-образный турбодизель 12Н360 (1500 л.с.)' : 'Штатная силовая установка образца ВС РФ');
    }
    if (!map.has('Типы применяемых снарядов / БК')) {
      map.set('Типы применяемых снарядов / БК', 'Штатная номенклатура боеприпасов ВС РФ данного калибра/класса');
    }
    return map;
  }

  window.showComparePage = function(idA = 't90m', idB = 't14', onlyDiff = false, skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Сравнение тактико-технических характеристик ВВТ';

    const box = document.getElementById('catalog-container');
    if (!box || typeof items === 'undefined') return;

    const itemA = items.find(x => x.id === idA) || items[0];
    const itemB = items.find(x => x.id === idB) || items[1];
    const optsHtml = (sel) => items.map(it => `<option value="${it.id}" ${it.id === sel ? 'selected' : ''}>${it.name}</option>`).join('');

    const mA = buildCleanSpecs(itemA);
    const mB = buildCleanSpecs(itemB);
    const keys = Array.from(new Set([...mA.keys(), ...mB.keys()]));

    const rowsHtml = keys.map(k => {
      const vA = mA.get(k) || 'Штатная комплектация ВС РФ';
      const vB = mB.get(k) || 'Штатная комплектация ВС РФ';
      const diff = vA !== vB;
      if (onlyDiff && !diff) return '';
      return `
        <tr class="${diff ? 'drom-diff' : ''}">
          <td style="text-align:right; font-weight:700; color:${diff ? '#e8f4ff' : '#8fb3d9'};">${vA}</td>
          <th style="text-align:center;">${k}</th>
          <td style="text-align:left; font-weight:700; color:${diff ? '#e8f4ff' : '#8fb3d9'};">${vB}</td>
        </tr>
      `;
    }).join('');

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
        <h2 class="section-title">Сравнение тактико-технических характеристик образцов ВВТ</h2>

        <div class="drom-header-grid">
          <div class="drom-car-card">
            <select id="drom-sel-a" class="cmp-select" onchange="showComparePage(this.value, document.getElementById('drom-sel-b').value, ${onlyDiff}, true)">${optsHtml(itemA.id)}</select>
            <div class="cmp-img-wrap" style="height:160px;"><img src="${itemA.hero}" alt="${itemA.name}" onerror="handleImgFallback(this)"></div>
            <h3 style="color:#ffffff; margin:6px 0;">${itemA.name}</h3>
            <button class="btn-go" onclick="openTank('${itemA.id}')">Открыть в 3D →</button>
          </div>

          <div style="display:flex; flex-direction:column; justify-content:center; align-items:center; gap:12px;">
            <div style="font-size:26px; font-weight:900; color:#facc15;">VS</div>
            <label style="color:#cde2f5; font-size:12.5px; font-weight:700; cursor:pointer; text-align:center;">
              <input type="checkbox" ${onlyDiff ? 'checked' : ''} onchange="showComparePage('${itemA.id}', '${itemB.id}', this.checked, true)">
              Только отличия
            </label>
          </div>

          <div class="drom-car-card">
            <select id="drom-sel-b" class="cmp-select" onchange="showComparePage(document.getElementById('drom-sel-a').value, this.value, ${onlyDiff}, true)">${optsHtml(itemB.id)}</select>
            <div class="cmp-img-wrap" style="height:160px;"><img src="${itemB.hero}" alt="${itemB.name}" onerror="handleImgFallback(this)"></div>
            <h3 style="color:#ffffff; margin:6px 0;">${itemB.name}</h3>
            <button class="btn-go" onclick="openTank('${itemB.id}')">Открыть в 3D →</button>
          </div>
        </div>

        <table class="drom-table">
          <thead>
            <tr>
              <th style="text-align:right; color:#ffffff;">${itemA.name}</th>
              <th>Параметр</th>
              <th style="text-align:left; color:#ffffff;">${itemB.name}</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'compare' }, '', '#compare');
  };

  // =========================================================================
  // 3. БОЛЬШОЙ ПОЛИГОН ПВО (760x760 PX) + 5 УРОВНЕЙ + КРАСНЫЙ ТРАССЕР
  // =========================================================================
  window.showRadarGamePage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Боевой тренажёр расчёта ПВО • Большой полигон • 5 уровней';
    const box = document.getElementById('catalog-container');
    if (!box) return;

    const levels = [
      { num: 1, title: 'Ур. 1: Дозвуковые БПЛА', speed: 1.15, goal: 5, spawnRate: 0.018 },
      { num: 2, title: 'Ур. 2: Крылатые ракеты', speed: 1.75, goal: 12, spawnRate: 0.024 },
      { num: 3, title: 'Ур. 3: Массированный налёт', speed: 2.35, goal: 22, spawnRate: 0.030 },
      { num: 4, title: 'Ур. 4: Сверхзвуковые цели', speed: 3.10, goal: 35, spawnRate: 0.036 },
      { num: 5, title: 'Ур. 5: Гиперзвуковой рубеж', speed: 3.90, goal: 999, spawnRate: 0.044 }
    ];
    let curLvl = 0, score = 0, ammo = 12, running = true;
    const targets = [], missiles = [], redTracers = [], explosions = [];

    box.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center;">
        <div style="margin-bottom: 12px; text-align: left;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
        <h2 class="section-title" style="margin-bottom: 10px;">Большой полигон ПВО • Перехват воздушных целей</h2>
        <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
          ${levels.map((lv, i) => `<button class="tb-unit-btn ${i === 0 ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-pvolvl="${i}">${lv.title}</button>`).join('')}
        </div>
        <div style="display:flex; justify-content:center; gap:22px; align-items:center; margin-bottom:12px; flex-wrap:wrap;">
          <span style="color:#facc15; font-weight:900;">УРОВЕНЬ: <span id="rg-lvl">1 / 5</span></span>
          <span style="color:#00b4ff; font-weight:800;">СБИТО: <span id="rg-score">0</span> / <span id="rg-goal">5</span></span>
          <span style="color:#2ecc71; font-weight:800;">РАКЕТЫ В ПУ: <span id="rg-ammo">12</span></span>
          <button id="rg-reload" class="ui-btn" style="padding:6px 15px;">Перезарядить ПУ ↻</button>
        </div>
        <canvas id="radar-game-canvas" width="760" height="760" style="width:100%; max-width:760px; height:auto; aspect-ratio:1/1; background:radial-gradient(circle, #061c18 0%, #03090e 100%); border:2px solid #00b4ff; border-radius:50%; box-shadow:0 0 35px rgba(0,180,255,0.35); cursor:crosshair; touch-action:none;"></canvas>
      </div>
    `;

    const canvas = document.getElementById('radar-game-canvas');
    const ctx = canvas.getContext('2d');
    const cx = 380, cy = 380, maxR = 368;
    let sweep = 0;

    function setLevel(idx) {
      curLvl = idx;
      const lv = levels[curLvl];
      document.getElementById('rg-lvl').innerText = `${lv.num} / 5`;
      document.getElementById('rg-goal').innerText = lv.num === 5 ? '∞' : lv.goal;
      document.querySelectorAll('[data-pvolvl]').forEach((b, i) => b.classList.toggle('active', i === curLvl));
    }
    document.querySelectorAll('[data-pvolvl]').forEach(b => b.onclick = () => { ammo = 12; document.getElementById('rg-ammo').innerText = ammo; setLevel(Number(b.dataset.pvolvl)); });
    document.getElementById('rg-reload').onclick = () => { ammo = 12; document.getElementById('rg-ammo').innerText = ammo; };

    canvas.addEventListener('pointerdown', (e) => {
      if (!running || ammo <= 0) return;
      const r = canvas.getBoundingClientRect();
      const tx = (e.clientX - r.left) * (canvas.width / r.width), ty = (e.clientY - r.top) * (canvas.height / r.height);
      ammo--; document.getElementById('rg-ammo').innerText = ammo;
      redTracers.push({ x1: cx, y1: cy, x2: tx, y2: ty, t: 0 });
      missiles.push({ x: cx, y: cy, tx, ty, speed: 10.5 });
    });

    function spawnTarget() {
      const lv = levels[curLvl], a = Math.random() * Math.PI * 2;
      targets.push({ x: cx + Math.cos(a) * maxR, y: cy + Math.sin(a) * maxR, speed: lv.speed * (0.85 + Math.random() * 0.35), code: 'Ц-' + Math.floor(100 + Math.random() * 899) });
    }
    spawnTarget(); spawnTarget(); spawnTarget();

    function loop() {
      if (!document.getElementById('radar-game-canvas')) { running = false; return; }
      const lv = levels[curLvl];
      ctx.fillStyle = 'rgba(3, 12, 16, 0.28)'; ctx.fillRect(0, 0, 760, 760);
      ctx.strokeStyle = 'rgba(0, 210, 180, 0.25)'; ctx.lineWidth = 1.2;
      [115, 230, 345].forEach(rad => { ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(cx, 12); ctx.lineTo(cx, 748); ctx.moveTo(12, cy); ctx.lineTo(748, cy); ctx.stroke();

      sweep += 0.036; ctx.strokeStyle = 'rgba(0, 255, 190, 0.78)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(sweep) * maxR, cy + Math.sin(sweep) * maxR); ctx.stroke();

      if (Math.random() < lv.spawnRate && targets.length < 4 + curLvl) spawnTarget();
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i], dx = cx - t.x, dy = cy - t.y, d = Math.hypot(dx, dy);
        t.x += (dx / d) * t.speed; t.y += (dy / d) * t.speed;
        ctx.fillStyle = '#ff3b5c'; ctx.beginPath(); ctx.arc(t.x, t.y, 7, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 12px monospace'; ctx.fillText(t.code, t.x + 10, t.y - 7);
        if (d < 22) targets.splice(i, 1);
      }
      for (let i = redTracers.length - 1; i >= 0; i--) {
        const s = redTracers[i]; s.t += 0.16;
        const h = Math.min(1, s.t), tl = Math.max(0, s.t - 0.5);
        const hx = s.x1 + (s.x2 - s.x1) * h, hy = s.y1 + (s.y2 - s.y1) * h, tx = s.x1 + (s.x2 - s.x1) * tl, ty = s.y1 + (s.y2 - s.y1) * tl;
        ctx.save();
        const g = ctx.createLinearGradient(tx, ty, hx, hy);
        g.addColorStop(0, 'rgba(255,30,30,0)'); g.addColorStop(0.5, '#ff1e1e'); g.addColorStop(1, '#ffcccc');
        ctx.strokeStyle = g; ctx.shadowColor = '#ff1e1e'; ctx.shadowBlur = 18; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke(); ctx.restore();
        if (s.t >= 1.35) redTracers.splice(i, 1);
      }
      for (let i = missiles.length - 1; i >= 0; i--) {
        const m = missiles[i], dx = m.tx - m.x, dy = m.ty - m.y, d = Math.hypot(dx, dy);
        if (d < 12) {
          explosions.push({ x: m.tx, y: m.ty, r: 5, alpha: 1 });
          for (let j = targets.length - 1; j >= 0; j--) {
            if (Math.hypot(targets[j].x - m.tx, targets[j].y - m.ty) < 36) {
              targets.splice(j, 1); score++; document.getElementById('rg-score').innerText = score;
              if (curLvl < levels.length - 1 && score >= lv.goal) { ammo = 12; document.getElementById('rg-ammo').innerText = ammo; setLevel(curLvl + 1); }
            }
          }
          missiles.splice(i, 1);
        } else {
          m.x += (dx / d) * m.speed; m.y += (dy / d) * m.speed;
          ctx.fillStyle = '#ff4d4d'; ctx.beginPath(); ctx.arc(m.x, m.y, 4.5, 0, Math.PI * 2); ctx.fill();
        }
      }
      for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i]; ex.r += 2.6; ex.alpha -= 0.05;
        if (ex.alpha <= 0) { explosions.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255,70,70,${ex.alpha})`; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke();
      }
      requestAnimationFrame(loop);
    }
    loop();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'radar' }, '', '#radar');
  };

  // =========================================================================
  // 4. ПОЛНОЭКРАННЫЙ «БОЕВОЙ ПОРЯДОК» + УСТАВНЫЕ ПОГОНЫ
  // =========================================================================
  window.showTacticalBoardPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Полноэкранная тактическая карта • Боевой порядок и охваты';
    const box = document.getElementById('catalog-container');
    if (!box) return;

    const unitCatalog = {
      infantry: { col: '#00e5ff', icon: '🪂', models: ['ДШГ', 'Штурм. отряд', 'МС отделение', 'Разведгруппа', 'Расчёт ПТРК', 'Расчёт БПЛА'] },
      tank: { col: '#2ecc71', icon: '🛡️', models: ['Т-90М', 'Т-14 «Армата»', 'Т-80БВМ', 'БМПТ', 'БМП-3 / БМД-4М'] },
      air: { col: '#38bdf8', icon: '✈️', models: ['Су-35С', 'Су-25СМ3', 'Ту-95МС', 'Ка-52', 'Ми-28НМ'] },
      arty: { col: '#facc15', icon: '💥', models: ['2С35 «Коалиция»', 'ТОС-1А', 'РСЗО «Ураган»', '«Искандер-М»', 'САО «Хоста»'] },
      pvo: { col: '#ff7b00', icon: '📡', models: ['С-400', 'С-350 «Витязь»', '«Панцирь-С1»', '«Тор-М2»', '«Бук-М3»'] }
    };
    let activeGroup = 'infantry', activeModel = unitCatalog.infantry.models[0], arrowType = null, dragStart = null;
    const placedUnits = [], arrows = [];

    box.innerHTML = `
      <div class="tboard-fullbleed" style="grid-column: 1 / -1;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
          <button class="ui-btn" onclick="showHome('all')">← На главную</button>
          <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
            <input id="tb-group-name" class="quick-search-bar" style="width:230px; padding:7px 12px; font-size:12.5px;" type="text" placeholder="Название группировки (напр. 1-я Гв. ТА)">
            <select id="tb-district-sel" class="cmp-select" style="width:155px; margin:0; padding:7px 10px; font-size:12.5px;">
              <option value="МВО">Округ: МВО</option>
              <option value="ЛВО">Округ: ЛВО</option>
              <option value="ЮВО">Округ: ЮВО</option>
              <option value="ЦВО">Округ: ЦВО</option>
              <option value="ВВО" selected>Округ: ВВО (Чита)</option>
              <option value="СФ">Флот: Северный</option>
            </select>
            <button id="tb-undo-btn" class="ui-btn" style="padding:7px 12px;">↩ Отменить</button>
            <button id="tb-clear-btn" class="ui-btn" style="padding:7px 12px; border-color:#f43f5e; color:#f43f5e;">Очистить ✕</button>
          </div>
        </div>
        <div class="tb-toolbar" style="margin:8px 0;">
          <button class="tb-unit-btn active" data-grp="infantry">🪂 Пехота и ДШГ</button>
          <button class="tb-unit-btn" data-grp="tank">🛡️ Танки и ББМ</button>
          <button class="tb-unit-btn" data-grp="air">✈️ Авиация</button>
          <button class="tb-unit-btn" data-grp="arty">💥 Артиллерия</button>
          <button class="tb-unit-btn" data-grp="pvo">📡 ПВО</button>
          <button class="tb-unit-btn" data-arrow="straight" style="border-color:#f43f5e;">↗️ Прямой удар</button>
          <button class="tb-unit-btn" data-arrow="flank_left" style="border-color:#facc15;">↷ Левый охват</button>
          <button class="tb-unit-btn" data-arrow="flank_right" style="border-color:#facc15;">↶ Правый охват</button>
        </div>
        <div id="tb-models-bar" class="tb-toolbar" style="background:rgba(0,180,255,0.06); padding:7px 12px; border-left:3px solid #00b4ff; margin:6px 0 10px;"></div>
        <canvas id="tactical-board-canvas" width="1600" height="680" style="width:100%; max-width:100%; height:640px;"></canvas>
      </div>
    `;

    const modelsBar = document.getElementById('tb-models-bar');
    function renderModels() {
      if (arrowType) {
        const d = arrowType === 'straight' ? 'прямого удара' : (arrowType === 'flank_left' ? 'левого флангового охвата' : 'правого флангового охвата');
        modelsBar.innerHTML = `<span style="color:#facc15; font-size:12.5px; font-weight:800;">Режим стрелки (${d}): зажмите кнопку мыши в точке старта и протяните к цели.</span>`;
        return;
      }
      const grp = unitCatalog[activeGroup];
      modelsBar.innerHTML = `<span style="color:#8fb3d9; font-size:11.5px; font-weight:800; margin-right:6px;">ЮНИТ:</span>` +
        grp.models.map(m => `<button class="tb-unit-btn ${m === activeModel ? 'active' : ''}" style="font-size:11.5px; padding:5px 10px;" data-model="${m}">${grp.icon} ${m}</button>`).join('');
      modelsBar.querySelectorAll('[data-model]').forEach(b => b.onclick = () => { activeModel = b.dataset.model; renderModels(); });
    }
    renderModels();

    box.querySelectorAll('[data-grp]').forEach(b => b.onclick = () => {
      box.querySelectorAll('[data-grp],[data-arrow]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); arrowType = null; activeGroup = b.dataset.grp; activeModel = unitCatalog[activeGroup].models[0]; renderModels();
    });
    box.querySelectorAll('[data-arrow]').forEach(b => b.onclick = () => {
      box.querySelectorAll('[data-grp],[data-arrow]').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); arrowType = b.dataset.arrow; renderModels();
    });

    const canvas = document.getElementById('tactical-board-canvas');
    const ctx = canvas.getContext('2d');
    document.getElementById('tb-undo-btn').onclick = () => {
      if (arrowType && arrows.length) arrows.pop();
      else if (placedUnits.length) placedUnits.pop();
      else if (arrows.length) arrows.pop();
      drawBoard();
    };
    document.getElementById('tb-clear-btn').onclick = () => { placedUnits.length = 0; arrows.length = 0; drawBoard(); };

    const getPt = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
    };
    canvas.addEventListener('pointerdown', (e) => {
      const p = getPt(e);
      if (arrowType) dragStart = p;
      else {
        const grp = unitCatalog[activeGroup];
        const gName = document.getElementById('tb-group-name').value.trim();
        const dist = document.getElementById('tb-district-sel').value;
        placedUnits.push({ x: p.x, y: p.y, icon: grp.icon, label: activeModel, sub: gName ? `${dist} • ${gName}` : dist, col: grp.col });
        drawBoard();
      }
    });
    canvas.addEventListener('pointerup', (e) => {
      if (arrowType && dragStart) {
        const end = getPt(e);
        if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y, kind: arrowType });
        dragStart = null; drawBoard();
      }
    });

    function drawArrow(ar) {
      const { x1, y1, x2, y2, kind } = ar;
      const dx = x2 - x1, dy = y2 - y1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dist = Math.hypot(dx, dy);
      const nx = -dy / dist, ny = dx / dist;
      let cx = mx, cy = my;
      if (kind === 'flank_left') { cx = mx + nx * (dist * 0.42); cy = my + ny * (dist * 0.42); }
      if (kind === 'flank_right') { cx = mx - nx * (dist * 0.42); cy = my - ny * (dist * 0.42); }
      const isFlank = kind !== 'straight';
      ctx.strokeStyle = isFlank ? '#facc15' : '#f43f5e';
      ctx.fillStyle = isFlank ? '#facc15' : '#f43f5e';
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(x1, y1);
      if (isFlank) ctx.quadraticCurveTo(cx, cy, x2, y2);
      else ctx.lineTo(x2, y2);
      ctx.stroke();
      const a = isFlank ? Math.atan2(y2 - cy, x2 - cx) : Math.atan2(dy, dx);
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 18 * Math.cos(a - 0.38), y2 - 18 * Math.sin(a - 0.38));
      ctx.lineTo(x2 - 18 * Math.cos(a + 0.38), y2 - 18 * Math.sin(a + 0.38));
      ctx.closePath(); ctx.fill();
    }

    function drawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(0,180,255,0.14)'; ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
      ctx.strokeStyle = 'rgba(56,189,248,0.3)'; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.moveTo(0, 410); ctx.bezierCurveTo(500, 310, 1050, 490, 1600, 360); ctx.stroke();
      ctx.strokeStyle = 'rgba(250,204,21,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([12, 8]);
      ctx.beginPath(); ctx.moveTo(0, 260); ctx.quadraticCurveTo(800, 200, 1600, 280); ctx.stroke(); ctx.setLineDash([]);
      arrows.forEach(drawArrow);
      placedUnits.forEach(u => {
        const w = Math.max(76, Math.min(165, Math.max(u.label.length * 7.2, u.sub.length * 6.2) + 18));
        ctx.fillStyle = 'rgba(5,12,22,0.94)'; ctx.strokeStyle = u.col; ctx.lineWidth = 1.8;
        ctx.fillRect(u.x - w / 2, u.y - 21, w, 42); ctx.strokeRect(u.x - w / 2, u.y - 21, w, 42);
        ctx.font = 'bold 11.5px Arial'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center';
        ctx.fillText(`${u.icon} ${u.label}`, u.x, u.y - 3);
        ctx.font = 'bold 9.5px Arial'; ctx.fillStyle = u.col; ctx.fillText(u.sub, u.x, u.y + 13);
      });
    }
    drawBoard();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
  };

  function renderExactPogonSVG(type, isNavy = false) {
    const bg = isNavy ? '#08111e' : '#1b2b1e', border = isNavy ? '#facc15' : '#c0392b', gold = '#facc15';
    const star = (cx, cy, r = 5.5, redEdge = false) =>
      `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="${redEdge ? '#dc2626' : '#78350f'}" stroke-width="${redEdge ? '1.1' : '0.6'}"/>`;

    let inner = '';
    if (type === 'efr') inner = `<rect x="7" y="45" width="30" height="5" fill="${gold}"/>`;
    else if (type === 'ml_serg') inner = `<rect x="7" y="39" width="30" height="4.5" fill="${gold}"/><rect x="7" y="48" width="30" height="4.5" fill="${gold}"/>`;
    else if (type === 'serg') inner = `<rect x="7" y="35" width="30" height="4" fill="${gold}"/><rect x="7" y="43" width="30" height="4" fill="${gold}"/><rect x="7" y="51" width="30" height="4" fill="${gold}"/>`;
    else if (type === 'st_serg') inner = `<rect x="7" y="42" width="30" height="11" fill="${gold}"/>`;
    else if (type === 'starshina') inner = `<rect x="16" y="18" width="12" height="70" fill="${gold}"/>`;
    else if (type === 'prap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="1.5" stroke-dasharray="3,2"/>${star(22, 38, 4.5)}${star(22, 62, 4.5)}`;
    else if (type === 'st_prap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="1.5" stroke-dasharray="3,2"/>${star(22, 28, 4.5)}${star(22, 48, 4.5)}${star(22, 68, 4.5)}`;
    else if (type === 'ml_lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(22, 54, 5)}`;
    else if (type === 'lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 58, 4.8)}${star(30, 58, 4.8)}`;
    else if (type === 'st_lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 62, 4.8)}${star(30, 62, 4.8)}${star(22, 42, 4.8)}`;
    else if (type === 'cap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 64, 4.8)}${star(30, 64, 4.8)}${star(22, 46, 4.8)}${star(22, 28, 4.8)}`;
    else if (type === 'maj') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(22, 54, 6.5)}`;
    else if (type === 'podpol') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(14, 58, 6)}${star(30, 58, 6)}`;
    else if (type === 'polk') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(14, 62, 6)}${star(30, 62, 6)}${star(22, 40, 6)}`;
    else if (type === 'gen_maj') inner = `${star(22, 54, 7.5, true)}`;
    else if (type === 'gen_lt') inner = `${star(22, 38, 7.5, true)}${star(22, 64, 7.5, true)}`;
    else if (type === 'gen_polk') inner = `${star(22, 28, 7.2, true)}${star(22, 50, 7.2, true)}${star(22, 72, 7.2, true)}`;
    else if (type === 'gen_arm') {
      inner = !isNavy
        ? `<path d="M15,25 C12,30 13,37 20,40 M29,25 C32,30 31,37 24,40" fill="none" stroke="${gold}" stroke-width="1.8" stroke-linecap="round"/>${star(22, 32, 4.5, true)}${star(22, 66, 10.5, true)}`
        : `<path d="M12,44 C8,52 10,64 19,69 M32,44 C36,52 34,64 25,69" fill="none" stroke="${gold}" stroke-width="2" stroke-linecap="round"/>${star(22, 56, 9.5, false)}<path d="M22,50 V61 M18,53 H26 M17,58 C18,62 26,62 27,58" fill="none" stroke="#08111e" stroke-width="1.5" stroke-linecap="round"/>`;
    } else if (type === 'marshal') {
      inner = `<g fill="${gold}" stroke="${gold}" stroke-width="0.9"><path d="M13,31 Q16,24 22,28 Q28,24 31,31 Q29,37 22,35 Q15,37 13,31 Z"/><circle cx="19.5" cy="24.5" r="1.4"/><circle cx="24.5" cy="24.5" r="1.4"/><line x1="22" y1="20.5" x2="22" y2="25"/><rect x="20.2" y="29" width="3.6" height="4.2" fill="#dc2626" stroke="none"/></g><polygon points="22,51 25,60 34,60 27,66 30,75 22,69 14,75 17,66 10,60 19,60" fill="rgba(255,255,255,0.28)" transform="rotate(36 22 64)"/>${star(22, 64, 11.2, true)}`;
    }
    return `<svg class="pogon-svg" viewBox="0 0 44 96"><polygon points="10,6 34,6 38,20 38,90 6,90 6,20" fill="${bg}" stroke="${border}" stroke-width="2"/><circle cx="22" cy="13" r="3" fill="${gold}"/>${inner}</svg>`;
  }

  window.structureTabs = window.structureTabs || {};
  window.structureTabs.ranks = function(stage) {
    const ranksData = [
      ['Солдаты и матросы', 'Рядовой', 'Матрос', 'private'],
      ['Солдаты и матросы', 'Ефрейтор', 'Старший матрос', 'efr'],
      ['Сержанты и старшины', 'Младший сержант', 'Старшина 2-й статьи', 'ml_serg'],
      ['Сержанты и старшины', 'Сержант', 'Старшина 1-й статьи', 'serg'],
      ['Сержанты и старшины', 'Старший сержант', 'Главный старшина', 'st_serg'],
      ['Сержанты и старшины', 'Старшина', 'Главный корабельный старшина', 'starshina'],
      ['Прапорщики и мичманы', 'Прапорщик', 'Мичман', 'prap'],
      ['Прапорщики и мичманы', 'Старший прапорщик', 'Старший мичман', 'st_prap'],
      ['Младшие офицеры', 'Младший лейтенант', 'Младший лейтенант', 'ml_lt'],
      ['Младшие офицеры', 'Лейтенант', 'Лейтенант', 'lt'],
      ['Младшие офицеры', 'Старший лейтенант', 'Старший лейтенант', 'st_lt'],
      ['Младшие офицеры', 'Капитан', 'Капитан-лейтенант', 'cap'],
      ['Старшие офицеры', 'Майор', 'Капитан 3-го ранга', 'maj'],
      ['Старшие офицеры', 'Подполковник', 'Капитан 2-го ранга', 'podpol'],
      ['Старшие офицеры', 'Полковник', 'Капитан 1-го ранга', 'polk'],
      ['Высшие офицеры', 'Генерал-майор', 'Контр-адмирал', 'gen_maj'],
      ['Высшие офицеры', 'Генерал-лейтенант', 'Вице-адмирал', 'gen_lt'],
      ['Высшие офицеры', 'Генерал-полковник', 'Адмирал', 'gen_polk'],
      ['Высшие офицеры', 'Генерал армии', 'Адмирал флота', 'gen_arm'],
      ['Высшее звание РФ', 'Маршал Российской Федерации', '—', 'marshal']
    ];
    stage.innerHTML = `
      <div class="tass-wrap">
        <p style="color:#a8c4e0; font-size:14px; margin:0 0 16px;">Актуальные уставные войсковые и корабельные воинские звания Вооружённых Сил РФ.</p>
        <div style="overflow-x:auto;">
          <table class="specs-table" style="width:100%; font-size:13.5px; text-align:center;">
            <tr style="background:#0d1f36; color:#facc15;">
              <th>Состав военнослужащих</th><th>Войсковой погон</th><th>Войсковое звание</th><th>Корабельный погон</th><th>Корабельное звание</th>
            </tr>
            ${ranksData.map(([g, a, n, c]) => `
              <tr>
                <td style="color:#8fb3d9; font-weight:700;">${g}</td>
                <td style="padding:8px;">${renderExactPogonSVG(c, false)}</td>
                <td><b style="color:#ffffff; font-size:14.5px;">${a}</b></td>
                <td style="padding:8px;">${n === '—' ? '—' : renderExactPogonSVG(c, true)}</td>
                <td><b style="color:#38bdf8; font-size:14.5px;">${n}</b></td>
              </tr>
            `).join('')}
          </table>
        </div>
      </div>
    `;
  };
})();
;try {
  (function addGlowingKremlinTickingClockAndQuizNotes() {
    // 1. ЯРКОЕ СВЕЧЕНИЕ КРЕМЛЯ, ГОРЯЩАЯ РУБИНОВАЯ ЗВЕЗДА И ТИКАЮЩИЕ СТРЕЛКИ КУРАНТОВ
    const style = document.createElement('style');
    style.textContent = `
      .home-banner .red-square-bg,
      .home-banner svg.red-square-bg {
        opacity: 0.82 !important;
        filter: drop-shadow(0 0 12px rgba(0, 180, 255, 0.85)) drop-shadow(0 0 26px rgba(0, 130, 255, 0.45)) !important;
        stroke: #38bdf8 !important;
      }
      @keyframes rubyStarGlow {
        0%, 100% {
          fill: #ff1e42;
          filter: drop-shadow(0 0 8px #ff1e42) drop-shadow(0 0 18px #ff002b);
        }
        50% {
          fill: #ff5c77;
          filter: drop-shadow(0 0 16px #ff1e42) drop-shadow(0 0 32px #ff002b) drop-shadow(0 0 48px #ff8fa3);
        }
      }
      .kremlin-ruby-star {
        animation: rubyStarGlow 1.8s ease-in-out infinite !important;
        stroke: #ffe4e8 !important;
        stroke-width: 1 !important;
      }
    `;
    document.head.appendChild(style);

    function enhanceKremlin() {
      const banner = document.querySelector('.home-banner');
      if (!banner) return;

      const svg = banner.querySelector('.red-square-bg') || banner.querySelector('svg[viewBox*="340"]');
      if (!svg || svg.dataset.enhancedKremlin) return;
      svg.dataset.enhancedKremlin = '1';

      // Находим и подсвечиваем звезду на вершине башни
      svg.querySelectorAll('polygon').forEach(p => {
        const pts = (p.getAttribute('points') || '').trim().split(/\s+/);
        if (pts.length >= 10) {
          p.classList.add('kremlin-ruby-star');
        }
      });

      // Находим циферблат курантов и ставим тикающие стрелки
      const dial = svg.querySelector('circle[stroke="#facc15"]') || svg.querySelector('circle');
      if (dial) {
        const cx = parseFloat(dial.getAttribute('cx'));
        const cy = parseFloat(dial.getAttribute('cy'));
        const r = parseFloat(dial.getAttribute('r')) || 9;

        // Убираем старые неподвижные стрелки
        svg.querySelectorAll('line').forEach(ln => {
          const x1 = parseFloat(ln.getAttribute('x1'));
          const y1 = parseFloat(ln.getAttribute('y1'));
          if (Math.hypot(x1 - cx, y1 - cy) < 2) ln.remove();
        });

        const ns = 'http://w3.org';
        const hourHand = document.createElementNS(ns, 'line');
        hourHand.setAttribute('x1', cx);
        hourHand.setAttribute('y1', cy);
        hourHand.setAttribute('stroke', '#facc15');
        hourHand.setAttribute('stroke-width', '2');
        hourHand.setAttribute('stroke-linecap', 'round');

        const minHand = document.createElementNS(ns, 'line');
        minHand.setAttribute('x1', cx);
        minHand.setAttribute('y1', cy);
        minHand.setAttribute('stroke', '#ffffff');
        minHand.setAttribute('stroke-width', '1.4');
        minHand.setAttribute('stroke-linecap', 'round');

        const secHand = document.createElementNS(ns, 'line');
        secHand.setAttribute('x1', cx);
        secHand.setAttribute('y1', cy);
        secHand.setAttribute('stroke', '#ff2a4b');
        secHand.setAttribute('stroke-width', '1');
        secHand.setAttribute('stroke-linecap', 'round');

        const cap = document.createElementNS(ns, 'circle');
        cap.setAttribute('cx', cx);
        cap.setAttribute('cy', cy);
        cap.setAttribute('r', '1.7');
        cap.setAttribute('fill', '#facc15');

        svg.appendChild(hourHand);
        svg.appendChild(minHand);
        svg.appendChild(secHand);
        svg.appendChild(cap);

        const tickClock = () => {
          const now = new Date();
          const s = now.getSeconds();
          const m = now.getMinutes() + s / 60;
          const h = (now.getHours() % 12) + m / 60;

          const sAng = (s * 6 - 90) * (Math.PI / 180);
          const mAng = (m * 6 - 90) * (Math.PI / 180);
          const hAng = (h * 30 - 90) * (Math.PI / 180);

          hourHand.setAttribute('x2', (cx + Math.cos(hAng) * (r * 0.52)).toFixed(2));
          hourHand.setAttribute('y2', (cy + Math.sin(hAng) * (r * 0.52)).toFixed(2));
          minHand.setAttribute('x2', (cx + Math.cos(mAng) * (r * 0.78)).toFixed(2));
          minHand.setAttribute('y2', (cy + Math.sin(mAng) * (r * 0.78)).toFixed(2));
          secHand.setAttribute('x2', (cx + Math.cos(sAng) * (r * 0.88)).toFixed(2));
          secHand.setAttribute('y2', (cy + Math.sin(sAng) * (r * 0.88)).toFixed(2));
        };
        tickClock();
        setInterval(tickClock, 1000);
      }
    }

    enhanceKremlin();
    setTimeout(enhanceKremlin, 500);

    // 2. ТАКТИЧЕСКАЯ СПРАВКА С ОПИСАНИЕМ В ТЕСТЕ ПОСЛЕ КАЖДОГО ОТВЕТА
    const notesDict = {
      'листва': 'МДР «Листва» — это машина дистанционного разминирования РВСН, обезвреживающая мины и фугасы на маршруте пусковых установок «Ярс» с помощью направленного СВЧ-излучения.',
      'птс-4': 'ПТС-4 — это российский гусеничный плавающий транспортёр инженерных войск для десантной переправы артиллерии, автомобилей и личного состава через водные преграды.',
      'ярс': 'ПГРК РС-24 «Ярс» — это подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с МБР и разделяющейся головной частью; главный компонент наземной ядерной триады РВСН.',
      'авангард': '«Авангард» — это стратегический ракетный комплекс РВСН с гиперзвуковым планирующим крылатым боевым блоком (скорость свыше 27 Махов).',
      'сармат': 'РС-28 «Сармат» — это тяжёлый жидкостный стратегический ракетный комплекс шахтного базирования нового поколения.',
      'кинжал': 'Х-47М2 «Кинжал» — это гиперзвуковой авиационный ракетный комплекс (скорость свыше 10 Махов), размещаемый на перехватчиках МиГ-31К.',
      'циркон': '3М22 «Циркон» — это первая в мире серийная гиперзвуковая противокорабельная крылатая ракета морского базирования со скоростью около 9 Махов.',
      'афганит': 'КАЗ «Афганит» — это комплекс активной защиты танка Т-14 «Армата» с радарами АФАР, перехватывающий на подлёте противотанковые ракеты и бронебойные снаряды.',
      'реликт': 'ДЗ «Реликт» — это встроенная динамическая защита 3-го поколения (Т-90М, Т-80БВМ, Т-72Б3М), разрушающая сердечники подкалиберных и тандемных снарядов.',
      'бахча-у': '«Бахча-У» — это унифицированный боевой модуль со 100-мм орудием-пусковой установкой 2А70, 30-мм пушкой 2А72 и пулемётом ПКТМ, устанавливаемый на БМП-3 и БМД-4М.',
      'тмс-65у': 'ТМС-65У — это тепловая машина специальной обработки войск РХБ защиты с авиационным турбореактивным двигателем ВК-1 для дегазации техники и постановки дымовых завес.',
      'солнцепёк': 'ТОС-1А «Солнцепёк» — это тяжёлая огнемётная система войск РХБ защиты на шасси Т-72 с 24 направляющими для термобарических реактивных снарядов.',
      'тосочка': 'ТОС-2 «Тосочка» — это тяжёлая огнемётная система нового поколения на колёсном шасси Урал-63706 с собственным краном-манипулятором.',
      'ур-77': 'УР-77 «Метеорит» («Змей Горыныч») — это установка разминирования инженерных войск, проделывающая проходы в минных полях взрывным способом.',
      'имр-3м': 'ИМР-3М — это инженерная машина разграждения на шасси Т-90 с бульдозерным отвалом и телескопической стрелой-манипулятором.',
      'бат-2': 'БАТ-2 — это тяжёлый гусеничный путепрокладчик инженерных войск для расчистки завалов и прокладки колонных путей.',
      'су-57': 'Су-57 — это российский многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром АФАР Н036 «Белка» и внутренними отсеками вооружения.',
      'с-500': 'ЗРС С-500 «Прометей» — это зенитная ракетная система дальнего действия и ПРО, способная перехватывать баллистические и гиперзвуковые цели.',
      'с-400': 'ЗРС С-400 «Триумф» — это зенитная ракетная система большой и средней дальности (до 400 км), одновременно обстреливающая до 80 целей.',
      'ланцет': '«Ланцет» — это высокоточный барражирующий боеприпас с Х-образным оперением для поражения бронетехники, САУ и РЛС противника.',
      'красуха-4': '1РЛ257 «Красуха-4» — это наземный комплекс радиоэлектронной борьбы (РЭБ), подавляющий бортовые РЛС самолётов и спутники на дистанции до 300 км.',
      'борей-а': 'РПКСН проекта 955А «Борей-А» — это стратегические атомные подводные крейсеры 4-го поколения с 16 межконтинентальными ракетами «Булава».',
      'ясень-м': 'АПЛ проекта 885М «Ясень-М» — это многоцелевые атомные подводные лодки, вооружённые крылатыми ракетами «Калибр», «Оникс» и «Циркон».',
      'корнет': '9К135 «Корнет» — это переносной противотанковый ракетный комплекс с лазерным наведением и пробитием до 1200–1300 мм брони за динамической защитой.',
      'ак-12': 'АК-12 — это 5,45-мм автомат Калашникова 5-го поколения, принятый на вооружение ВС РФ в составе боевой экипировки «Ратник».',
      'витязь': 'ДТ-30ПМ «Витязь» — это двухзвенный гусеничный снегоболотоход (грузоподъёмность 30 т) для работы в Арктике и труднопроходимых районах.'
    };

    function getNoteForAnswer(qText, ansText) {
      const low = ansText.toLowerCase();
      for (const [k, v] of Object.entries(notesDict)) {
        if (low.includes(k)) return v;
      }
      const cleanQ = qText
        .replace(/^(Какой|Какая|Какое|Какие|Как называется|Сколько|Для какой задачи|К какому роду войск)\s+/i, '')
        .replace(/\?$/, '')
        .trim();
      return `${ansText} — это ${cleanQ.charAt(0).toLowerCase() + cleanQ.slice(1)}.`;
    }

    document.addEventListener('click', (e) => {
      const opt = e.target.closest('.quiz-opt');
      if (!opt) return;

      setTimeout(() => {
        const card = opt.closest('.quiz-card');
        if (!card) return;
        card.querySelectorAll('.quiz-explain-box').forEach(x => x.remove());

        const rightOpt = card.querySelector('.quiz-opt.correct');
        const rightText = rightOpt ? rightOpt.innerText.trim() : '';
        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText.trim() : '';
        const explanation = getNoteForAnswer(qTitle, rightText);

        const nextBtnWrap = card.querySelector('#q-next');
        const noteHtml = `
          <div class="quiz-explain-box" style="margin-top:14px; padding:12px 16px; background:rgba(0,180,255,0.12); border:1px solid rgba(0,180,255,0.45); border-left:4px solid #facc15; color:#e4f1ff; font-size:13.5px; line-height:1.55;">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">📘 Тактическая справка:</div>
            <div>${explanation}</div>
          </div>
        `;
        if (nextBtnWrap) nextBtnWrap.insertAdjacentHTML('beforebegin', noteHtml);
        else card.insertAdjacentHTML('beforeend', noteHtml);
      }, 40);
    }, true);
  })();
} catch (err) { console.error(err); }
;try {
  (function fixClockHandsAndRaiseTowers() {
    const raiseCss = document.createElement('style');
    raiseCss.textContent = `
      .home-banner .red-square-bg,
      .home-banner svg.red-square-bg {
        transform: scaleY(1.24) !important;
        transform-origin: bottom center !important;
        opacity: 0.88 !important;
      }
    `;
    document.head.appendChild(raiseCss);

    const svg = document.querySelector('.home-banner .red-square-bg');
    if (!svg) return;

    const dial = svg.querySelector('circle[stroke="#facc15"]') || svg.querySelector('circle');
    if (!dial) return;

    const cx = parseFloat(dial.getAttribute('cx'));
    const cy = parseFloat(dial.getAttribute('cy'));
    const r = parseFloat(dial.getAttribute('r')) || 9.5;

    // Удаляем старые нерабочие элементы внутри циферблата
    svg.querySelectorAll('.live-clock-part').forEach(el => el.remove());

    const svgNS = 'http://w3.org' + '2000/svg';
    const mk = (tag, attrs) => {
      const el = document.createElementNS(svgNS, tag);
      el.classList.add('live-clock-part');
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };

    const hHand = mk('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.5, stroke: '#facc15', 'stroke-width': '2', 'stroke-linecap': 'round' });
    const mHand = mk('line', { x1: cx, y1: cy, x2: cx + r * 0.7, y2: cy, stroke: '#ffffff', 'stroke-width': '1.5', 'stroke-linecap': 'round' });
    const sHand = mk('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.85, stroke: '#ff2a4b', 'stroke-width': '1.1', 'stroke-linecap': 'round' });
    const dot = mk('circle', { cx: cx, cy: cy, r: '1.8', fill: '#facc15' });

    svg.appendChild(hHand);
    svg.appendChild(mHand);
    svg.appendChild(sHand);
    svg.appendChild(dot);

    function tick() {
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;

      const sA = (s * 6 - 90) * (Math.PI / 180);
      const mA = (m * 6 - 90) * (Math.PI / 180);
      const hA = (h * 30 - 90) * (Math.PI / 180);

      hHand.setAttribute('x2', (cx + Math.cos(hA) * (r * 0.55)).toFixed(2));
      hHand.setAttribute('y2', (cy + Math.sin(hA) * (r * 0.55)).toFixed(2));
      mHand.setAttribute('x2', (cx + Math.cos(mA) * (r * 0.80)).toFixed(2));
      mHand.setAttribute('y2', (cy + Math.sin(mA) * (r * 0.80)).toFixed(2));
      sHand.setAttribute('x2', (cx + Math.cos(sA) * (r * 0.88)).toFixed(2));
      sHand.setAttribute('y2', (cy + Math.sin(sA) * (r * 0.88)).toFixed(2));
    }
    tick();
    setInterval(tick, 1000);
  })();
} catch (err) { console.error(err); }
;try {
  (function fixRoundClockHandsAndTwoRightTowersOnly() {
    // 1. Возвращаем кругу курантов нормальные пропорции (убираем овал)
    const normalCss = document.createElement('style');
    normalCss.textContent = `
      .home-banner .red-square-bg,
      .home-banner svg.red-square-bg {
        transform: none !important;
        opacity: 0.9 !important;
      }
    `;
    document.head.appendChild(normalCss);

    const svg = document.querySelector('.home-banner .red-square-bg');
    if (!svg) return;

    // 2. Поднимаем вверх ТОЛЬКО две правые башенки (которые правее x = 250), не трогая Спасскую башню
    svg.querySelectorAll('path').forEach(p => {
      const d = p.getAttribute('d') || '';
      // Если контур находится в правой части (x > 250) — поднимаем его выше на 22px
      if (/M\s*2[6-9]\d|M\s*3\d\d/.test(d)) {
        p.setAttribute('transform', 'translate(0, -18) scale(1, 1.15)');
        p.style.transformOrigin = 'bottom center';
      }
    });

    // 3. Рисуем настоящие стрелки через родной namespaceURI циферблата
    const dial = svg.querySelector('circle[stroke="#facc15"]') || svg.querySelector('circle');
    if (!dial) return;

    const cx = parseFloat(dial.getAttribute('cx'));
    const cy = parseFloat(dial.getAttribute('cy'));
    const r = parseFloat(dial.getAttribute('r')) || 9.5;
    const ns = dial.namespaceURI;

    svg.querySelectorAll('.live-clock-part').forEach(el => el.remove());

    const mk = (tag, attrs) => {
      const el = document.createElementNS(ns, tag);
      el.classList.add('live-clock-part');
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      return el;
    };

    const hHand = mk('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.55, stroke: '#facc15', 'stroke-width': '2', 'stroke-linecap': 'round' });
    const mHand = mk('line', { x1: cx, y1: cy, x2: cx + r * 0.75, y2: cy, stroke: '#ffffff', 'stroke-width': '1.5', 'stroke-linecap': 'round' });
    const sHand = mk('line', { x1: cx, y1: cy, x2: cx, y2: cy - r * 0.85, stroke: '#ff2a4b', 'stroke-width': '1.1', 'stroke-linecap': 'round' });
    const dot = mk('circle', { cx: cx, cy: cy, r: '1.8', fill: '#facc15' });

    svg.appendChild(hHand);
    svg.appendChild(mHand);
    svg.appendChild(sHand);
    svg.appendChild(dot);

    function tick() {
      const now = new Date();
      const s = now.getSeconds();
      const m = now.getMinutes() + s / 60;
      const h = (now.getHours() % 12) + m / 60;

      const sA = (s * 6 - 90) * (Math.PI / 180);
      const mA = (m * 6 - 90) * (Math.PI / 180);
      const hA = (h * 30 - 90) * (Math.PI / 180);

      hHand.setAttribute('x2', (cx + Math.cos(hA) * (r * 0.55)).toFixed(2));
      hHand.setAttribute('y2', (cy + Math.sin(hA) * (r * 0.55)).toFixed(2));
      mHand.setAttribute('x2', (cx + Math.cos(mA) * (r * 0.80)).toFixed(2));
      mHand.setAttribute('y2', (cy + Math.sin(mA) * (r * 0.80)).toFixed(2));
      sHand.setAttribute('x2', (cx + Math.cos(sA) * (r * 0.88)).toFixed(2));
      sHand.setAttribute('y2', (cy + Math.sin(sA) * (r * 0.88)).toFixed(2));
    }
    tick();
    setInterval(tick, 1000);
  })();
} catch (err) { console.error(err); }
;try {
  (function insertPromoVideoOnHome() {
    const banner = document.querySelector('.home-banner');
    if (!banner || document.getElementById('home-promo-video-wrap')) return;

    const videoBox = document.createElement('div');
    videoBox.id = 'home-promo-video-wrap';
    videoBox.style.cssText = `
      max-width: 1200px;
      margin: 18px auto 10px;
      padding: 12px;
      background: rgba(6, 13, 24, 0.9);
      border: 1px solid #00b4ff;
      box-shadow: 0 0 24px rgba(0, 180, 255, 0.25);
    `;
    videoBox.innerHTML = `
      <div style="color:#facc15; font-weight:900; font-size:13px; letter-spacing:1px; text-transform:uppercase; margin-bottom:8px;">
        🎬 Видеопрезентация ВВТ ВС РФ
      </div>
      <video controls autoplay muted loop playsinline style="width:100%; max-height:460px; display:block; background:#000; border:1px solid #183d66;">
        <source src="./promo.mp4" type="video/mp4">
        Ваш браузер не поддерживает воспроизведение видео.
      </video>
    `;
    banner.insertAdjacentElement('afterend', videoBox);
  })();
} catch (e) {}

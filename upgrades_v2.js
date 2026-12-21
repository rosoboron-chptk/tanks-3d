;try {
  (function initUpgradesPartA() {
    const uCss = document.createElement('style');
    uCss.textContent = `
      /* Пошаговая структура ВС РФ (схема ТАСС) */
      .tass-wrap {
        background: linear-gradient(160deg, #091526 0%, #050b14 100%);
        border: 1px solid #183d66; border-top: 4px solid #facc15;
        padding: 24px; margin: 16px 0;
        box-shadow: 0 12px 35px rgba(0,0,0,0.75);
      }
      .tass-step {
        transition: opacity 0.45s ease, transform 0.45s ease;
      }
      .tass-hidden {
        opacity: 0 !important;
        transform: translateY(14px) !important;
        pointer-events: none !important;
        visibility: hidden !important;
      }
      .tass-box {
        background: rgba(0, 180, 255, 0.08);
        border: 1px solid #00b4ff;
        padding: 12px 16px;
        border-radius: 4px;
      }
      .tass-box-gold {
        background: rgba(250, 204, 21, 0.12);
        border: 2px solid #facc15;
        padding: 14px 20px;
        text-align: center;
      }
      .tass-list {
        margin: 8px 0 0; padding-left: 16px;
        color: #d4e6f9; font-size: 13.5px; line-height: 1.65;
      }
      .tass-list li::marker { color: #facc15; }
      .tass-grid-main {
        display: grid; grid-template-columns: 3fr 1.15fr; gap: 18px; margin-top: 16px;
      }
      .tass-vids-grid {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 12px;
      }
      @media (max-width: 900px) {
        .tass-grid-main, .tass-vids-grid { grid-template-columns: 1fr; }
      }
      .tass-bar {
        display: inline-block; height: 9px; background: #f43f5e;
        box-shadow: 0 0 8px #f43f5e; margin-right: 6px; vertical-align: middle;
      }

      /* Сравнение как на Drom.ru */
      .drom-header-grid {
        display: grid; grid-template-columns: 1fr 160px 1fr; gap: 14px;
        align-items: stretch; margin: 18px 0;
      }
      @media (max-width: 820px) {
        .drom-header-grid { grid-template-columns: 1fr; }
      }
      .drom-car-card {
        background: linear-gradient(160deg, #0b1829 0%, #060d17 100%);
        border: 1px solid #183d66; border-top: 4px solid #00b4ff; padding: 16px;
        text-align: center;
      }
      .drom-table {
        width: 100%; border-collapse: collapse; margin-top: 10px;
        background: #060d17; border: 1px solid #183d66;
      }
      .drom-table th {
        background: #0d1f36; color: #00b4ff; font-size: 12px;
        text-transform: uppercase; letter-spacing: 1px; padding: 10px;
        border: 1px solid #183d66; width: 24%;
      }
      .drom-table td {
        padding: 11px 14px; border: 1px solid #183d66;
        font-size: 14px; color: #ffffff; width: 38%; vertical-align: middle;
      }
      .drom-table tr:hover td { background: rgba(0, 180, 255, 0.08); }
      .drom-diff td { background: rgba(250, 204, 21, 0.05); }
    `;
    document.head.appendChild(uCss);

    // --- 1. ПОШАГОВАЯ ПРЕЗЕНТАЦИЯ «СТРУКТУРА ВООРУЖЁННЫХ СИЛ РФ» ---
    window.showStructurePage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Интерактивная схема • Структура Вооружённых Сил РФ';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      let step = 0;
      const maxSteps = 12;

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
            <button class="ui-btn" onclick="showHome('all')">← На главную</button>
            <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
              <span id="tass-step-ind" style="color:#facc15; font-weight:900; font-size:13px;">ШАГ 0 / ${maxSteps} (Кликайте по схеме или жмите «Далее»)</span>
              <button id="tass-next-btn" class="btn-go" style="width:auto; padding:8px 18px;">▶ Далее (Клик)</button>
              <button id="tass-all-btn" class="ui-btn" style="padding:8px 14px;">Показать всё сразу</button>
              <button id="tass-reset-btn" class="ui-btn" style="padding:8px 14px;">Сброс ↻</button>
            </div>
          </div>

          <div id="tass-canvas-area" class="tass-wrap" style="cursor:pointer;" title="Нажмите мышкой в любое место схемы для следующего шага">
            <div style="border-bottom:1px solid #183d66; padding-bottom:12px; margin-bottom:16px;">
              <h2 style="margin:0 0 6px; color:#ffffff; font-size:26px;">Структура Вооружённых сил РФ</h2>
              <div style="color:#a8c4e0; font-size:14.5px;">Штатная численность Вооружённых сил РФ — <b style="color:#facc15;">2 209 130 человек</b>, из них половина — военнослужащие, половина — гражданский персонал.</div>
            </div>

            <!-- Шаг 1: Вооружённые силы -->
            <div class="tass-step tass-hidden" data-step="1">
              <div class="tass-box-gold">
                <div style="color:#facc15; font-size:20px; font-weight:900; letter-spacing:2px;">★ ВООРУЖЁННЫЕ СИЛЫ РОССИЙСКОЙ ФЕДЕРАЦИИ ★</div>
              </div>
            </div>

            <!-- Шаг 2: Разветвление Виды и Рода -->
            <div class="tass-grid-main">
              <div>
                <div class="tass-step tass-hidden" data-step="2">
                  <div class="tass-box" style="text-align:center; background:rgba(0,180,255,0.16); font-weight:900; color:#00b4ff; letter-spacing:1.5px;">ВИДЫ ВООРУЖЁННЫХ СИЛ</div>
                </div>

                <div class="tass-vids-grid">
                  <!-- Шаг 3 и 4: Сухопутные войска -->
                  <div class="tass-box tass-step tass-hidden" data-step="3">
                    <div style="color:#2ecc71; font-weight:900; font-size:15px; border-bottom:1px solid #183d66; padding-bottom:6px;">🛡️ Сухопутные войска</div>
                    <ul class="tass-list tass-step tass-hidden" data-step="4">
                      <li>Мотострелковые войска</li>
                      <li>Танковые войска</li>
                      <li>Ракетные войска и артиллерия</li>
                      <li>Войска противовоздушной обороны (ПВО СВ)</li>
                      <li>Разведывательные соединения и воинские части</li>
                      <li>Инженерные войска</li>
                      <li>Войска радиационной, химической и биологической защиты (РХБЗ)</li>
                      <li>Войска связи</li>
                    </ul>
                  </div>

                  <!-- Шаг 5: Военно-морской флот -->
                  <div class="tass-box tass-step tass-hidden" data-step="5">
                    <div style="color:#38bdf8; font-weight:900; font-size:15px; border-bottom:1px solid #183d66; padding-bottom:6px;">⚓ Военно-морской флот</div>
                    <ul class="tass-list">
                      <li>Береговые войска</li>
                      <li>Надводные силы</li>
                      <li>Подводные силы</li>
                      <li>Морская авиация</li>
                      <li>Объединения флота (СФ, ТОФ, ЧФ, БФ, КФл)</li>
                    </ul>
                  </div>

                  <!-- Шаг 6: Воздушно-космические силы -->
                  <div class="tass-box tass-step tass-hidden" data-step="6">
                    <div style="color:#a855f7; font-weight:900; font-size:15px; border-bottom:1px solid #183d66; padding-bottom:6px;">✈️ Воздушно-космические силы</div>
                    <ul class="tass-list">
                      <li>Военно-воздушные силы (ВВС)</li>
                      <li>Космические войска</li>
                      <li>Войска противовоздушной и противоракетной обороны (ПВО-ПРО)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- Правая колонка: Рода войск и Тыл -->
              <div style="display:flex; flex-direction:column; gap:12px;">
                <div class="tass-step tass-hidden" data-step="2">
                  <div class="tass-box" style="text-align:center; background:rgba(250,204,21,0.15); border-color:#facc15; font-weight:900; color:#facc15; letter-spacing:1.5px;">РОДА ВОЙСК</div>
                </div>

                <div class="tass-box tass-step tass-hidden" data-step="7" style="border-left:4px solid #f43f5e;">
                  <b style="color:#ffffff; font-size:14.5px;">🚀 Ракетные войска стратегического назначения (РВСН)</b>
                </div>

                <div class="tass-box tass-step tass-hidden" data-step="8" style="border-left:4px solid #38bdf8;">
                  <b style="color:#ffffff; font-size:14.5px;">🪂 Воздушно-десантные войска (ВДВ)</b>
                </div>

                <div class="tass-box tass-step tass-hidden" data-step="9" style="border-left:4px solid #2ecc71; background:rgba(46,204,113,0.12);">
                  <b style="color:#2ecc71; font-size:15px; letter-spacing:1px;">🚛 ТЫЛ (Материально-техническое обеспечение)</b>
                </div>
              </div>
            </div>

            <!-- Нижняя часть: Возраст службы + Таблица тактических единиц -->
            <div style="display:grid; grid-template-columns: 1fr 2.4fr; gap:18px; margin-top:22px;">
              <!-- Шаг 10: Предельный возраст -->
              <div class="tass-box tass-step tass-hidden" data-step="10" style="border-top:3px solid #facc15;">
                <div style="color:#facc15; font-weight:900; font-size:14px; margin-bottom:10px;">Предельный возраст пребывания на службе в мирное время:</div>
                <div style="font-size:26px; font-weight:900; color:#ffffff;">50–65 лет</div>
                <div style="color:#a8c4e0; font-size:13px; margin-bottom:14px;">для мужчин в зависимости от воинского звания</div>
                <div style="font-size:26px; font-weight:900; color:#00b4ff;">45 лет</div>
                <div style="color:#a8c4e0; font-size:13px;">для женщин</div>
              </div>

              <!-- Шаги 11 и 12: Единая система тактических единиц ВС РФ -->
              <div class="tass-box tass-step tass-hidden" data-step="11">
                <div style="color:#00b4ff; font-weight:900; font-size:15px; margin-bottom:10px; letter-spacing:1px;">ЕДИНАЯ СИСТЕМА ТАКТИЧЕСКИХ ЕДИНИЦ ВС РФ</div>
                <table class="specs-table" style="width:100%; font-size:13px;">
                  <tr style="background:#0c1e36; color:#facc15;">
                    <td><b>Тактическая единица / Численность</b></td>
                    <td><b>Командование войсковое</b></td>
                    <td><b>Командование корабельное</b></td>
                  </tr>
                  <tr>
                    <td><b>Отделение</b><br><span class="tass-bar" style="width:8px;"></span>9–13 человек</td>
                    <td>мл. сержант, сержант</td>
                    <td>старшина 1-й или 2-й статьи</td>
                  </tr>
                  <tr>
                    <td><b>Взвод</b><br><span class="tass-bar" style="width:14px;"></span>9–45 человек</td>
                    <td>мл. лейтенант, лейтенант, ст. лейтенант</td>
                    <td>мл. лейтенант, лейтенант, ст. лейтенант</td>
                  </tr>
                  <tr>
                    <td><b>Рота</b><br><span class="tass-bar" style="width:22px;"></span>18–200 человек</td>
                    <td>мл. лейтенант, лейтенант, ст. лейтенант, капитан</td>
                    <td>мл. лейтенант, лейтенант, ст. лейтенант, капитан</td>
                  </tr>
                  <tr>
                    <td><b>Батальон</b><br><span class="tass-bar" style="width:34px;"></span>250–950 человек</td>
                    <td>майор, подполковник</td>
                    <td>капитан 2-го или 3-го ранга</td>
                  </tr>
                  <tr class="tass-step tass-hidden" data-step="12">
                    <td><b>Полк</b><br><span class="tass-bar" style="width:48px;"></span>900–2 000 человек</td>
                    <td>майор, подполковник, полковник</td>
                    <td>капитан 1-го, 2-го или 3-го ранга</td>
                  </tr>
                  <tr class="tass-step tass-hidden" data-step="12">
                    <td><b>Бригада</b><br><span class="tass-bar" style="width:68px;"></span>2 000–8 000 человек</td>
                    <td>полковник</td>
                    <td>капитан 1-го ранга</td>
                  </tr>
                  <tr class="tass-step tass-hidden" data-step="12">
                    <td><b>Дивизия</b><br><span class="tass-bar" style="width:95px;"></span>12 000–24 000 человек</td>
                    <td>генерал-майор</td>
                    <td>контр-адмирал</td>
                  </tr>
                  <tr class="tass-step tass-hidden" data-step="12">
                    <td><b>Корпус</b><br><span class="tass-bar" style="width:130px;"></span>до 100 000 человек</td>
                    <td>генерал-майор</td>
                    <td>контр-адмирал</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;

      function updateSteps() {
        document.querySelectorAll('.tass-step').forEach(el => {
          const s = Number(el.dataset.step);
          el.classList.toggle('tass-hidden', s > step);
        });
        const ind = document.getElementById('tass-step-ind');
        if (ind) ind.innerText = step >= maxSteps ? `ВСЕ БЛОКИ ОТКРЫТЫ (${maxSteps}/${maxSteps})` : `ШАГ ${step} / ${maxSteps} (Кликайте по схеме для продолжения)`;
      }

      const advance = () => {
        if (step < maxSteps) {
          step++;
          updateSteps();
        }
      };

      document.getElementById('tass-canvas-area').onclick = (e) => {
        if (!e.target.closest('button')) advance();
      };
      document.getElementById('tass-next-btn').onclick = advance;
      document.getElementById('tass-all-btn').onclick = () => { step = maxSteps; updateSteps(); };
      document.getElementById('tass-reset-btn').onclick = () => { step = 0; updateSteps(); };

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'structure' }, '', '#structure');
    };

    // --- 5. СРАВНЕНИЕ КАК НА САЙТЕ DROM.RU (ПОСТРОЧНО РЯДОМ) ---
    window.showComparePage = function(idA = 't90m', idB = 't14', onlyDiff = false, skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Построчное сравнение характеристик ВВТ (Формат Drom)';

      const box = document.getElementById('catalog-container');
      if (!box || typeof items === 'undefined') return;

      const itemA = items.find(x => x.id === idA) || items[0];
      const itemB = items.find(x => x.id === idB) || items[1];
      const optionsHtml = (sel) => items.map(it =>
        `<option value="${it.id}" ${it.id === sel ? 'selected' : ''}>${it.name}</option>`
      ).join('');

      // Собираем единый список всех характеристик обеих машин
      const mapA = new Map();
      const mapB = new Map();
      const allKeys = [];

      const addPair = (map, k, v) => {
        const key = k.trim();
        if (!map.has(key)) map.set(key, v);
        if (!allKeys.includes(key)) allKeys.push(key);
      };

      (itemA.stats || []).forEach(s => addPair(mapA, s[1], s[0]));
      (itemB.stats || []).forEach(s => addPair(mapB, s[1], s[0]));
      (itemA.specs || []).forEach(s => addPair(mapA, s[0], s[1]));
      (itemB.specs || []).forEach(s => addPair(mapB, s[0], s[1]));

      const rowsHtml = allKeys.map(key => {
        const valA = mapA.get(key) || '—';
        const valB = mapB.get(key) || '—';
        const isDiff = valA !== valB;
        if (onlyDiff && !isDiff) return '';
        return `
          <tr class="${isDiff ? 'drom-diff' : ''}">
            <td style="text-align:right; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${valA}</td>
            <th style="text-align:center;">${key}</th>
            <td style="text-align:left; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${valB}</td>
          </tr>
        `;
      }).join('');

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title">Сравнение характеристик техники (как на Дроме)</h2>

          <div class="drom-header-grid">
            <div class="drom-car-card">
              <select id="drom-sel-a" class="cmp-select" onchange="showComparePage(this.value, document.getElementById('drom-sel-b').value, ${onlyDiff}, true)">${optionsHtml(itemA.id)}</select>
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
              <select id="drom-sel-b" class="cmp-select" onchange="showComparePage(document.getElementById('drom-sel-a').value, this.value, ${onlyDiff}, true)">${optionsHtml(itemB.id)}</select>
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
            <tbody>
              ${rowsHtml || '<tr><td colspan="3" style="text-align:center; color:#8fb3d9;">Все сравниваемые параметры совпадают.</td></tr>'}
            </tbody>
          </table>
        </div>
      `;
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'compare' }, '', '#compare');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function initUpgradesPartB() {
    // --- 2. ТРАССЕРЫ В ОГНЕВОМ ТРЕНАЖЁРЕ «ПРИЦЕЛ СОСНА-У» ---
    const origSosna = window.showSosnaRangePage;
    window.showSosnaRangePage = function(skipHistory = false) {
      if (typeof origSosna === 'function') origSosna(skipHistory);
      const canvas = document.getElementById('sosna-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const tracers = [];

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        const tx = (e.clientX - r.left) * (canvas.width / r.width);
        const ty = (e.clientY - r.top) * (canvas.height / r.height);
        tracers.push({ x1: canvas.width * 0.5, y1: canvas.height - 10, x2: tx, y2: ty, progress: 0 });
      });

      function drawTracers() {
        if (!document.getElementById('sosna-canvas')) return;
        for (let i = tracers.length - 1; i >= 0; i--) {
          const tr = tracers[i];
          tr.progress += 0.22;
          const cx = tr.x1 + (tr.x2 - tr.x1) * Math.min(1, tr.progress);
          const cy = tr.y1 + (tr.y2 - tr.y1) * Math.min(1, tr.progress);
          const tailP = Math.max(0, tr.progress - 0.35);
          const sx = tr.x1 + (tr.x2 - tr.x1) * tailP;
          const sy = tr.y1 + (tr.y2 - tr.y1) * tailP;

          ctx.save();
          ctx.strokeStyle = '#ff4d4d';
          ctx.shadowColor = '#ffaa00';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(cx, cy);
          ctx.stroke();

          ctx.fillStyle = '#fff5cc';
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          if (tr.progress >= 1.2) tracers.splice(i, 1);
        }
        requestAnimationFrame(drawTracers);
      }
      drawTracers();
    };

    // --- 3. РАСШИРЕННЫЙ «БОЕВОЙ ПОРЯДОК» + ПЕХОТА И ДШГ ---
    window.showTacticalBoardPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Расширенная тактическая доска • Боевой порядок';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const unitCatalog = {
        infantry: {
          title: '🪂 Пехота и ДШГ', col: '#00e5ff', icon: '🪂',
          models: ['Десантно-штурмовая группа (ДШГ)', 'Штурмовой отряд', 'Мотострелковое отделение', 'Разведгруппа СпН', 'Расчёт ПТРК «Корнет»', 'Расчёт БПЛА «Орлан/Ланцет»']
        },
        tank: {
          title: '🛡️ Танки и БМПТ', col: '#2ecc71', icon: '🛡️',
          models: ['ОБТ Т-90М «Прорыв»', 'ОБТ Т-14 «Армата»', 'ОБТ Т-80БВМ', 'БМПТ «Терминатор»', 'БМП-3 / БМД-4М']
        },
        air: {
          title: '✈️ Авиация ВКС', col: '#38bdf8', icon: '✈️',
          models: ['Истребитель Су-35С', 'Штурмовик Су-25СМ3', 'Ракетоносец Ту-95МС', 'Вертолёт Ка-52', 'Вертолёт Ми-28НМ']
        },
        arty: {
          title: '💥 Артиллерия и РСЗО', col: '#facc15', icon: '💥',
          models: ['САУ «Коалиция-СВ»', 'ТОС-1А «Солнцепёк»', 'РСЗО «Ураган»', 'ОТРК «Искандер-М»', 'САО «Хоста»']
        },
        pvo: {
          title: '📡 Системы ПВО', col: '#ff7b00', icon: '📡',
          models: ['ЗРС С-400 «Триумф»', 'ЗРК С-350 «Витязь»', 'ЗРПК «Панцирь-С1»', 'ЗРК «Тор-М2»', 'ЗРК «Бук-М3»']
        }
      };

      let activeGroup = 'infantry';
      let activeModel = unitCatalog.infantry.models[0];
      let isArrowMode = false;
      const placedUnits = [];
      const arrows = [];
      let dragStart = null;

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title">Тактическая доска «Боевой порядок» (Расширенная карта)</h2>

          <div id="tb-group-bar" class="tb-toolbar">
            <button class="tb-unit-btn active" data-grp="infantry">🪂 Пехота и ДШГ</button>
            <button class="tb-unit-btn" data-grp="tank">🛡️ Танки и ББМ</button>
            <button class="tb-unit-btn" data-grp="air">✈️ Авиация</button>
            <button class="tb-unit-btn" data-grp="arty">💥 Артиллерия</button>
            <button class="tb-unit-btn" data-grp="pvo">📡 ПВО</button>
            <button class="tb-unit-btn" data-grp="arrow">↗️ Стрелка удара</button>
            <button id="tb-clear-btn" class="ui-btn" style="margin-left:auto; border-color:#f43f5e; color:#f43f5e;">Очистить карту ✕</button>
          </div>

          <div id="tb-models-bar" class="tb-toolbar" style="background:rgba(0,180,255,0.06); padding:10px 14px; border-left:3px solid #00b4ff;"></div>

          <canvas id="tactical-board-canvas" width="1180" height="580" style="max-width:100%; height:560px;"></canvas>
        </div>
      `;

      const modelsBar = document.getElementById('tb-models-bar');
      function renderModelsBar() {
        if (isArrowMode) {
          modelsBar.innerHTML = `<span style="color:#f43f5e; font-size:13px; font-weight:800;">Зажмите кнопку мыши (или палец) на карте и протяните направление удара или высадки ДШГ.</span>`;
          return;
        }
        const grp = unitCatalog[activeGroup];
        modelsBar.innerHTML = `<span style="color:#8fb3d9; font-size:12px; font-weight:800; margin-right:6px;">ПОДРАЗДЕЛЕНИЕ:</span>` +
          grp.models.map(m => `
            <button class="tb-unit-btn ${m === activeModel ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-model="${m}">${grp.icon} ${m}</button>
          `).join('');

        modelsBar.querySelectorAll('[data-model]').forEach(btn => {
          btn.onclick = () => { activeModel = btn.dataset.model; renderModelsBar(); };
        });
      }
      renderModelsBar();

      box.querySelectorAll('[data-grp]').forEach(btn => {
        btn.onclick = () => {
          box.querySelectorAll('[data-grp]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const g = btn.dataset.grp;
          if (g === 'arrow') isArrowMode = true;
          else { isArrowMode = false; activeGroup = g; activeModel = unitCatalog[g].models[0]; }
          renderModelsBar();
        };
      });

      const canvas = document.getElementById('tactical-board-canvas');
      const ctx = canvas.getContext('2d');

      document.getElementById('tb-clear-btn').onclick = () => {
        placedUnits.length = 0; arrows.length = 0; drawBoard();
      };

      const getCoords = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      };

      canvas.addEventListener('pointerdown', (e) => {
        const p = getCoords(e);
        if (isArrowMode) dragStart = p;
        else {
          const grp = unitCatalog[activeGroup];
          placedUnits.push({ x: p.x, y: p.y, icon: grp.icon, label: activeModel, col: grp.col });
          drawBoard();
        }
      });

      canvas.addEventListener('pointerup', (e) => {
        if (isArrowMode && dragStart) {
          const end = getCoords(e);
          if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) {
            arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y });
          }
          dragStart = null; drawBoard();
        }
      });

      function drawArrow(x1, y1, x2, y2) {
        const a = Math.atan2(y2 - y1, x2 - x1);
        ctx.strokeStyle = '#f43f5e'; ctx.fillStyle = '#f43f5e'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 16 * Math.cos(a - 0.4), y2 - 16 * Math.sin(a - 0.4));
        ctx.lineTo(x2 - 16 * Math.cos(a + 0.4), y2 - 16 * Math.sin(a + 0.4));
        ctx.closePath(); ctx.fill();
      }

      function drawBoard() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)'; ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
        for (let y = 0; y < canvas.height; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

        // Река / водная преграда и высоты на карте
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(0, 340); ctx.bezierCurveTo(380, 260, 740, 410, 1180, 310);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; ctx.lineWidth = 2; ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.moveTo(0, 220); ctx.quadraticCurveTo(590, 170, 1180, 235);
        ctx.stroke(); ctx.setLineDash([]);

        arrows.forEach(a => drawArrow(a.x1, a.y1, a.x2, a.y2));
        placedUnits.forEach(u => {
          const boxW = Math.max(115, u.label.length * 6.8 + 22);
          ctx.fillStyle = 'rgba(6, 14, 26, 0.94)';
          ctx.strokeStyle = u.col; ctx.lineWidth = 2;
          ctx.fillRect(u.x - boxW / 2, u.y - 24, boxW, 48);
          ctx.strokeRect(u.x - boxW / 2, u.y - 24, boxW, 48);

          ctx.font = '16px "Segoe UI Emoji", Arial'; ctx.textAlign = 'center';
          ctx.fillText(u.icon, u.x, u.y - 4);
          ctx.fillStyle = u.col; ctx.font = 'bold 11px Arial';
          ctx.fillText(u.label, u.x, u.y + 15);
        });
      }

      drawBoard();
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
    };

    // --- 4. ВСЯ ТЕХНИКА САЙТА В КАЛЬКУЛЯТОРЕ «ЛОГИСТИКА ОП-16» ---
    const fullLogCounts = {};
    let logSearchQuery = '';

    function getItemMassTons(it) {
      if (it.stats) {
        const mStat = it.stats.find(s => s[1].toLowerCase().includes('масс') || s[1].toLowerCase().includes('водоизм'));
        if (mStat) {
          const clean = mStat[0].replace(/\s+/g, '').replace(',', '.');
          const num = parseFloat(clean);
          if (!isNaN(num)) return clean.includes('кг') ? +(num / 1000).toFixed(3) : num;
        }
      }
      if (it.cat === 'small') return 0.01;
      if (it.cat === 'uav') return 0.25;
      if (it.cat === 'air') return 22.0;
      if (it.cat === 'navy') return 4500.0;
      return 18.0;
    }

    window.changeAllLogQty = function(id, delta) {
      const savedY = window.scrollY;
      fullLogCounts[id] = Math.max(0, Math.min(50, (fullLogCounts[id] || 0) + delta));
      window.showLogisticsPage(true);
      window.scrollTo(0, savedY);
    };

    window.showLogisticsPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Полный калькулятор логистики по всей технике ВС РФ • ЧПТК ОП-16';

      const box = document.getElementById('catalog-container');
      if (!box || typeof items === 'undefined') return;

      let totalUnits = 0, totalMass = 0, trailers = 0, railPlatforms = 0, il76Flights = 0;
      items.forEach(it => {
        const q = fullLogCounts[it.id] || 0;
        if (q <= 0) return;
        const m = getItemMassTons(it);
        totalUnits += q;
        totalMass += q * m;
        if (it.cat === 'land' || it.cat === 'ad') {
          if (m > 22) trailers += q;
          railPlatforms += m > 30 ? q : Math.ceil(q / 2);
        }
        if (m <= 40 && it.cat !== 'navy') {
          il76Flights += Math.ceil((q * m) / 48);
        }
      });

      const filtered = items.filter(it =>
        it.name.toLowerCase().includes(logSearchQuery.toLowerCase()) ||
        it.tag.toLowerCase().includes(logSearchQuery.toLowerCase())
      );

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title">Калькулятор логистики ОП-16 (Все ${items.length} образцов каталога)</h2>

          <div class="cmp-grid">
            <div class="cmp-box" style="max-height:560px; overflow-y:auto;">
              <input id="log-filter-inp" class="quick-search-bar" style="margin-bottom:14px;" type="text" value="${logSearchQuery}" placeholder="🔍 Фильтр техники (например: Т-90, Су-35, С-400, Ка-52, АК-12)...">
              ${filtered.map(it => {
                const m = getItemMassTons(it);
                return `
                  <div class="log-row">
                    <div style="max-width:68%;">
                      <b style="color:#ffffff; font-size:13.5px;">${it.name}</b>
                      <div style="color:#8fb3d9; font-size:11.5px;">${it.tag.replace(' • 3D', '')} • Расчётная масса: ${m} т</div>
                    </div>
                    <div class="log-qty-ctrl">
                      <button class="log-qty-btn" onclick="changeAllLogQty('${it.id}', -1)">−</button>
                      <span style="color:#00b4ff; font-weight:900; min-width:24px; text-align:center;">${fullLogCounts[it.id] || 0}</span>
                      <button class="log-qty-btn" onclick="changeAllLogQty('${it.id}', 1)">+</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <div class="cmp-box">
              <h3 style="margin:0 0 14px; color:#facc15;">Сводный расчёт перевозки (ОП-16):</h3>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
                <div class="stat-card"><div class="stat-val">${totalUnits} ед.</div><div class="stat-lbl">Выбрано образцов</div></div>
                <div class="stat-card"><div class="stat-val">${totalMass.toFixed(1)} т</div><div class="stat-lbl">Общий тоннаж груза</div></div>
                <div class="stat-card"><div class="stat-val">${trailers} шт.</div><div class="stat-lbl">Автопоездов ЧМЗАП-9990</div></div>
                <div class="stat-card"><div class="stat-val">${railPlatforms} шт.</div><div class="stat-lbl">Ж/Д платформ (4-осных)</div></div>
                <div class="stat-card"><div class="stat-val">${il76Flights} выл.</div><div class="stat-lbl">Рейсов ВТА Ил-76МД-90А</div></div>
                <div class="stat-card"><div class="stat-val">~${Math.round(totalMass * 2.3)} л</div><div class="stat-lbl">Топливо на 100 км марша</div></div>
              </div>
              <button class="ui-btn" onclick="Object.keys(fullLogCounts).forEach(k => delete fullLogCounts[k]); showLogisticsPage(true);">Сбросить ведомость ✕</button>
            </div>
          </div>
        </div>
      `;

      const inp = document.getElementById('log-filter-inp');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
        inp.oninput = () => {
          logSearchQuery = inp.value;
          window.showLogisticsPage(true);
        };
      }

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'logistics' }, '', '#logistics');
    };
  })();
} catch (err) { console.error(err); }

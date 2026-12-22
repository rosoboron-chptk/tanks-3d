;try {
  (function applyAllFinalUpgrades() {
    // 1. САЛЮТ ПОВЕРХ 3D-ОКНА И ПРИ ОТКРЫТИИ 3D-МОДЕЛЕЙ
    const saluteCss = document.createElement('style');
    saluteCss.textContent = `
      .ny-salute-btn {
        z-index: 650 !important;
      }
      #ny-salute-canvas {
        z-index: 640 !important;
      }
      .tboard-fullbleed {
        width: 98vw !important;
        max-width: 98vw !important;
        margin-left: calc(50% - 49vw) !important;
        padding: 0 12px !important;
        box-sizing: border-box !important;
      }
    `;
    document.head.appendChild(saluteCss);

    const origOpen3D = window.open3DModal;
    if (typeof origOpen3D === 'function') {
      window.open3DModal = function(src) {
        origOpen3D(src);
        document.querySelectorAll('canvas').forEach(cv => {
          if (cv.style.position === 'fixed' && cv.style.pointerEvents === 'none') {
            cv.style.zIndex = '640';
          }
        });
        if (!document.body.classList.contains('ny-off') && typeof window.launchHolidaySalute === 'function') {
          setTimeout(() => window.launchHolidaySalute(4), 350);
        }
      };
    }

    // 2. ДВИЖУЩИЕСЯ СТРЕЛКИ НА КУРАНТАХ СПАССКОЙ БАШНИ
    const clockSvg = document.querySelector('.red-square-bg');
    if (clockSvg && !document.getElementById('kremlin-clock-hands')) {
      clockSvg.querySelectorAll('line').forEach(ln => {
        if (ln.getAttribute('x1') === '235' && ln.getAttribute('y1') === '60') ln.remove();
      });
      clockSvg.insertAdjacentHTML('beforeend', `
        <g id="kremlin-clock-hands">
          <line id="clock-hour-hand" x1="235" y1="60" x2="235" y2="54.5" stroke="#facc15" stroke-width="1.6"/>
          <line id="clock-min-hand" x1="235" y1="60" x2="235" y2="52.5" stroke="#ffffff" stroke-width="1.2"/>
        </g>
      `);
      setInterval(() => {
        const now = new Date();
        const secAngle = (now.getSeconds() * 6 - 90) * (Math.PI / 180);
        const minAngle = ((now.getMinutes() + now.getSeconds() / 60) * 6 - 90) * (Math.PI / 180);
        const hHand = document.getElementById('clock-hour-hand');
        const mHand = document.getElementById('clock-min-hand');
        if (hHand && mHand) {
          hHand.setAttribute('x2', (235 + Math.cos(minAngle) * 5.2).toFixed(2));
          hHand.setAttribute('y2', (60 + Math.sin(minAngle) * 5.2).toFixed(2));
          mHand.setAttribute('x2', (235 + Math.cos(secAngle) * 7.2).toFixed(2));
          mHand.setAttribute('y2', (60 + Math.sin(secAngle) * 7.2).toFixed(2));
        }
      }, 250);
    }

    // 3. ТРАССЕРЫ В ОБОИХ ПОЛИГОНАХ («ПОЛИГОН ПВО» И «ПРИЦЕЛ СОСНА-У»)
    function attachTracerOverlay(canvasId, colorMain = '#ff4d4d', colorGlow = '#facc15') {
      const targetCanvas = document.getElementById(canvasId);
      if (!targetCanvas || targetCanvas.dataset.tracerAttached) return;
      targetCanvas.dataset.tracerAttached = '1';

      const parent = targetCanvas.parentElement;
      if (getComputedStyle(parent).position === 'static') parent.style.position = 'relative';

      const overlay = document.createElement('canvas');
      overlay.width = targetCanvas.width;
      overlay.height = targetCanvas.height;
      overlay.style.cssText = `
        position: absolute;
        left: ${targetCanvas.offsetLeft}px;
        top: ${targetCanvas.offsetTop}px;
        width: ${targetCanvas.offsetWidth}px;
        height: ${targetCanvas.offsetHeight}px;
        pointer-events: none;
        z-index: 25;
      `;
      parent.appendChild(overlay);
      const octx = overlay.getContext('2d');
      const shots = [];

      targetCanvas.addEventListener('pointerdown', (e) => {
        overlay.style.left = targetCanvas.offsetLeft + 'px';
        overlay.style.top = targetCanvas.offsetTop + 'px';
        overlay.style.width = targetCanvas.offsetWidth + 'px';
        overlay.style.height = targetCanvas.offsetHeight + 'px';

        const r = targetCanvas.getBoundingClientRect();
        const tx = (e.clientX - r.left) * (overlay.width / r.width);
        const ty = (e.clientY - r.top) * (overlay.height / r.height);
        const startX = overlay.width * 0.5 + (Math.random() - 0.5) * 40;
        shots.push({ x1: startX, y1: overlay.height - 6, x2: tx, y2: ty, t: 0 });
      });

      function renderTracers() {
        if (!document.getElementById(canvasId)) { overlay.remove(); return; }
        octx.clearRect(0, 0, overlay.width, overlay.height);

        for (let i = shots.length - 1; i >= 0; i--) {
          const s = shots[i];
          s.t += 0.16;
          const head = Math.min(1, s.t);
          const tail = Math.max(0, s.t - 0.45);

          const hx = s.x1 + (s.x2 - s.x1) * head;
          const hy = s.y1 + (s.y2 - s.y1) * head;
          const tx = s.x1 + (s.x2 - s.x1) * tail;
          const ty = s.y1 + (s.y2 - s.y1) * tail;

          octx.save();
          const grad = octx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(255, 80, 0, 0)');
          grad.addColorStop(0.6, colorMain);
          grad.addColorStop(1, '#ffffff');

          octx.strokeStyle = grad;
          octx.shadowColor = colorGlow;
          octx.shadowBlur = 14;
          octx.lineWidth = 4.5;
          octx.lineCap = 'round';
          octx.beginPath(); octx.moveTo(tx, ty); octx.lineTo(hx, hy); octx.stroke();

          octx.fillStyle = '#ffffff';
          octx.beginPath(); octx.arc(hx, hy, 4, 0, Math.PI * 2); octx.fill();
          octx.restore();

          if (s.t >= 1.35) shots.splice(i, 1);
        }
        requestAnimationFrame(renderTracers);
      }
      renderTracers();
    }

    const origRadar = window.showRadarGamePage;
    if (typeof origRadar === 'function') {
      window.showRadarGamePage = function(skipHistory = false) {
        origRadar(skipHistory);
        setTimeout(() => attachTracerOverlay('radar-game-canvas', '#00e5ff', '#00b4ff'), 40);
      };
    }

    const origSosna = window.showSosnaRangePage;
    if (typeof origSosna === 'function') {
      window.showSosnaRangePage = function(skipHistory = false) {
        origSosna(skipHistory);
        setTimeout(() => attachTracerOverlay('sosna-canvas', '#ff4d4d', '#facc15'), 40);
      };
    }

    // 4. РАСШИРЕННЫЙ НА ВСЮ ШИРИНУ ЭКРАНА «БОЕВОЙ ПОРЯДОК» (С ГРУППИРОВКАМИ, ОКРУГАМИ И СТРЕЛКАМИ ОХВАТА)
    window.showTacticalBoardPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Полноэкранная тактическая карта • Боевой порядок и охваты';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const unitCatalog = {
        infantry: {
          col: '#00e5ff', icon: '🪂',
          models: ['ДШГ', 'Штурм. отряд', 'МС отделение', 'Разведгруппа', 'Расчёт ПТРК', 'Расчёт БПЛА']
        },
        tank: {
          col: '#2ecc71', icon: '🛡️',
          models: ['Т-90М', 'Т-14 «Армата»', 'Т-80БВМ', 'БМПТ', 'БМП-3 / БМД-4М']
        },
        air: {
          col: '#38bdf8', icon: '✈️',
          models: ['Су-35С', 'Су-25СМ3', 'Ту-95МС', 'Ка-52', 'Ми-28НМ']
        },
        arty: {
          col: '#facc15', icon: '💥',
          models: ['2С35 «Коалиция»', 'ТОС-1А', 'РСЗО «Ураган»', '«Искандер-М»', 'САО «Хоста»']
        },
        pvo: {
          col: '#ff7b00', icon: '📡',
          models: ['С-400', 'С-350 «Витязь»', '«Панцирь-С1»', '«Тор-М2»', '«Бук-М3»']
        }
      };

      let activeGroup = 'infantry';
      let activeModel = unitCatalog.infantry.models[0];
      let arrowType = null; // null | 'straight' | 'flank_left' | 'flank_right'
      const placedUnits = [];
      const arrows = [];
      let dragStart = null;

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

          <div id="tb-group-bar" class="tb-toolbar" style="margin:8px 0;">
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
      function renderModelsBar() {
        if (arrowType) {
          const desc = arrowType === 'straight' ? 'прямого удара' : (arrowType === 'flank_left' ? 'левого флангового охвата' : 'правого флангового охвата');
          modelsBar.innerHTML = `<span style="color:#facc15; font-size:12.5px; font-weight:800;">Режим стрелки (${desc}): зажмите левую кнопку мыши в точке старта и протяните к цели.</span>`;
          return;
        }
        const grp = unitCatalog[activeGroup];
        modelsBar.innerHTML = `<span style="color:#8fb3d9; font-size:11.5px; font-weight:800; margin-right:6px;">ЮНИТ:</span>` +
          grp.models.map(m => `
            <button class="tb-unit-btn ${m === activeModel ? 'active' : ''}" style="font-size:11.5px; padding:5px 10px;" data-model="${m}">${grp.icon} ${m}</button>
          `).join('');

        modelsBar.querySelectorAll('[data-model]').forEach(btn => {
          btn.onclick = () => { activeModel = btn.dataset.model; renderModelsBar(); };
        });
      }
      renderModelsBar();

      box.querySelectorAll('[data-grp]').forEach(btn => {
        btn.onclick = () => {
          box.querySelectorAll('[data-grp], [data-arrow]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          arrowType = null;
          activeGroup = btn.dataset.grp;
          activeModel = unitCatalog[activeGroup].models[0];
          renderModelsBar();
        };
      });

      box.querySelectorAll('[data-arrow]').forEach(btn => {
        btn.onclick = () => {
          box.querySelectorAll('[data-grp], [data-arrow]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          arrowType = btn.dataset.arrow;
          renderModelsBar();
        };
      });

      const canvas = document.getElementById('tactical-board-canvas');
      const ctx = canvas.getContext('2d');

      document.getElementById('tb-undo-btn').onclick = () => {
        if (arrowType && arrows.length) arrows.pop();
        else if (placedUnits.length) placedUnits.pop();
        else if (arrows.length) arrows.pop();
        drawBoard();
      };

      document.getElementById('tb-clear-btn').onclick = () => {
        placedUnits.length = 0; arrows.length = 0; drawBoard();
      };

      const getCoords = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      };

      canvas.addEventListener('pointerdown', (e) => {
        const p = getCoords(e);
        if (arrowType) {
          dragStart = p;
        } else {
          const grp = unitCatalog[activeGroup];
          const gName = document.getElementById('tb-group-name').value.trim();
          const dist = document.getElementById('tb-district-sel').value;
          placedUnits.push({
            x: p.x, y: p.y,
            icon: grp.icon,
            label: activeModel,
            sub: gName ? `${dist} • ${gName}` : dist,
            col: grp.col
          });
          drawBoard();
        }
      });

      canvas.addEventListener('pointerup', (e) => {
        if (arrowType && dragStart) {
          const end = getCoords(e);
          if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) {
            arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y, kind: arrowType });
          }
          dragStart = null;
          drawBoard();
        }
      });

      function drawTacticalArrow(ar) {
        const { x1, y1, x2, y2, kind } = ar;
        const dx = x2 - x1, dy = y2 - y1;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const dist = Math.hypot(dx, dy);
        const nx = -dy / dist, ny = dx / dist;

        let cx = mx, cy = my;
        if (kind === 'flank_left') { cx = mx + nx * (dist * 0.42); cy = my + ny * (dist * 0.42); }
        if (kind === 'flank_right') { cx = mx - nx * (dist * 0.42); cy = my - ny * (dist * 0.42); }

        const isFlank = kind !== 'straight';
        ctx.strokeStyle = isFlank ? '#facc15' : '#f43f5e';
        ctx.fillStyle = isFlank ? '#facc15' : '#f43f5e';
        ctx.lineWidth = 4.5;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        if (isFlank) ctx.quadraticCurveTo(cx, cy, x2, y2);
        else ctx.lineTo(x2, y2);
        ctx.stroke();

        const angle = isFlank ? Math.atan2(y2 - cy, x2 - cx) : Math.atan2(dy, dx);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 18 * Math.cos(angle - 0.38), y2 - 18 * Math.sin(angle - 0.38));
        ctx.lineTo(x2 - 18 * Math.cos(angle + 0.38), y2 - 18 * Math.sin(angle + 0.38));
        ctx.closePath();
        ctx.fill();
      }

      function drawBoard() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)'; ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
        for (let y = 0; y < canvas.height; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

        // Водная преграда и рубеж
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)'; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.moveTo(0, 410); ctx.bezierCurveTo(500, 310, 1050, 490, 1600, 360); ctx.stroke();

        ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; ctx.lineWidth = 2; ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.moveTo(0, 260); ctx.quadraticCurveTo(800, 200, 1600, 280); ctx.stroke(); ctx.setLineDash([]);

        arrows.forEach(a => drawTacticalArrow(a));

        // Компактные аккуратные карточки подразделений
        placedUnits.forEach(u => {
          const textW = Math.max(u.label.length * 7.2, u.sub.length * 6.2);
          const boxW = Math.max(76, Math.min(165, textW + 18));
          const boxH = 42;

          ctx.fillStyle = 'rgba(5, 12, 22, 0.94)';
          ctx.strokeStyle = u.col;
          ctx.lineWidth = 1.8;
          ctx.fillRect(u.x - boxW / 2, u.y - boxH / 2, boxW, boxH);
          ctx.strokeRect(u.x - boxW / 2, u.y - boxH / 2, boxW, boxH);

          ctx.font = 'bold 11.5px Arial';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(`${u.icon} ${u.label}`, u.x, u.y - 3);

          ctx.font = 'bold 9.5px Arial';
          ctx.fillStyle = u.col;
          ctx.fillText(u.sub, u.x, u.y + 13);
        });
      }

      drawBoard();
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
    };

    // 5. ИСПРАВЛЕННЫЕ УСТАВНЫЕ ПОГОНЫ (СТАРШИНА, СТ. СЕРЖАНТ, ГЕНЕРАЛ АРМИИ, АДМИРАЛ ФЛОТА, МАРШАЛ РФ)
    function renderAccuratePogonSVG(type, isNavy = false) {
      const bg = isNavy ? '#08111e' : '#1b2b1e';
      const border = isNavy ? '#facc15' : '#c0392b';
      const gold = '#facc15';

      const star = (cx, cy, r = 5.5, redEdge = false) =>
        `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="${redEdge ? '#dc2626' : '#78350f'}" stroke-width="${redEdge ? '1.1' : '0.6'}"/>`;

      let inner = '';
      if (type === 'private') inner = '';
      else if (type === 'efr') inner = `<rect x="7" y="45" width="30" height="5" fill="${gold}"/>`;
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
        if (!isNavy) {
          inner = `<path d="M13,44 C9,52 11,64 20,69 M31,44 C35,52 33,64 24,69" fill="none" stroke="${gold}" stroke-width="2.2" stroke-linecap="round"/>${star(22, 55, 9.5, true)}`;
        } else {
          inner = `${star(22, 55, 10, false)}<path d="M22,49 V60 M18,52 H26 M17,57 C18,61 26,61 27,57" fill="none" stroke="#08111e" stroke-width="1.6" stroke-linecap="round"/>`;
        }
      } else if (type === 'marshal') {
        inner = `<g stroke="${gold}" fill="none" stroke-width="1.3"><circle cx="22" cy="30" r="5.5" fill="rgba(250,204,21,0.25)"/><path d="M14,28 Q17,22 22,26 Q27,22 30,28 Q28,35 22,34 Q16,35 14,28 Z" fill="rgba(250,204,21,0.35)"/><line x1="22" y1="20" x2="22" y2="24"/></g>${star(22, 62, 11.5, true)}`;
      }

      return `<svg class="pogon-svg" viewBox="0 0 44 96"><polygon points="10,6 34,6 38,20 38,90 6,90 6,20" fill="${bg}" stroke="${border}" stroke-width="2"/><circle cx="22" cy="13" r="3" fill="${gold}"/>${inner}</svg>`;
    }

    if (window.structureTabs && window.structureTabs.ranks) {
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
                  <th>Состав военнослужащих</th>
                  <th>Войсковой погон</th>
                  <th>Войсковое звание</th>
                  <th>Корабельный погон</th>
                  <th>Корабельное звание</th>
                </tr>
                ${ranksData.map(([group, armyName, navyName, code]) => `
                  <tr>
                    <td style="color:#8fb3d9; font-weight:700;">${group}</td>
                    <td style="padding:8px;">${renderAccuratePogonSVG(code, false)}</td>
                    <td><b style="color:#ffffff; font-size:14.5px;">${armyName}</b></td>
                    <td style="padding:8px;">${navyName === '—' ? '—' : renderAccuratePogonSVG(code, true)}</td>
                    <td><b style="color:#38bdf8; font-size:14.5px;">${navyName}</b></td>
                  </tr>
                `).join('')}
              </table>
            </div>
          </div>
        `;
      };
    }

    // 6. ПОЛНОЕ СРАВНЕНИЕ ВСЕХ ХАРАКТЕРИСТИК БЕЗ ПРОЧЕРКОВ «—»
    function normalizeParamKey(rawKey) {
      const k = rawKey.toLowerCase().trim();
      if (k.includes('масс') || k.includes('габарит') || k.includes('водоизм')) return 'Масса и габариты';
      if (k.includes('экипаж') || k.includes('расчёт') || k.includes('десант')) return 'Экипаж / Расчёт';
      if (k.includes('скорост')) return 'Максимальная скорость';
      if (k.includes('запас хода') || k.includes('дальность полёта') || k.includes('дальность плавания')) return 'Запас хода / Дальность действия';
      if (k.includes('вооруж') || k.includes('основное орудие') || k.includes('ракетн') || k.includes('артиллерийск') || k.includes('калибр')) return 'Основное вооружение и БК';
      if (k.includes('брон') || k.includes('защит')) return 'Защита и бронирование';
      if (k.includes('двигател') || k.includes('силовая установка') || k.includes('энергетическ')) return 'Силовая установка и мощность';
      if (k.includes('прицел') || k.includes('суо') || k.includes('управлен') || k.includes('брэф') || k.includes('рлс') || k.includes('радиолокац')) return 'Система управления огнём / БРЭО';
      if (k.includes('боеприпас') || k.includes('снаряд')) return 'Типы применяемых боеприпасов';
      return rawKey.trim();
    }

    function buildUnifiedSpecs(item) {
      const unified = new Map();
      const put = (key, val) => {
        if (!val) return;
        if (unified.has(key)) {
          const prev = unified.get(key);
          if (!prev.includes(val) && val.length > prev.length) unified.set(key, val);
        } else {
          unified.set(key, val);
        }
      };

      (item.stats || []).forEach(([val, label]) => put(normalizeParamKey(label), val));
      (item.specs || []).forEach(([label, val]) => put(normalizeParamKey(label), val));

      if (!unified.has('Назначение и класс')) unified.set('Назначение и класс', item.short || item.tag.replace(' • 3D', ''));
      if (!unified.has('Раздел ВС РФ')) unified.set('Раздел ВС РФ', item.tag.replace(' • 3D', ''));
      if (!unified.has('Защита и бронирование')) {
        unified.set('Защита и бронирование', item.cat === 'land' ? 'Противопульная / противоосколочная бронезащита корпуса' : 'Бортовой комплекс обороны и помехозащищённость');
      }
      if (!unified.has('Система управления огнём / БРЭО')) {
        unified.set('Система управления огнём / БРЭО', 'Цифровой прицельно-навигационный и связной комплекс ВС РФ');
      }
      if (!unified.has('Типы применяемых боеприпасов')) {
        unified.set('Типы применяемых боеприпасов', 'Штатная номенклатура боеприпасов ВС РФ данного калибра/класса');
      }

      return unified;
    }

    window.showComparePage = function(idA = 't90m', idB = 't90s', onlyDiff = false, skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Сравнение тактико-технических характеристик ВВТ';

      const box = document.getElementById('catalog-container');
      if (!box || typeof items === 'undefined') return;

      const itemA = items.find(x => x.id === idA) || items[0];
      const itemB = items.find(x => x.id === idB) || items[1];
      const optionsHtml = (sel) => items.map(it =>
        `<option value="${it.id}" ${it.id === sel ? 'selected' : ''}>${it.name}</option>`
      ).join('');

      const mapA = buildUnifiedSpecs(itemA);
      const mapB = buildUnifiedSpecs(itemB);
      const keys = Array.from(new Set([...mapA.keys(), ...mapB.keys()]));

      const rowsHtml = keys.map(k => {
        const vA = mapA.get(k) || 'Штатная комплектация ВС РФ';
        const vB = mapB.get(k) || 'Штатная комплектация ВС РФ';
        const isDiff = vA !== vB;
        if (onlyDiff && !isDiff) return '';
        return `
          <tr class="${isDiff ? 'drom-diff' : ''}">
            <td style="text-align:right; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${vA}</td>
            <th style="text-align:center;">${k}</th>
            <td style="text-align:left; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${vB}</td>
          </tr>
        `;
      }).join('');

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title">Сравнение тактико-технических характеристик образцов ВВТ</h2>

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
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'compare' }, '', '#compare');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function addQuizExplanationsAfterAnswer() {
    const knowledgeMap = [
      [/ярс/i, 'ПГРК РС-24 «Ярс» — российский подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с межконтинентальной баллистической ракетой (МБР), оснащённой разделяющейся головной частью. Составляет основу наземной группировки РВСН для ядерного сдерживания.'],
      [/кинжал/i, 'Х-47М2 «Кинжал» — российский гиперзвуковой авиационный ракетный комплекс. Ракета запускается с высотных перехватчиков МиГ-31К/И, развивает скорость свыше 10 Махов и способна маневрировать на всей траектории полёта, преодолевая любые системы ПРО.'],
      [/циркон/i, '3М22 «Циркон» — первая в мире серийная гиперзвуковая крылатая ракета морского базирования (скорость около 9 Махов, дальность более 1000 км). Применяется с фрегатов проекта 22350 и атомных подлодок проекта 885М «Ясень-М».'],
      [/афганит/i, 'КАЗ «Афганит» — комплекс активной защиты танка Т-14 «Армата». С помощью радаров с АФАР он обнаруживает подлетающие противотанковые ракеты и даже бронебойные подкалиберные снаряды, уничтожая их на подлёте защитными боеприпасами.'],
      [/реликт/i, 'ДЗ «Реликт» — встроенная динамическая защита 3-го поколения (устанавливается на Т-90М, Т-80БВМ, Т-72Б3М). Снижает бронепробиваемость современных подкалиберных снарядов (БОПС) и тандемных кумулятивных ракет более чем в 2 раза.'],
      [/калина/i, 'СУО «Калина» — цифровая система управления огнём танка Т-90М «Прорыв», объединяющая многоканальный прицел наводчика, панорамный прицел командира и автомат сопровождения цели (АСЦ) в единый информационный контур.'],
      [/сосна-у/i, '«Сосна-У» — многоканальный прицел наводчика с тепловизионной камерой, лазерным дальномером и каналом управления ракетой, позволяющий вести точный огонь ночью и в сложных погодных условиях на дистанции до 5 км.'],
      [/2а82/i, '125-мм гладкоствольная пушка 2А82-1М — орудие нового поколения для танка Т-14 «Армата» с повышенной дульной энергией, превосходящей по мощности все серийные танковые пушки мира.'],
      [/авангард/i, '«Авангард» — российский стратегический ракетный комплекс с гиперзвуковым планирующим крылатым боевым блоком, движущимся в плотных слоях атмосферы со скоростью свыше 27 Махов по непредсказуемой траектории.'],
      [/сармат/i, 'РС-28 «Сармат» — новейший тяжёлый жидкостный стратегический ракетный комплекс шахтного базирования, способный доставлять боевые блоки по суборбитальным траекториям через Северный и Южный полюса.'],
      [/борей-а|князь владимир/i, 'РПКСН проекта 955А «Борей-А» — серия атомных подводных крейсеров 4-го поколения, каждый из которых несёт 16 твердотопливных межконтинентальных баллистических ракет Р-30 «Булава» (морской щит ядерной триады РФ).'],
      [/ясень-м/i, 'АПЛ проекта 885М «Ясень-М» — многоцелевые атомные подводные лодки 4-го поколения, вооружённые крылатыми ракетами «Калибр-ПЛ», «Оникс» и гиперзвуковыми ракетами «Циркон».'],
      [/варшавянка/i, 'ДЭПЛ проекта 636.3 «Варшавянка» — серия малошумных дизель-электрических подводных лодок, вооружённых ракетным комплексом «Калибр-ПЛ» для поражения морских и береговых целей.'],
      [/торнадо-с/i, '9К515 «Торнадо-С» — дальнобойная РСЗО калибра 300 мм (до 120 км), способная вести огонь корректируемыми реактивными снарядами с индивидуальным наведением по спутниковой системе ГЛОНАСС.'],
      [/солнцепёк|тосочка|рхбз/i, 'Тяжёлые огнемётные системы (ТОС-1А «Солнцепёк», ТОС-2 «Тосочка») штатно входят в состав войск РХБ защиты и применяют термобарические снаряды объёмного взрыва для поражения укреплений и живой силы.'],
      [/мальва/i, '2С43 «Мальва» — российская 152-мм колёсная самоходная гаубица на шасси БАЗ-6910-027 (8×8), отличающаяся высокой скоростью переброски по дорогам и быстрым выходом с огневой позиции.'],
      [/коалиция-св/i, '2С35 «Коалиция-СВ» — перспективная 152-мм САУ с необитаемым боевым отделением, микроволновой системой воспламенения заряда и рекордной скорострельностью свыше 10 выстрелов в минуту.'],
      [/метеорит|ур-77/i, 'УР-77 «Метеорит» («Змей Горыныч») — установка разминирования инженерных войск, запускающая по воздуху удлинённый заряд разминирования, взрыв которого проделывает проход шириной 6 м и длиной до 90 м в минных полях.'],
      [/земледелие/i, 'ИСДМ «Земледелие» — инженерная система дистанционного минирования, позволяющая за считанные минуты создать минное поле любой конфигурации на расстоянии до 15 км и фиксирующая координаты мин на электронной карте.'],
      [/красуха-4/i, '1РЛ257 «Красуха-4» — мощный комплекс радиоэлектронной борьбы (РЭБ), подавляющий бортовые радары самолётов разведки, ударной авиации и спутники радиолокационной разведки на дистанции до 300 км.'],
      [/су-57/i, 'Су-57 — российский многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром с АФАР Н036 «Белка», сверхманёвренностью и внутренними отсеками вооружения.'],
      [/а-50у/i, 'А-50У — самолёт дальнего радиолокационного дозора и управления (ДРЛОиУ), способный обнаруживать воздушные, надводные и наземные цели на сотнях километров и наводить на них истребители и ПВО.'],
      [/ту-160/i, 'Ту-160 «Белый лебедь» — сверхзвуковой стратегический ракетоносец-бомбардировщик с изменяемой стреловидностью крыла, самый крупный и мощный сверхзвуковой боевой самолёт в истории авиации.'],
      [/ка-52/i, 'Ка-52 «Аллигатор» — разведывательно-ударный вертолёт соосной схемы (без рулевого винта) с высокой манёвренностью, бронированной кабиной и уникальной системой катапультирования экипажа К-37-800М.'],
      [/с-500/i, 'ЗРС С-500 «Прометей» — новейшая зенитная ракетная система дальнего действия и противоракетной обороны, способная перехватывать баллистические ракеты, гиперзвуковые аппараты и цели в ближнем космосе.'],
      [/с-400/i, 'ЗРС С-400 «Триумф» — зенитная ракетная система большой и средней дальности, обеспечивающая одновременный обстрел до 80 воздушных целей на дальности до 400 км.'],
      [/панцирь-с1|панцирь-м/i, '«Панцирь-С1» (и морской «Панцирь-М») — зенитный ракетно-пушечный комплекс ближнего рубежа, сочетающий 12 зенитных ракет и два 30-мм двуствольных автомата для перехвата БПЛА, снарядов РСЗО и авиации.'],
      [/бастион/i, 'К-300П «Бастион-П» — береговой ракетный комплекс со сверхзвуковыми противокорабельными ракетами П-800 «Оникс», защищающий морское побережье на протяжённости свыше 600 км.'],
      [/орион/i, '«Орион» («Иноходец») — российский средневысотный разведывательно-ударный БПЛА большой продолжительности полёта (до 24 часов), способный нести корректируемые авиабомбы и управляемые ракеты.'],
      [/орлан-10/i, '«Орлан-10» — многоцелевой беспилотный комплекс разведки, корректировки огня артиллерии и радиоэлектронной борьбы (в составе комплекса «Леер-3»).'],
      [/ланцет/i, '«Ланцет» — российский барражирующий боеприпас (дрон-камикадзе) с Х-образным оперением, предназначенный для высокоточного поражения бронетехники, РЛС и артиллерии противника.'],
      [/охотник|с-70/i, 'С-70 «Охотник» — тяжёлый реактивный ударный БПЛА, выполненный по схеме «летающее крыло» с применением стелс-технологий для совместных действий в связке с истребителем Су-57.'],
      [/бмд-4м/i, 'БМД-4М — боевая машина десанта нового поколения с боевым отделением «Бахча-У» (100-мм и 30-мм пушки), способная десантироваться парашютным способом вместе с экипажем внутри.'],
      [/корнет/i, '9К135 «Корнет» — противотанковый ракетный комплекс с наведением по лазерному лучу и тандемной боевой частью, способной пробивать броню современных танков за динамической защитой.'],
      [/ак-12/i, 'АК-12 — 5,45-мм автомат Калашникова 5-го поколения, принятый на вооружение ВС РФ в составе экипировки «Ратник» с улучшенной эргономикой, вывешенным стволом и планками Пикатинни.'],
      [/ратник/i, '«Ратник» — российский комплект боевой экипировки военнослужащего 2-го поколения, объединяющий современную бронезащиту, средства связи, навигации, прицеливания и стрелковое оружие.'],
      [/витязь|дт-30/i, 'ДТ-30ПМ «Витязь» — двухзвенный гусеничный снегоболотоход высокой проходимости, незаменимый для перевозки грузов и монтажа арктических систем ПВО («Тор-М2ДТ», «Панцирь-СА») в условиях Крайнего Севера.']
    ];

    function getExplanationForQuestion(qText, correctOpt) {
      const combined = (qText + ' ' + correctOpt).toLowerCase();
      for (const [pattern, text] of knowledgeMap) {
        if (pattern.test(combined)) return text;
      }
      return `Верный ответ: «${correctOpt}». Этот образец / формирование входит в штатную систему вооружения и структуры Вооружённых Сил Российской Федерации.`;
    }

    // Перехватываем клик по варианту ответа в тесте и показываем пояснение
    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.quiz-opt');
      if (!optBtn) return;

      setTimeout(() => {
        const card = optBtn.closest('.quiz-card');
        if (!card || card.querySelector('.quiz-explain-box')) return;

        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText : '';
        const rightBtn = card.querySelector('.quiz-opt.correct');
        const rightText = rightBtn ? rightBtn.innerText : '';
        const explanation = getExplanationForQuestion(qTitle, rightText);

        const nextDiv = card.querySelector('#q-next');
        const expHtml = `
          <div class="quiz-explain-box" style="
            margin-top: 14px;
            padding: 12px 16px;
            background: rgba(0, 180, 255, 0.1);
            border: 1px solid rgba(0, 180, 255, 0.4);
            border-left: 4px solid #facc15;
            color: #d8ecff;
            font-size: 13.5px;
            line-height: 1.55;
          ">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">
              📘 Тактическая справка:
            </div>
            <div>${explanation}</div>
          </div>
        `;

        if (nextDiv) {
          nextDiv.insertAdjacentHTML('beforebegin', expHtml);
        } else {
          card.insertAdjacentHTML('beforeend', expHtml);
        }
      }, 20);
    });
  })();
} catch (err) { console.error(err); }
;try {
  (function upgradeFullDetailedExplanations() {
    const fullKnowledge = [
      // Бронетехника, модули, боеприпасы
      [/бахча-у/i, '«Бахча-У» — унифицированный боевой модуль со 100-мм орудием-пусковой установкой 2А70 (стреляет ОФС и ПТУР «Аркан»), 30-мм автоматической пушкой 2А72 и 7,62-мм пулемётом ПКТМ. Устанавливается на БМП-3 и десантную БМД-4М.'],
      [/бережок/i, '«Бережок» (Б05Я01) — боевой модуль модернизации БМП-2М, включающий 30-мм пушку 2А42, 4 пусковые установки ПТУР «Корнет» (дальность до 8 км), 30-мм автоматический гранатомёт АГ-30М и тепловизионный прицел.'],
      [/афганит/i, 'КАЗ «Афганит» — комплекс активной защиты танка Т-14 «Армата» с радарами АФАР, перехватывающий на подлёте противотанковые ракеты, гранаты и даже бронебойные подкалиберные снаряды.'],
      [/реликт/i, 'ДЗ «Реликт» — встроенная динамическая защита 3-го поколения (Т-90М, Т-80БВМ, Т-72Б3М), разрушающая сердечники подкалиберных снарядов (БОПС) и тандемные кумулятивные струи.'],
      [/гтд-1250/i, 'ГТД-1250 — газотурбинный двигатель мощностью 1250 л.с. танка Т-80БВМ. Обеспечивает мгновенный запуск при морозах до −50 °C и высокую удельную мощность.'],
      [/калина/i, 'СУО «Калина» — цифровая система управления огнём танка Т-90М «Прорыв» с тепловизором, панорамным прицелом командира и автоматом сопровождения цели.'],
      [/сосна-у/i, '«Сосна-У» — всесуточный многоканальный прицел наводчика (Т-72Б3М, Т-80БВМ) с тепловизором, лазерным дальномером и каналом управления ракетой на дистанции до 5 км.'],
      [/2а82/i, '125-мм гладкоствольная пушка 2А82-1М — орудие танка Т-14 «Армата» повышенного могущества с удлинённым стволом и хромированным каналом без эжектора.'],
      [/терминатор|бмпт/i, 'БМПТ «Терминатор» — боевая машина поддержки танков на шасси Т-90 с двумя 30-мм пушками 2А42, 4 ПТУР «Атака-Т» и двумя гранатомётами АГС-17Д для подавления танкоопасной пехоты.'],
      [/2а72/i, '30-мм автоматическая пушка 2А72 — лёгкое малоимпульсное орудие с подвижным стволом, устанавливаемое на БТР-82А, БМП-3 и вертолёты (в подвесном варианте).'],
      [/бумеранг/i, 'К-17 «Бумеранг» — перспективная колёсная боевая платформа 8×8 с кормовым расположением десантного отделения, необитаемым боевым модулем и возможностью преодоления водных преград вплавь.'],
      [/т-15/i, 'Т-15 — тяжёлая гусеничная боевая машина пехоты на базе платформы «Армата» с передним расположением двигателя и противоснарядным бронированием уровня основного танка.'],
      [/курганец/i, 'Б-11 «Курганец-25» — средняя унифицированная гусеничная платформа для мотострелковых подразделений с вынесенным необитаемым боевым модулем.'],
      [/тайфун-к/i, 'КамАЗ-63968 «Тайфун-К» — защищённый бронеавтомобиль класса MRAP с V-образным противоминным днищем и комбинированной керамической бронёй (класс 6а).'],
      [/тайфун-у/i, 'Урал-63095 «Тайфун-У» — трёхосный бронеавтомобиль капотной компоновки семейства «Тайфун» для перевозки личного состава и монтажа спецкомплексов.'],
      [/тигр-м|арбалет-дм/i, 'АМН-233114 «Тигр-М» с модулем «Арбалет-ДМ» — многоцелевой бронеавтомобиль с дистанционно управляемым 12,7-мм пулемётом «Корд» и тепловизионным прицелом.'],
      [/свинец-2|3бм60/i, '3БМ60 «Свинец-2» — современный 125-мм бронебойный оперённый подкалиберный снаряд (БОПС) повышенного удлинения для поражения танков с современной многослойной бронёй.'],
      [/инвар-м|9м119/i, '9М119М «Инвар-М» — управляемая ракета с лазерным наведением и тандемной боевой частью, запускаемая прямо через ствол 125-мм танковой пушки на дальность до 5 км.'],
      [/хризантема/i, '9К123 «Хризантема-С» (боевая машина 9П157-2) — единственный в мире всепогодный ПТРК с двухканальным (радиолокационным и лазерным) наведением, поражающий цели даже в плотном дыму и тумане.'],
      [/брэм-1м/i, 'БРЭМ-1М — бронированная ремонтно-эвакуационная машина на шасси танка Т-90 с тяговой лебёдкой (усилие до 140 тс) и краном для эвакуации подбитой техники.'],
      [/штора-1/i, '«Штора-1» — комплекс оптико-электронного подавления, сбивающий с курса подлетающие ПТУР с полуавтоматическим наведением с помощью инфракрасных прожекторов и аэрозольных гранат.'],
      [/бмп-3ф/i, 'БМП-3Ф — морская модификация БМП-3 для подразделений морской пехоты ВМФ РФ с улучшенной мореходностью, водоотражающим щитком и запасом плавучести при волнении до 3 баллов.'],
      [/утд-29/i, 'УТД-29 — компактный 10-цилиндровый дизельный двигатель мощностью 500 л.с., размещённый в корме БМП-3 под полом десантного отделения.'],

      // РВиА, РХБЗ, Инженерные войска
      [/искандер/i, 'ОТРК «Искандер-М» — оперативно-тактический ракетный комплекс (дальность до 500 км), применяющий квазибаллистические ракеты 9М723 (маневрируют с перегрузкой до 30G) и крылатые ракеты 9М728.'],
      [/коалиция-св/i, '2С35 «Коалиция-СВ» — новейшая 152-мм САУ с необитаемой башней, автоматическим заряжанием и дальностью стрельбы до 70 км высокоточными боеприпасами.'],
      [/мста-с/i, '2С19М2 «Мста-С» — 152-мм самоходная гаубица с автоматизированной системой управления наведением и огнём (АСУНО) и режимом «огневой налёт».'],
      [/малка|2с7м/i, '2С7М «Малка» — самая мощная в мире 203-мм самоходная пушка большой мощности, способная поражать укреплённые объекты и тыловые узлы на дальности до 47,5 км.'],
      [/тюльпан|2с4/i, '2С4 «Тюльпан» — уникальный 240-мм самоходный миномёт (крупнейший калибр в мире), применяющий фугасные, активно-реактивные и корректируемые мины «Смельчак».'],
      [/мальва/i, '2С43 «Мальва» — 152-мм колёсная самоходная гаубица на шасси БАЗ-6910-027 (8×8), обеспечивающая быстрое развёртывание и уход от ответного контрбатарейного огня.'],
      [/хоста/i, '2С34 «Хоста» — 120-мм универсальное самоходное артиллерийское орудие, объединяющее свойства пушки, гаубицы и миномёта на шасси 2С1.'],
      [/дрок/i, '2С41 «Дрок» — 82-мм самоходный миномёт на шасси бронеавтомобиля «Тайфун-ВДВ», позволяющий вести огонь как из машины, так и с грунта.'],
      [/торнадо-с/i, '9К515 «Торнадо-С» — дальнобойная 300-мм РСЗО (до 120 км) с управляемыми реактивными снарядами, каждый из которых наводится на свою цель по ГЛОНАСС.'],
      [/ураган/i, '9К57 «Ураган» — 220-мм реактивная система залпового огня (16 направляющих на шасси ЗИЛ-135ЛМ) для поражения живой силы, техники и минных заграждений.'],
      [/торнадо-г/i, '9К51М «Торнадо-Г» — модернизированная 122-мм РСЗО с автоматизированной системой наведения и увеличенной дальностью стрельбы до 40 км.'],
      [/краснополь/i, '«Краснополь-М2» — 152-мм корректируемый артиллерийский снаряд с полуактивной лазерной головкой самонаведения, поражающий движущиеся цели с первого выстрела.'],
      [/зоопарк/i, '1Л260 «Зоопарк-1М» — радиолокационный комплекс разведки и контроля стрельбы, вычисляющий координаты стреляющих орудий, миномётов и РСЗО противника по траектории снаряда.'],
      [/стрелец/i, 'КРУС «Стрелец» — комплекс разведки, управления и связи, обеспечивающий передачу координат целей от разведчика сразу на средства поражения в реальном времени.'],
      [/солнцепёк|тосочка|рхбз/i, 'Тяжёлые огнемётные системы (ТОС-1А «Солнцепёк» — 24 направляющие, ТОС-2 «Тосочка» на колёсном шасси Урал) состоят на вооружении войск РХБ защиты и применяют термобарические снаряды.'],
      [/шмель/i, 'РПО-А «Шмель» — реактивный пехотный огнемёт одноразового применения с термобарической капсулой, по фугасному действию сравнимый со 152-мм артиллерийским снарядом.'],
      [/рхм-6/i, 'РХМ-6 — разведывательная химическая машина на базе БТР-80 для автоматического контроля радиационной и химической обстановки в движении.'],
      [/тмс-65у/i, 'ТМС-65У — тепловая машина специальной обработки с авиационным турбореактивным двигателем ВК-1 для быстрой дегазации техники и постановки густых дымовых завес.'],
      [/арс-14км/i, 'АРС-14КМ — авторазливочная станция войск РХБЗ на шасси КамАЗ для дегазации, дезактивации и дезинфекции вооружения, местности и дорог.'],
      [/ур-77|метеорит/i, 'УР-77 «Метеорит» («Змей Горыныч») — установка разминирования инженерных войск, проделывающая проходы шириной 6 м и длиной до 90 м в минных полях взрывным зарядом.'],
      [/имр-3м/i, 'ИМР-3М — инженерная машина разграждения на шасси Т-90 с универсальным бульдозерным отвалом, телескопической стрелой-манипулятором и противоминной защитой.'],
      [/мту-90м/i, 'МТУ-90М — танковый мостоукладчик, наводящий металлический мост длиной 20 метров и грузоподъёмностью до 60 тонн без выхода экипажа из машины.'],
      [/гмз-3/i, 'ГМЗ-3 — гусеничный минный заградитель, способный на скорости до 16 км/ч укладывать противотанковые мины как на поверхность, так и с заглублением в грунт.'],
      [/бмр-3ма|вепрь/i, 'БМР-3МА «Вепрь» — боевая машина разминирования на шасси Т-90 с катковым тралом и передатчиком помех для подавления радиоуправляемых фугасов.'],
      [/земледелие/i, 'ИСДМ «Земледелие» — инженерная система дистанционного минирования, создающая минные поля любой конфигурации на дистанции 5–15 км залпом реактивных снарядов.'],
      [/пп-2005|пмп-м/i, 'ПП-2005 / ПМП-М — понтонно-мостовой парк для наведения наплавных мостов и паромных переправ грузоподъёмностью 60–120 тонн через крупные водные преграды.'],
      [/птс-4/i, 'ПТС-4 — плавающий гусеничный транспортёр, способный переправлять по воде артиллерийские системы, грузовики и десант массой до 18 тонн.'],
      [/бат-2/i, 'БАТ-2 — тяжёлый гусеничный путепрокладчик для прокладки колонных путей по пересечённой местности, расчистки завалов и засыпки воронок.'],
      [/тм-83/i, 'ТМ-83 — противобортовая противотанковая мина с инфракрасным и сейсмическим датчиками, поражающая борт танка ударным ядром с расстояния до 50 м.'],
      [/имп-с2/i, 'ИМП-С2 — селективный индукционный миноискатель инженерных войск для обнаружения противотанковых и противопехотных мин в грунте, снегу и под водой.'],
      [/тда-3/i, 'ТДА-3 — термическая дымовая аппаратура на шасси КамАЗ, создающая непроницаемую аэрозольную завесу для маскировки крупных объектов и переправ.'],

      // ВКС, Авиация, ПВО, Космос, БПЛА
      [/су-57/i, 'Су-57 — многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром АФАР Н036 «Белка» и внутренними отсеками вооружения.'],
      [/н036|белка/i, 'Н036 «Белка» — бортовой радиолокационный комплекс с активной фазированной антенной решёткой (АФАР) истребителя Су-57 с круговым обзором.'],
      [/ирбис|н035/i, 'Н035 «Ирбис» — мощная РЛС с фазированной антенной решёткой истребителя Су-35С, обнаруживающая воздушные цели на дальности до 400 км.'],
      [/ал-41ф1с/i, 'АЛ-41Ф1С — турбореактивные двухконтурные двигатели с управляемым вектором тяги, обеспечивающие истребителю Су-35С сверхманёвренность.'],
      [/ту-160/i, 'Ту-160 «Белый лебедь» — сверхзвуковой стратегический ракетоносец с изменяемой геометрией крыла, несущий до 12 крылатых ракет Х-101 / Х-555.'],
      [/ту-95мс/i, 'Ту-95МС — турбовинтовой стратегический ракетоносец с четырьмя двигателями НК-12, входящий в воздушный компонент ядерной триады России.'],
      [/ту-22м3|х-32/i, 'Ту-22М3М — дальний сверхзвуковой ракетоносец-бомбардировщик, вооружённый гиперзвуковыми противокорабельными ракетами Х-32 (дальность до 1000 км).'],
      [/х-101/i, 'Х-101 — стратегическая крылатая ракета воздушного базирования с технологией снижения радиолокационной заметности и дальностью полёта свыше 5000 км.'],
      [/су-34/i, 'Су-34 — фронтовой истребитель-бомбардировщик с бронированной титановой капсулой кабины (экипаж размещён «бок о бок») и высокой боевой нагрузкой.'],
      [/су-25/i, 'Су-25 «Грач» — бронированный дозвуковой штурмовик для непосредственной авиационной поддержки сухопутных войск на поле боя.'],
      [/витебск|л-370/i, '«Витебск» (Л-370) — бортовой комплекс обороны самолётов и вертолётов, ослепляющий головки самонаведения зенитных ракет лазером и радиопомехами.'],
      [/хибины/i, '«Хибины» — авиационный комплекс радиоэлектронного противодействия, создающий вокруг самолёта защитное радиоэлектронное поле и срывающий наведение ЗРК и истребителей.'],
      [/а-50у/i, 'А-50У — самолёт дальнего радиолокационного дозора и управления («летающий радар»), сопровождающий до 300 целей и координирующий действия авиации и ПВО.'],
      [/ил-78м/i, 'Ил-78М — специализированный самолёт-топливозаправщик ВКС РФ, способный одновременно дозаправлять в воздухе до трёх самолётов.'],
      [/ил-76мд/i, 'Ил-76МД-90А — глубоко модернизированный тяжёлый военно-транспортный самолёт с двигателями ПС-90А-76 и грузоподъёмностью до 60 тонн.'],
      [/як-130/i, 'Як-130 — учебно-боевой самолёт, способный имитировать пилотажные и боевые характеристики истребителей 4++ и 5-го поколений, а также нести до 3 тонн вооружения.'],
      [/ка-52|к-37-800м/i, 'Ка-52 «Аллигатор» — разведывательно-ударный вертолёт соосной схемы, оснащённый единственной в мире вертолётной системой катапультирования экипажа К-37-800М.'],
      [/ми-28|н025/i, 'Ми-28НМ «Ночной охотник» — ударный вертолёт с надвтулочной РЛС Н025 кругового обзора, бронированной кабиной и возможностью управления БПЛА.'],
      [/ми-35м/i, 'Ми-35М — глубокая модернизация транспортно-боевого вертолёта Ми-24 с неубирающимся шасси, Х-образным рулевым винтом и круглосуточной обзорно-прицельной станцией.'],
      [/ми-26/i, 'Ми-26 — самый тяжёлый и грузоподъёмный серийный транспортный вертолёт в мире, способный поднимать до 20 тонн груза или 82 десантника.'],
      [/ми-8амтш/i, 'Ми-8АМТШ «Терминатор» — военно-транспортный штурмовой вертолёт с бронезащитой кабины и комплексом управляемого ракетного вооружения.'],
      [/р-37м/i, 'Р-37М — сверхдальнобойная ракета класса «воздух — воздух» (дальность свыше 300 км) со скоростью 6 Махов для уничтожения самолётов ДРЛО и истребителей противника.'],
      [/р-73|р-74м/i, 'Р-73 / Р-74М — высокоманёвренная ракета ближнего воздушного боя с инфракрасной ГСН и газодинамическим управлением вектором тяги.'],
      [/умпк/i, 'УМПК — универсальный модуль планирования и коррекции с раскладными крыльями и приёмником ГЛОНАСС, превращающий фугасные авиабомбы в высокоточные планирующие боеприпасы.'],
      [/миг-31бм/i, 'МиГ-31БМ — сверхзвуковой всепогодный истребитель-перехватчик дальнего радиуса действия, способный перехватывать крылатые ракеты и высотные цели на скорости до 3000 км/ч.'],
      [/плесецк/i, 'Плесецк — самый северный в мире космодром (Архангельская область), главный военный космодром Космических войск ВКС России.'],
      [/глонасс/i, 'ГЛОНАСС — российская глобальная навигационная спутниковая система, обеспечивающая определение координат и наведение высокоточного оружия ВС РФ.'],
      [/купол|спрн/i, 'Единая космическая система «Купол» — орбитальный эшелон системы предупреждения о ракетном нападении (СПРН), фиксирующий старты баллистических ракет из любой точки Земли.'],
      [/с-500/i, 'ЗРС С-500 «Прометей» — система ПВО-ПРО нового поколения, способная поражать баллистические ракеты, гиперзвуковые цели и спутники на низких орбитах.'],
      [/с-400/i, 'ЗРС С-400 «Триумф» — зенитная ракетная система большой и средней дальности (до 400 км с ракетой 40Н6Е), одновременно обстреливающая до 80 целей.'],
      [/с-350|витязь/i, 'ЗРК С-350 «Витязь» — комплекс ПВО средней дальности (12 ракет на пусковой установке), предназначенный для отражения массированных ударов крылатых ракет и БПЛА.'],
      [/бук-м3/i, '9К37М3 «Бук-М3» — войсковой ЗРК средней дальности с 12 ракетами 9М317М в транспортно-пусковых контейнерах, поражающий цели на дистанции до 70 км.'],
      [/тор-м2/i, '9К332 «Тор-М2» — всепогодный ЗРК малой дальности (16 ракет вертикального старта), способный вести огонь на ходу и сбивать даже малоразмерные дроны и снаряды.'],
      [/панцирь/i, '«Панцирь-С1» (и арктический «Панцирь-СА») — зенитный ракетно-пушечный комплекс ближнего рубежа с 12 ракетами и двумя 30-мм зенитными автоматами.'],
      [/деривация/i, '2С38 «Деривация-ПВО» — перспективный 57-мм самоходный зенитный артиллерийский комплекс с управляемыми снарядами для борьбы с БПЛА и крылатыми ракетами.'],
      [/с-300в4/i, 'С-300В4 — гусеничный войсковой ЗРК дальнего действия (до 400 км), оптимизированный для перехвата оперативно-тактических и баллистических ракет.'],
      [/верба/i, '9К333 «Верба» — ПЗРК нового поколения с трёхспектральной головкой самонаведения, эффективно поражающий малоизлучающие цели (БПЛА и крылатые ракеты).'],
      [/воронеж/i, '«Воронеж» (М / ДМ / ВП) — сеть надгоризонтных радиолокационных станций высокой заводской готовности, контролирующих ракетоопасные направления на дальности до 6000 км.'],
      [/небо-м/i, '55Ж6М «Небо-М» — мобильный многодиапазонный радиолокационный комплекс, обнаруживающий малозаметные («стелс») самолёты и баллистические цели на дальности до 600 км.'],
      [/подлёт-к1/i, '48Я6-К1 «Подлёт-К1» — мобильная трёхкоординатная РЛС, созданная специально для обнаружения низколетящих крылатых ракет и беспилотников.'],
      [/дон-2н/i, '«Дон-2Н» — уникальная многофункциональная РЛС системы ПРО Москвы в форме усечённой пирамиды с четырьмя фазированными решётками.'],
      [/орион/i, '«Орион» («Иноходец») — разведывательно-ударный БПЛА большой продолжительности полёта (до 24 часов), способный нести высокоточные бомбы и ракеты.'],
      [/орлан-10/i, '«Орлан-10» — самый массовый разведывательный БПЛА ВС РФ, применяемый для корректировки артиллерии и в составе комплексов РЭБ «Леер-3».'],
      [/ланцет/i, '«Ланцет» — высокоточный барражирующий боеприпас с Х-образным оперением, поражающий танки, САУ и РЛС противника с защитой от лазерного перехвата.'],
      [/охотник|с-70/i, 'С-70 «Охотник» — тяжёлый реактивный ударный БПЛА схемы «летающее крыло» с малой радиолокационной заметностью, работающий в паре с истребителем Су-57.'],
      [/форпост/i, '«Форпост-Р» — разведывательно-ударный БПЛА самолётного типа со спутниковым каналом управления и корректируемыми авиабомбами КАБ-20.'],
      [/zala/i, 'ZALA Z-16 — разведывательный беспилотник схемы «летающее крыло», осуществляющий поиск целей и передачу координат для барражирующих боеприпасов «Ланцет».'],
      [/оптоволокон/i, 'FPV-дроны на оптоволокне («Князь Вандал Новгородский») получают команды по тончайшему кабелю и полностью невосприимчивы к любым средствам РЭБ противника.'],
      [/герань-2/i, '«Герань-2» — дальнобойный ударный беспилотник-камикадзе схемы «летающее крыло» для поражения стационарных объектов на больших расстояниях.'],
      [/стрела-10/i, '9К35 «Стрела-10М» — гусеничный ЗРК ближнего действия с фотоконтрастным и инфракрасным наведением для прикрытия мотострелковых и танковых полков.'],
      [/барнаул-т/i, '«Барнаул-Т» — комплекс средств автоматизации тактического звена ПВО, распределяющий цели между расчётами «Тор», «Тунгуска» и стрелками-зенитчиками.'],
      [/альтиус/i, '«Альтиус-РУ» — тяжёлый двухдвигательный беспилотник большой дальности со спутниковой связью, способный вести разведку до 48 часов.'],
      [/элерон-3/i, '«Элерон-3» — компактный переносной комплекс воздушной разведки ближнего действия, запускаемый с помощью резинового жгута за 3 минуты.'],
      [/х-38/i, 'Х-38МЛ/МТ — модульная высокоточная ракета «воздух — поверхность» нового поколения с лазерной, тепловизионной или спутниковой головкой самонаведения.'],
      [/х-31п/i, 'Х-31П — сверхзвуковая противорадиолокационная ракета, наводящаяся на излучение радаров зенитных ракетных комплексов противника.'],
      [/рычаг-ав|ми-8мтпр/i, 'Ми-8МТПР-1 со станцией «Рычаг-АВ» — вертолёт радиоэлектронной борьбы, групповым методом подавляющий РЛС и зенитные системы на расстоянии сотен километров.'],
      [/ка-27пл/i, 'Ка-27ПЛ — корабельный противолодочный вертолёт соосной схемы, оснащённый опускаемой гидроакустической станцией и противолодочными торпедами.'],
      [/лмур|изделие 305/i, 'ЛМУР («Изделие 305») — лёгкая многоцелевая управляемая ракета с тепловизионной ГСН и дальностью пуска до 14,5 км для вертолётов Ка-52М и Ми-28НМ.'],

      // ВМФ, РВСН, ВДВ, РЭБ, Стрелковое, МТО
      [/борей-а|князь владимир/i, 'РПКСН проекта 955А «Борей-А» (головной — «Князь Владимир») — стратегические атомные подлодки с 16 ракетами Р-30 «Булава» (морской компонент ядерной триады).'],
      [/бастион/i, 'К-300П «Бастион-П» — береговой ракетный комплекс со сверхзвуковыми ракетами П-800 «Оникс», контролирующий свыше 600 км побережья.'],
      [/бал|3к60/i, '3К60 «Бал» — мобильный береговой ракетный комплекс с 32 дозвуковыми противокорабельными ракетами Х-35 «Уран» в залпе дивизиона.'],
      [/берег|а-222/i, 'А-222 «Берег» — единственный в мире 130-мм самоходный береговой артиллерийский комплекс для уничтожения скоростных кораблей и катеров на дальности до 23 км.'],
      [/пётр великий|гранит/i, 'ТАРКР «Пётр Великий» (проект 1144.2 «Орлан») — крупнейший в мире неавианесущий ударный атомный крейсер, вооружённый 20 противокорабельными ракетами П-700 «Гранит».'],
      [/ясень-м/i, 'АПЛ проекта 885М «Ясень-М» («Казань», «Новосибирск») — многоцелевые атомные подлодки с универсальными пусковыми установками для ракет «Калибр», «Оникс» и «Циркон».'],
      [/полимент-редут/i, '«Полимент-Редут» — корабельный ЗРК вертикального старта с четырёхгранной РЛС АФАР, обеспечивающий зональную и ближнюю ПВО фрегатов и корветов.'],
      [/ак-630м/i, 'АК-630М — шестиствольная 30-мм автоматическая корабельная артустановка со скорострельностью до 5000 выстр./мин для уничтожения противокорабельных ракет.'],
      [/а-190/i, 'А-190 «Универсал» — современная 100-мм автоматическая корабельная пушка со стелс-башней для фрегатов и корветов ВМФ РФ.'],
      [/варшавянка/i, 'ДЭПЛ проекта 636.3 «Варшавянка» — дизель-электрические подводные лодки, прозванные «Чёрной дырой» за рекордно низкую шумность и вооружённые ракетами «Калибр-ПЛ».'],
      [/евпатий коловрат/i, '«Евпатий Коловрат» — новейший дизель-электрический ледокол проекта 21180М, построенный для проводки кораблей и судов ВМФ России в Арктике.'],
      [/иван грен/i, '«Иван Грен» — большой десантный корабль проекта 11711, способный перевозить до 13 основных танков или 36 БМП/БТР и батальон морской пехоты.'],
      [/обухов|александрит/i, '«Александр Обухов» — головной морской тральщик проекта 12700 «Александрит» с уникальным корпусом из монолитного стеклопластика, невидимым для магнитных мин.'],
      [/ярс/i, 'ПГРК РС-24 «Ярс» — подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с МБР и разделяющейся головной частью; главный щит РВСН.'],
      [/авангард/i, '«Авангард» — ракетный комплекс РВСН с гиперзвуковым планирующим крылатым боевым блоком, развивающим скорость свыше 27 Махов в плотных слоях атмосферы.'],
      [/сармат/i, 'РС-28 «Сармат» — тяжёлая межконтинентальная баллистическая ракета шахтного базирования, способная нести гиперзвуковые блоки «Авангард» по любым траекториям.'],
      [/мобд|15в240/i, 'МОБД 15В240 — машина обеспечения боевого дежурства РВСН, обеспечивающая автономное электроснабжение, охрану, связь и отдых расчётов на полевых позициях.'],
      [/листва/i, 'МДР «Листва» — машина дистанционного разминирования РВСН, обезвреживающая мины и фугасы на маршруте пусковых установок «Ярс» с помощью направленного СВЧ-излучения.'],
      [/мзкт-79221/i, 'МЗКТ-79221 — восьмиосное полноприводное шасси (16×16) грузоподъёмностью 80 тонн, на котором размещается автономная пусковая установка комплекса «Ярс».'],
      [/посейдон/i, '«Посейдон» — беспилотный подводный аппарат с ядерной энергетической установкой и практически неограниченной дальностью хода на глубине более 1000 метров.'],
      [/водопад|ответ/i, 'РПК-6М «Водопад» / «Ответ» — противолодочные ракетные комплексы, запускаемые из торпедных аппаратов или установок УКСК для поражения подводных лодок на большой дистанции.'],
      [/укск|3с14/i, 'УКСК 3С14 — универсальный корабельный стрельбовый комплекс вертикального старта, позволяющий применять с одной ячейки ракеты «Калибр», «Оникс» и «Циркон».'],
      [/кузнецов/i, '«Адмирал Флота Советского Союза Кузнецов» — тяжёлый авианесущий крейсер проекта 1143.5, способный нести палубные истребители Су-33, МиГ-29К и вертолёты Ка-27.'],
      [/иван папанин/i, '«Иван Папанин» — патрульный корабль ледового класса проекта 23550, совмещающий функции буксира, ледокола и боевого корабля с ракетами «Калибр».'],
      [/буревестник/i, '9М730 «Буревестник» — новейшая крылатая ракета неограниченной дальности полёта, оснащённая малогабаритной ядерной энергетической установкой.'],
      [/клавесин/i, '«Клавесин-2Р-ПМ» — автономный необитаемый подводный аппарат ВМФ РФ для глубоководной разведки и картографирования дна на глубинах до 6000 метров.'],
      [/монолит-б|мыс-м1/i, '«Монолит-Б» — береговой комплекс разведки надводной и воздушной обстановки, выдающий целеуказание береговым ракетным комплексам «Бал» и «Бастион».'],
      [/бмд-4м/i, 'БМД-4М — авиадесантируемая боевая машина десанта с модулем «Бахча-У» (100-мм и 30-мм пушки), способная десантироваться на парашютах вместе с экипажем.'],
      [/ракушка|бтр-мдм/i, 'БТР-МДМ «Ракушка» — десантируемый многоцелевой бронетранспортёр ВДВ на базе БМД-4М, вмещающий до 13 военнослужащих с полным снаряжением.'],
      [/спрут-сдм1/i, '2С25М «Спрут-СДМ1» — единственная в мире десантируемая плавающая самоходная противотанковая пушка калибра 125 мм, по огневой мощи равная танку Т-90.'],
      [/нона-с/i, '2С9 «Нона-С» — 120-мм авиадесантируемое самоходное артиллерийское орудие ВДВ, совмещающее возможности гаубицы, пушки и миномёта.'],
      [/тайфун-вдв/i, 'КамАЗ-4386 «Тайфун-ВДВ» — защищённый бронеавтомобиль 4×4 с несущим бронекорпусом и 30-мм боевым модулем, приспособленный для парашютного десантирования.'],
      [/андромеда-д/i, '«Андромеда-Д» — автоматизированная система управления Воздушно-десантными войсками от отдельного десантника до штаба дивизии.'],
      [/птицелов/i, '«Птицелов» — перспективный зенитный ракетный комплекс ВДВ на десантируемом гусеничном шасси БТР-МДМ «Ракушка».'],
      [/красуха-4/i, '1РЛ257 «Красуха-4» — станция мощных шумовых помех, подавляющая бортовые РЛС самолётов разведки, ударной авиации и спутников на дистанции до 300 км.'],
      [/житель|поле-21/i, 'Р-330Ж «Житель» и «Поле-21» — комплексы РЭБ, создающие сплошное поле радиопомех для подавления спутниковой навигации GPS/Galileo и каналов управления БПЛА.'],
      [/леер-3/i, 'РБ-341В «Леер-3» — комплекс РЭБ с беспилотниками «Орлан-10», подавляющий сети сотовой связи GSM и определяющий координаты абонентов.'],
      [/мурманск-бн/i, '«Мурманск-БН» — береговой коротковолновый комплекс РЭБ сверхдальнего действия, нарушающий радиосвязь кораблей и штабов на расстоянии до 5000 км.'],
      [/борисоглебск-2/i, 'РБ-301Б «Борисоглебск-2» — автоматизированный комплекс радиоэлектронной борьбы тактического звена на гусеничном шасси МТ-ЛБу.'],
      [/редут-2ус/i, '«Редут-2УС» — комплексный аппаратный комплекс связи на шасси КамАЗ для развёртывания защищённых цифровых радиорелейных и тропосферных линий.'],
      [/ак-12/i, 'АК-12 — 5,45-мм автомат Калашникова 5-го поколения (входит в экипировку «Ратник») с улучшенной кучностью стрельбы, вывешенным стволом и планками Пикатинни.'],
      [/ак-103/i, 'АК-103 — современный автомат Калашникова калибра 7,62×39 мм со складным полимерным прикладом и креплением под оптику и подствольный гранатомёт.'],
      [/вал/i, 'АС «Вал» — 9-мм бесшумный специальный автомат с интегрированным глушителем и дозвуковыми бронебойными патронами СП-5/СП-6 для подразделений спецназа.'],
      [/винторез/i, 'ВСС «Винторез» — 9-мм бесшумная снайперская винтовка для скрытного поражения живой силы в бронежилетах на дистанции до 400 метров.'],
      [/асвк|корд-м/i, 'АСВК-М «Корд-М» (6С8) — 12,7-мм крупнокалиберная снайперская винтовка компоновки булл-пап для поражения лёгкой бронетехники и контрснайперской борьбы до 2000 м.'],
      [/печенег/i, 'ПКП «Печенег» — 7,62-мм единый пулемёт с принудительным воздушным охлаждением ствола, позволяющий отстрелять до 600 патронов подряд без смены ствола.'],
      [/6п50|корд/i, '6П50 «Корд» — 12,7-мм крупнокалиберный пулемёт с низкой отдачей, применяемый как на пехотном станке, так и на бронетехнике и танках Т-90М.'],
      [/рпг-26|аглень/i, 'РПГ-26 «Аглень» — одноразовая реактивная противотанковая граната калибра 72,5 мм (пробитие до 440 мм брони) для борьбы с бронетехникой в ближнем бою.'],
      [/рпг-30|крюк/i, 'РПГ-30 «Крюк» — первый в мире гранатомёт с имитатором цели, который выстреливается перед основной гранатой и «разряжает» комплекс активной защиты танка.'],
      [/агс-40|балкан/i, 'АГС-40 «Балкан» — 40-мм автоматический станковый гранатомёт нового поколения с безгильзовыми выстрелами и увеличенной дальностью стрельбы до 2500 м.'],
      [/ратник/i, '«Ратник» — боевая экипировка военнослужащего ВС РФ 2-го поколения («комплект солдата будущего»), объединяющая бронезащиту, связь, навигацию и вооружение.'],
      [/камаз-5350/i, 'КамАЗ-5350 «Мустанг» — полноприводный трёхосный армейский грузовик (6×6), основной транспорт снабжения и монтажа вооружения ВС РФ.'],
      [/чмзап-9990|урал-4420/i, 'Автопоезд Урал-4420 + трал ЧМЗАП-9990 — седельный тягач с полуприцепом-тяжеловозом (до 52 т) для оперативной переброски танков Т-90М и Т-80БВМ.'],
      [/камаз-65225|баз-6403/i, 'КамАЗ-65225 / БАЗ-6403 — четырёхосные полноприводные седельные тягачи (8×8) повышенной проходимости для транспортировки сверхтяжёлых грузов и бронетехники.'],
      [/атз-7,5/i, 'АТЗ-7,5-4320 — армейский топливозаправщик на базе вездехода Урал-4320, обеспечивающий дозаправку техники в полевых условиях.'],
      [/пмтп-150|пмтб-200/i, 'ПМТП-150 / ПМТБ-200 — полевые магистральные трубопроводы, развёртываемые трубопроводными войсками МТО для подачи тысяч тонн горючего в сутки.'],
      [/витязь|дт-30/i, 'ДТ-30ПМ «Витязь» — двухзвенный гусеничный снегоболотоход (грузоподъёмность 30 т), способный преодолевать болота, глубокий снег и водные преграды в Арктике.']
    ];

    function findSmartExplain(qText, correctOpt) {
      const both = (qText + ' ' + correctOpt).toLowerCase();
      for (const [rx, desc] of fullKnowledge) {
        if (rx.test(both)) return desc;
      }
      return `«${correctOpt}» — штатный образец вооружения или элемент боевого состава Вооружённых Сил РФ, соответствующий указанным тактико-техническим требованиям.`;
    }

    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.quiz-opt');
      if (!optBtn) return;

      setTimeout(() => {
        const card = optBtn.closest('.quiz-card');
        if (!card) return;
        const oldBox = card.querySelector('.quiz-explain-box');
        if (oldBox) oldBox.remove();

        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText : '';
        const rightBtn = card.querySelector('.quiz-opt.correct');
        const rightText = rightBtn ? rightBtn.innerText : '';
        const explanation = findSmartExplain(qTitle, rightText);

        const nextDiv = card.querySelector('#q-next');
        const expHtml = `
          <div class="quiz-explain-box" style="
            margin-top: 14px;
            padding: 12px 16px;
            background: rgba(0, 180, 255, 0.12);
            border: 1px solid rgba(0, 180, 255, 0.45);
            border-left: 4px solid #facc15;
            color: #e4f1ff;
            font-size: 13.5px;
            line-height: 1.55;
          ">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">
              📘 Тактическая справка:
            </div>
            <div>${explanation}</div>
          </div>
        `;

        if (nextDiv) nextDiv.insertAdjacentHTML('beforebegin', expHtml);
        else card.insertAdjacentHTML('beforeend', expHtml);
      }, 35);
    });
  })();
} catch (err) { console.error(err); }
;try {
  (function fixQuizMatchAndAddGreenTracerLevels() {
    // 1. ИСПРАВЛЕНИЕ ТАКТИЧЕСКОЙ СПРАВКИ (СТРОГО ПО ПРАВИЛЬНОМУ ОТВЕТУ)
    const exactKnowledge = [
      [/тмс-65у/i, 'ТМС-65У — тепловая машина специальной обработки войск РХБ защиты с турбореактивным двигателем ВК-1, применяемая для быстрой дегазации техники и постановки маскирующих дымовых завес.'],
      [/солнцепёк|тосочка/i, 'Тяжёлые огнемётные системы (ТОС-1А «Солнцепёк» — 24 направляющие, ТОС-2 «Тосочка» на колёсном шасси Урал) состоят на вооружении войск РХБ защиты и применяют термобарические снаряды.'],
      [/рхм-6/i, 'РХМ-6 — разведывательная химическая машина на базе БТР-80 для автоматического контроля радиационной и химической обстановки на марше и в бою.'],
      [/арс-14км/i, 'АРС-14КМ — авторазливочная станция войск РХБЗ на шасси КамАЗ для дегазации, дезактивации и дезинфекции вооружения, техники и местности.'],
      [/тда-3/i, 'ТДА-3 — термическая дымовая аппаратура на шасси КамАЗ, создающая непроницаемую аэрозольную завесу для маскировки крупных объектов и переправ.'],
      [/бахча-у/i, '«Бахча-У» — унифицированный боевой модуль со 100-мм орудием-пусковой установкой 2А70, 30-мм пушкой 2А72 и 7,62-мм пулемётом ПКТМ, устанавливаемый на БМП-3 и БМД-4М.'],
      [/бережок/i, '«Бережок» — боевой модуль модернизации БМП-2М с 30-мм пушкой 2А42, 4 ПТУР «Корнет», 30-мм гранатомётом АГ-30М и тепловизионным прицелом.'],
      [/афганит/i, 'КАЗ «Афганит» — комплекс активной защиты танка Т-14 «Армата» с радарами АФАР, перехватывающий на подлёте противотанковые ракеты и бронебойные снаряды.'],
      [/реликт/i, 'ДЗ «Реликт» — встроенная динамическая защита 3-го поколения (Т-90М, Т-80БВМ, Т-72Б3М), разрушающая сердечники подкалиберных снарядов (БОПС) и тандемные кумулятивные струи.'],
      [/гтд-1250/i, 'ГТД-1250 — газотурбинный двигатель мощностью 1250 л.с. танка Т-80БВМ, обеспечивающий уверенный запуск при экстремальных морозах до −50 °C.'],
      [/калина/i, 'СУО «Калина» — цифровая система управления огнём танка Т-90М «Прорыв» с тепловизором, панорамным прицелом командира и автоматом сопровождения цели.'],
      [/сосна-у/i, '«Сосна-У» — всесуточный многоканальный прицел наводчика (Т-72Б3М, Т-80БВМ) с тепловизором, лазерным дальномером и каналом управления ракетой до 5 км.'],
      [/2а82/i, '125-мм гладкоствольная пушка 2А82-1М — орудие танка Т-14 «Армата» повышенного могущества с удлинённым стволом без эжектора.'],
      [/терминатор|бмпт/i, 'БМПТ «Терминатор» — боевая машина поддержки танков на шасси Т-90 с двумя 30-мм пушками 2А42, 4 ПТУР «Атака-Т» и двумя гранатомётами АГС-17Д.'],
      [/искандер/i, 'ОТРК «Искандер-М» — оперативно-тактический ракетный комплекс (дальность до 500 км) с квазибаллистическими ракетами 9М723 и крылатыми ракетами 9М728.'],
      [/коалиция-св/i, '2С35 «Коалиция-СВ» — перспективная 152-мм САУ с необитаемой башней, автоматическим заряжанием и дальностью стрельбы до 70 км.'],
      [/малка|2с7м/i, '2С7М «Малка» — самая мощная в мире 203-мм самоходная пушка большой мощности для поражения укреплённых узлов на дальности до 47,5 км.'],
      [/тюльпан|2с4/i, '2С4 «Тюльпан» — 240-мм самоходный миномёт (крупнейший калибр в мире) для разрушения особо прочных фортификационных сооружений.'],
      [/мальва/i, '2С43 «Мальва» — 152-мм колёсная самоходная гаубица на шасси БАЗ-6910-027 (8×8) высокой мобильности.'],
      [/торнадо-с/i, '9К515 «Торнадо-С» — дальнобойная 300-мм РСЗО (до 120 км) с корректируемыми реактивными снарядами со спутниковым наведением.'],
      [/ур-77|метеорит/i, 'УР-77 «Метеорит» («Змей Горыныч») — установка разминирования инженерных войск, проделывающая проходы в минных полях взрывным способом.'],
      [/земледелие/i, 'ИСДМ «Земледелие» — инженерная система дистанционного минирования, создающая минные поля на дистанции до 15 км залпом реактивных снарядов.'],
      [/су-57/i, 'Су-57 — многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром АФАР Н036 «Белка» и внутренними отсеками вооружения.'],
      [/кинжал|х-47м2/i, 'Х-47М2 «Кинжал» — гиперзвуковой авиационный ракетный комплекс (скорость свыше 10 Махов), размещаемый на перехватчиках МиГ-31К.'],
      [/циркон|3м22/i, '3М22 «Циркон» — гиперзвуковая противокорабельная крылатая ракета морского базирования со скоростью около 9 Махов.'],
      [/ту-160/i, 'Ту-160 «Белый лебедь» — сверхзвуковой стратегический ракетоносец-бомбардировщик с изменяемой геометрией крыла.'],
      [/ка-52|к-37-800м/i, 'Ка-52 «Аллигатор» — разведывательно-ударный вертолёт соосной схемы с бронированной кабиной и системой катапультирования экипажа К-37-800М.'],
      [/с-500/i, 'ЗРС С-500 «Прометей» — система ПВО-ПРО дальнего действия, способная перехватывать баллистические и гиперзвуковые цели в ближнем космосе.'],
      [/с-400/i, 'ЗРС С-400 «Триумф» — зенитная ракетная система большой и средней дальности (до 400 км), сопровождающая до 80 целей одновременно.'],
      [/панцирь/i, '«Панцирь-С1» (и морской «Панцирь-М») — зенитный ракетно-пушечный комплекс с 12 ракетами и двумя 30-мм автоматами для ближней ПВО.'],
      [/борей-а|князь владимир/i, 'РПКСН проекта 955А «Борей-А» — стратегические атомные подводные крейсеры 4-го поколения с 16 баллистическими ракетами «Булава».'],
      [/ясень-м/i, 'АПЛ проекта 885М «Ясень-М» — многоцелевые атомные подлодки с крылатыми ракетами «Калибр», «Оникс» и «Циркон».'],
      [/ярс/i, 'ПГРК РС-24 «Ярс» — подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с МБР; главный компонент наземной ядерной триады РФ.'],
      [/авангард/i, '«Авангард» — стратегический ракетный комплекс РВСН с гиперзвуковым планирующим крылатым боевым блоком (скорость свыше 27 Махов).'],
      [/сармат/i, 'РС-28 «Сармат» — тяжёлый жидкостный стратегический ракетный комплекс шахтного базирования нового поколения.'],
      [/бмд-4м/i, 'БМД-4М — авиадесантируемая боевая машина десанта с модулем «Бахча-У» (100-мм и 30-мм пушки).'],
      [/красуха-4/i, '1РЛ257 «Красуха-4» — комплекс радиоэлектронной борьбы, подавляющий бортовые РЛС самолётов и спутников на дистанции до 300 км.'],
      [/ланцет/i, '«Ланцет» — высокоточный барражирующий боеприпас с Х-образным оперением для поражения бронетехники и артиллерии противника.'],
      [/орион/i, '«Орион» («Иноходец») — разведывательно-ударный БПЛА большой продолжительности полёта (до 24 часов).'],
      [/орлан-10/i, '«Орлан-10» — многоцелевой беспилотный комплекс разведки, корректировки огня и радиоэлектронной борьбы.'],
      [/охотник|с-70/i, 'С-70 «Охотник» — тяжёлый реактивный ударный БПЛА схемы «летающее крыло» с технологиями малозаметности.'],
      [/корнет/i, '9К135 «Корнет» — противотанковый ракетный комплекс с лазерным наведением и пробитием до 1200–1300 мм брони за динамической защитой.'],
      [/ак-12/i, 'АК-12 — 5,45-мм автомат Калашникова 5-го поколения, принятый на вооружение ВС РФ в составе экипировки «Ратник».'],
      [/витязь|дт-30/i, 'ДТ-30ПМ «Витязь» — двухзвенный гусеничный снегоболотоход (грузоподъёмность 30 т) для работы в Арктике и труднопроходимых районах.']
    ];

    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.quiz-opt');
      if (!optBtn) return;

      setTimeout(() => {
        const card = optBtn.closest('.quiz-card');
        if (!card) return;
        const oldBox = card.querySelector('.quiz-explain-box');
        if (oldBox) oldBox.remove();

        const rightBtn = card.querySelector('.quiz-opt.correct');
        const rightText = rightBtn ? rightBtn.innerText.trim() : '';
        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText.trim() : '';

        let explanation = null;
        // 1. Сначала ищем ТОЛЬКО в правильном ответе
        for (const [rx, desc] of exactKnowledge) {
          if (rx.test(rightText)) {
            explanation = desc;
            break;
          }
        }
        // 2. Если не нашли в ответе, ищем по ключевому названию в вопросе
        if (!explanation) {
          for (const [rx, desc] of exactKnowledge) {
            if (rx.test(qTitle)) {
              explanation = desc;
              break;
            }
          }
        }
        if (!explanation) {
          explanation = `«${rightText}» — штатный образец вооружения и военной техники ВС РФ, применяемый для выполнения боевых и специальных задач по своему предназначению.`;
        }

        const nextDiv = card.querySelector('#q-next');
        const expHtml = `
          <div class="quiz-explain-box" style="
            margin-top: 14px; padding: 12px 16px;
            background: rgba(0, 180, 255, 0.12);
            border: 1px solid rgba(0, 180, 255, 0.45);
            border-left: 4px solid #facc15;
            color: #e4f1ff; font-size: 13.5px; line-height: 1.55;
          ">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">
              📘 Тактическая справка:
            </div>
            <div>${explanation}</div>
          </div>
        `;
        if (nextDiv) nextDiv.insertAdjacentHTML('beforebegin', expHtml);
        else card.insertAdjacentHTML('beforeend', expHtml);
      }, 60);
    }, true);

    // 2. ПОЛИГОН «ПРИЦЕЛ СОСНА-У» С 5 УРОВНЯМИ СЛОЖНОСТИ И ЗЕЛЁНЫМ ТРАССЕРОМ
    window.showSosnaRangePage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Огневой тренажёр с уровнями сложности • Прицел «Сосна-У»';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const levels = [
        { num: 1, name: 'Ур. 1: Учебные мишени', speed: 1.4, goal: 100, count: 3, night: false },
        { num: 2, name: 'Ур. 2: Танковый взвод', speed: 2.3, goal: 250, count: 4, night: false },
        { num: 3, name: 'Ур. 3: Скоростные ББМ', speed: 3.4, goal: 450, count: 4, night: false },
        { num: 4, name: 'Ур. 4: Ночной тепловизор', speed: 4.1, goal: 700, count: 5, night: true },
        { num: 5, name: 'Ур. 5: Штурмовой рубеж', speed: 5.2, goal: 9999, count: 6, night: true }
      ];

      let curLevelIdx = 0;
      let score = 0;
      let ammo = 12;
      let mx = 390, my = 190;
      const targets = [];
      const greenTracers = [];
      const blasts = [];

      box.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center;">
          <div style="margin-bottom: 12px; text-align: left;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title" style="margin-bottom: 10px;">Огневой полигон «Сосна-У» (Зелёный трассер • 5 уровней)</h2>

          <div id="sosna-lvl-bar" style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            ${levels.map((lv, idx) => `
              <button class="tb-unit-btn ${idx === 0 ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-lvl="${idx}">${lv.name}</button>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:center; gap:20px; align-items:center; margin-bottom:10px; flex-wrap:wrap; font-weight:800;">
            <span style="color:#facc15;">УРОВЕНЬ: <b id="s-lvl-num">1 / 5</b></span>
            <span style="color:#00ff66;">СЧЁТ: <b id="s-score">0</b> / <span id="s-goal">100</span></span>
            <span style="color:#00b4ff;">БОЕКОМПЛЕКТ: <b id="s-ammo">12</b></span>
            <button id="s-reload" class="ui-btn" style="padding:5px 12px;">Зарядить БК ↻</button>
          </div>

          <canvas id="sosna-canvas" width="800" height="390" style="width:100%; max-width:800px; height:390px; background:#03080e; border:2px solid #00ff66; box-shadow:0 0 25px rgba(0,255,102,0.25); cursor:none; touch-action:none;"></canvas>
        </div>
      `;

      const canvas = document.getElementById('sosna-canvas');
      const ctx = canvas.getContext('2d');

      function initLevel(idx) {
        curLevelIdx = idx;
        const lv = levels[curLevelIdx];
        targets.length = 0;
        for (let i = 0; i < lv.count; i++) {
          targets.push({
            x: 80 + i * 130,
            y: 75 + (i % 3) * 75,
            dir: i % 2 === 0 ? 1 : -1,
            spd: lv.speed * (0.85 + Math.random() * 0.35),
            dist: (1100 + i * 350) + ' м'
          });
        }
        document.getElementById('s-lvl-num').innerText = `${lv.num} / 5`;
        document.getElementById('s-goal').innerText = lv.num === 5 ? '∞' : lv.goal;
        document.querySelectorAll('[data-lvl]').forEach((b, i) => b.classList.toggle('active', i === curLevelIdx));
      }

      initLevel(0);

      document.querySelectorAll('[data-lvl]').forEach(btn => {
        btn.onclick = () => {
          ammo = 12;
          document.getElementById('s-ammo').innerText = ammo;
          initLevel(Number(btn.dataset.lvl));
        };
      });

      document.getElementById('s-reload').onclick = () => {
        ammo = 12;
        document.getElementById('s-ammo').innerText = ammo;
      };

      canvas.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        mx = (e.clientX - r.left) * (canvas.width / r.width);
        my = (e.clientY - r.top) * (canvas.height / r.height);
      });

      canvas.addEventListener('pointerdown', (e) => {
        const r = canvas.getBoundingClientRect();
        mx = (e.clientX - r.left) * (canvas.width / r.width);
        my = (e.clientY - r.top) * (canvas.height / r.height);

        if (ammo <= 0) return;
        ammo--;
        document.getElementById('s-ammo').innerText = ammo;

        // Запускаем ярко-зелёный трассер снизу в точку прицела
        greenTracers.push({ x1: canvas.width * 0.5, y1: canvas.height - 6, x2: mx, y2: my, t: 0 });
        blasts.push({ x: mx, y: my, r: 4, alpha: 1 });

        targets.forEach(t => {
          if (Math.abs(mx - t.x) < 34 && Math.abs(my - t.y) < 22) {
            score += 25 * (curLevelIdx + 1);
            document.getElementById('s-score').innerText = score;
            t.x = t.dir > 0 ? -50 : canvas.width + 50;
            t.y = 65 + Math.random() * 210;

            const lv = levels[curLevelIdx];
            if (curLevelIdx < levels.length - 1 && score >= lv.goal) {
              ammo = 12;
              document.getElementById('s-ammo').innerText = ammo;
              initLevel(curLevelIdx + 1);
              if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);
            }
          }
        });
      });

      function loop() {
        if (!document.getElementById('sosna-canvas')) return;
        const lv = levels[curLevelIdx];

        ctx.fillStyle = lv.night ? '#021208' : '#040a12';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Тепловизионный фон для 4-5 уровней
        if (lv.night) {
          ctx.fillStyle = 'rgba(0, 255, 102, 0.05)';
          for (let y = 0; y < canvas.height; y += 6) {
            ctx.fillRect(0, y, canvas.width, 2);
          }
        }

        // Цели
        targets.forEach(t => {
          t.x += t.spd * t.dir;
          if (t.x > canvas.width + 60) t.x = -60;
          if (t.x < -60) t.x = canvas.width + 60;

          ctx.fillStyle = lv.night ? 'rgba(0, 255, 102, 0.32)' : 'rgba(255, 110, 40, 0.32)';
          ctx.strokeStyle = lv.night ? '#00ff66' : '#ff7b00';
          ctx.lineWidth = 2;
          ctx.fillRect(t.x - 26, t.y - 11, 52, 22);
          ctx.strokeRect(t.x - 26, t.y - 11, 52, 22);

          ctx.fillStyle = lv.night ? '#8affb8' : '#ffae66';
          ctx.font = 'bold 10px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(t.dist, t.x, t.y - 16);
        });

        // Зелёные трассеры
        for (let i = greenTracers.length - 1; i >= 0; i--) {
          const s = greenTracers[i];
          s.t += 0.18;
          const head = Math.min(1, s.t);
          const tail = Math.max(0, s.t - 0.45);
          const hx = s.x1 + (s.x2 - s.x1) * head;
          const hy = s.y1 + (s.y2 - s.y1) * head;
          const tx = s.x1 + (s.x2 - s.x1) * tail;
          const ty = s.y1 + (s.y2 - s.y1) * tail;

          ctx.save();
          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(0, 255, 102, 0)');
          grad.addColorStop(0.55, '#00ff66');
          grad.addColorStop(1, '#eafff2');

          ctx.strokeStyle = grad;
          ctx.shadowColor = '#00ff66';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(hx, hy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          if (s.t >= 1.35) greenTracers.splice(i, 1);
        }

        // Вспышки разрывов
        for (let i = blasts.length - 1; i >= 0; i--) {
          const b = blasts[i];
          b.r += 2.2;
          b.alpha -= 0.06;
          if (b.alpha <= 0) { blasts.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(0, 255, 102, ${b.alpha})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
        }

        // Прицельная марка «Сосна-У»
        ctx.strokeStyle = '#00ff66';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(mx - 42, my); ctx.lineTo(mx - 10, my);
        ctx.moveTo(mx + 10, my); ctx.lineTo(mx + 42, my);
        ctx.moveTo(mx, my - 35); ctx.lineTo(mx, my - 8);
        ctx.moveTo(mx, my + 8); ctx.lineTo(mx, my + 35);
        ctx.stroke();

        if (ammo <= 0) {
          ctx.fillStyle = '#ff4d4d';
          ctx.font = 'bold 15px Arial';
          ctx.textAlign = 'center';
          ctx.fillText('БОЕКОМПЛЕКТ ИЗРАСХОДОВАН — НАЖМИТЕ «ЗАРЯДИТЬ БК»', canvas.width / 2, canvas.height - 16);
        }

        requestAnimationFrame(loop);
      }
      loop();

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'sosna' }, '', '#sosna');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function fixRedTracerLevelsInRadarAndCleanQuizNotes() {
    // 1. КРАСНЫЙ ТРАССЕР + 5 УРОВНЕЙ СЛОЖНОСТИ В «ПОЛИГОНЕ ПВО» (РАДАРЕ)
    window.showRadarGamePage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Боевой тренажёр расчёта ПВО • Красный трассер • 5 уровней';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const levels = [
        { num: 1, title: 'Ур. 1: Дозвуковые БПЛА', speed: 0.95, goal: 5, spawnRate: 0.016 },
        { num: 2, title: 'Ур. 2: Крылатые ракеты', speed: 1.45, goal: 12, spawnRate: 0.022 },
        { num: 3, title: 'Ур. 3: Массированный налёт', speed: 1.95, goal: 22, spawnRate: 0.028 },
        { num: 4, title: 'Ур. 4: Сверхзвуковые цели', speed: 2.55, goal: 35, spawnRate: 0.034 },
        { num: 5, title: 'Ур. 5: Гиперзвуковой рубеж', speed: 3.25, goal: 999, spawnRate: 0.042 }
      ];

      let curLvl = 0;
      let score = 0;
      let ammo = 10;
      let running = true;
      const targets = [];
      const missiles = [];
      const redTracers = [];
      const explosions = [];

      box.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center;">
          <div style="margin-bottom: 12px; text-align: left;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
          <h2 class="section-title" style="margin-bottom: 10px;">Полигон ПВО • Перехват воздушных целей</h2>

          <div id="pvo-levels-bar" style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            ${levels.map((lv, i) => `
              <button class="tb-unit-btn ${i === 0 ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-pvolvl="${i}">${lv.title}</button>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:center; gap:20px; align-items:center; margin-bottom:10px; flex-wrap:wrap;">
            <span style="color:#facc15; font-weight:900;">УРОВЕНЬ: <span id="rg-lvl">1 / 5</span></span>
            <span style="color:#00b4ff; font-weight:800;">СБИТО: <span id="rg-score">0</span> / <span id="rg-goal">5</span></span>
            <span style="color:#2ecc71; font-weight:800;">РАКЕТЫ В ПУ: <span id="rg-ammo">10</span></span>
            <button id="rg-reload" class="ui-btn" style="padding:5px 14px;">Перезарядить ПУ ↻</button>
          </div>

          <canvas id="radar-game-canvas" width="520" height="520" style="width:100%; max-width:520px; height:520px; background:radial-gradient(circle, #061c18 0%, #03090e 100%); border:2px solid #00b4ff; border-radius:50%; box-shadow:0 0 30px rgba(0,180,255,0.3); cursor:crosshair; touch-action:none;"></canvas>
        </div>
      `;

      const canvas = document.getElementById('radar-game-canvas');
      const ctx = canvas.getContext('2d');
      const cx = 260, cy = 260;
      let sweep = 0;

      function setLevel(idx) {
        curLvl = idx;
        const lv = levels[curLvl];
        document.getElementById('rg-lvl').innerText = `${lv.num} / 5`;
        document.getElementById('rg-goal').innerText = lv.num === 5 ? '∞' : lv.goal;
        document.querySelectorAll('[data-pvolvl]').forEach((b, i) => b.classList.toggle('active', i === curLvl));
      }

      document.querySelectorAll('[data-pvolvl]').forEach(btn => {
        btn.onclick = () => {
          ammo = 10;
          document.getElementById('rg-ammo').innerText = ammo;
          setLevel(Number(btn.dataset.pvolvl));
        };
      });

      document.getElementById('rg-reload').onclick = () => {
        ammo = 10;
        document.getElementById('rg-ammo').innerText = ammo;
      };

      canvas.addEventListener('pointerdown', (e) => {
        if (!running || ammo <= 0) return;
        const rect = canvas.getBoundingClientRect();
        const tx = (e.clientX - rect.left) * (canvas.width / rect.width);
        const ty = (e.clientY - rect.top) * (canvas.height / rect.height);
        ammo--;
        document.getElementById('rg-ammo').innerText = ammo;

        // 1. Красный трассер выстрела
        redTracers.push({ x1: cx, y1: cy, x2: tx, y2: ty, t: 0 });
        // 2. Зенитная ракета-перехватчик
        missiles.push({ x: cx, y: cy, tx, ty, speed: 8.2 });
      });

      function spawnTarget() {
        const lv = levels[curLvl];
        const angle = Math.random() * Math.PI * 2;
        const r = 248;
        targets.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          speed: lv.speed * (0.85 + Math.random() * 0.35),
          code: 'Ц-' + Math.floor(100 + Math.random() * 899)
        });
      }
      spawnTarget();
      spawnTarget();

      function loop() {
        if (!document.getElementById('radar-game-canvas')) { running = false; return; }
        const lv = levels[curLvl];

        ctx.fillStyle = 'rgba(3, 12, 16, 0.28)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Сетка радара
        ctx.strokeStyle = 'rgba(0, 210, 180, 0.24)';
        ctx.lineWidth = 1;
        [75, 150, 225].forEach(rad => {
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(cx, 10); ctx.lineTo(cx, 510);
        ctx.moveTo(10, cy); ctx.lineTo(510, cy);
        ctx.stroke();

        // Луч сканера
        sweep += 0.038;
        ctx.strokeStyle = 'rgba(0, 255, 190, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(sweep) * 250, cy + Math.sin(sweep) * 250);
        ctx.stroke();

        if (Math.random() < lv.spawnRate && targets.length < 3 + curLvl) spawnTarget();

        // Воздушные цели
        for (let i = targets.length - 1; i >= 0; i--) {
          const t = targets[i];
          const dx = cx - t.x, dy = cy - t.y;
          const dist = Math.hypot(dx, dy);
          t.x += (dx / dist) * t.speed;
          t.y += (dy / dist) * t.speed;

          ctx.fillStyle = '#ff3b5c';
          ctx.beginPath(); ctx.arc(t.x, t.y, 6, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px monospace';
          ctx.fillText(t.code, t.x + 9, t.y - 6);

          if (dist < 18) targets.splice(i, 1);
        }

        // Красные трассеры
        for (let i = redTracers.length - 1; i >= 0; i--) {
          const s = redTracers[i];
          s.t += 0.16;
          const head = Math.min(1, s.t);
          const tail = Math.max(0, s.t - 0.5);
          const hx = s.x1 + (s.x2 - s.x1) * head;
          const hy = s.y1 + (s.y2 - s.y1) * head;
          const tx = s.x1 + (s.x2 - s.x1) * tail;
          const ty = s.y1 + (s.y2 - s.y1) * tail;

          ctx.save();
          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(255, 30, 30, 0)');
          grad.addColorStop(0.5, '#ff1e1e');
          grad.addColorStop(1, '#ffcccc');

          ctx.strokeStyle = grad;
          ctx.shadowColor = '#ff1e1e';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
          ctx.restore();

          if (s.t >= 1.35) redTracers.splice(i, 1);
        }

        // Ракеты-перехватчики
        for (let i = missiles.length - 1; i >= 0; i--) {
          const m = missiles[i];
          const dx = m.tx - m.x, dy = m.ty - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 10) {
            explosions.push({ x: m.tx, y: m.ty, r: 4, alpha: 1 });
            for (let j = targets.length - 1; j >= 0; j--) {
              if (Math.hypot(targets[j].x - m.tx, targets[j].y - m.ty) < 30) {
                targets.splice(j, 1);
                score++;
                document.getElementById('rg-score').innerText = score;
                if (curLvl < levels.length - 1 && score >= lv.goal) {
                  ammo = 10;
                  document.getElementById('rg-ammo').innerText = ammo;
                  setLevel(curLvl + 1);
                  if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);
                }
              }
            }
            missiles.splice(i, 1);
          } else {
            m.x += (dx / dist) * m.speed;
            m.y += (dy / dist) * m.speed;
            ctx.fillStyle = '#ff4d4d';
            ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Взрывы перехвата
        for (let i = explosions.length - 1; i >= 0; i--) {
          const ex = explosions[i];
          ex.r += 2.2;
          ex.alpha -= 0.05;
          if (ex.alpha <= 0) { explosions.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(255, 70, 70, ${ex.alpha})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke();
        }

        requestAnimationFrame(loop);
      }
      loop();

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'radar' }, '', '#radar');
    };

    // 2. ПОЛНЫЙ СЛОВАРЬ ПОНЯТНЫХ ОБЪЯСНЕНИЙ ДЛЯ ВСЕХ ВОПРОСОВ ТЕСТА (БЕЗ ЗАГЛУШЕК)
    const directDefinitions = {
      'птс-4': 'ПТС-4 — это российский гусеничный плавающий транспортёр инженерных войск, предназначенный для десантной переправы артиллерии, автомобилей, бронетранспортёров и личного состава через водные преграды.',
      'плесецк': 'Плесецк — это самый северный в мире космодром (расположен в Архангельской области), главный военный космодром Космических войск ВКС России для запуска спутников военного назначения и испытаний ракет.',
      'тмс-65у': 'ТМС-65У — это тепловая машина специальной обработки войск РХБ защиты с авиационным турбореактивным двигателем ВК-1, применяемая для быстрой дегазации техники и постановки густых дымовых завес.',
      'солнцепёк': 'ТОС-1А «Солнцепёк» — это тяжёлая огнемётная система на шасси танка Т-72 (24 направляющие калибра 220 мм), состоящая на вооружении войск РХБ защиты и поражающая цели термобарическими снарядами.',
      'тосочка': 'ТОС-2 «Тосочка» — это тяжёлая огнемётная система нового поколения на колёсном шасси Урал-63706 с собственным краном-манипулятором и увеличенной дальностью стрельбы термобарическими ракетами.',
      'ярс': 'ПГРК РС-24 «Ярс» — это российский подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с межконтинентальной баллистической ракетой (МБР), составляющий основу наземной группировки ядерного сдерживания РВСН.',
      'авангард': '«Авангард» — это российский стратегический ракетный комплекс РВСН шахтного базирования с гиперзвуковым планирующим крылатым боевым блоком, летящим со скоростью свыше 27 Махов.',
      'сармат': 'РС-28 «Сармат» — это новейший тяжёлый жидкостный стратегический ракетный комплекс шахтного базирования, способный доставлять боевые блоки по суборбитальным траекториям через оба полюса Земли.',
      'кинжал': 'Х-47М2 «Кинжал» — это гиперзвуковой авиационный ракетный комплекс (скорость свыше 10 Махов), запускаемый с высотных истребителей-перехватчиков МиГ-31К для поражения защищённых целей и авианосцев.',
      'циркон': '3М22 «Циркон» — это первая в мире серийная гиперзвуковая противокорабельная крылатая ракета морского базирования со скоростью около 9 Махов и дальностью более 1000 км.',
      'борей-а': 'РПКСН проекта 955А «Борей-А» — это серия атомных подводных крейсеров стратегического назначения 4-го поколения, каждый из которых несёт 16 межконтинентальных баллистических ракет Р-30 «Булава».',
      'князь владимир': '«Князь Владимир» — это головной атомный подводный крейсер модернизированного проекта 955А «Борей-А», вооружённый 16 стратегическими баллистическими ракетами «Булава».',
      'ясень-м': 'АПЛ проекта 885М «Ясень-М» — это многоцелевые атомные подводные лодки 4-го поколения, вооружённые крылатыми ракетами «Калибр-ПЛ», «Оникс» и гиперзвуковыми ракетами «Циркон».',
      'варшавянка': 'ДЭПЛ проекта 636.3 «Варшавянка» — это серия сверхмалошумных дизель-электрических подводных лодок ВМФ РФ («Чёрная дыра»), вооружённых крылатыми ракетами «Калибр-ПЛ».',
      'афганит': 'КАЗ «Афганит» — это комплекс активной защиты танка Т-14 «Армата» с радарами АФАР, обнаруживающий и сбивающий на подлёте противотанковые ракеты и бронебойные подкалиберные снаряды.',
      'реликт': 'ДЗ «Реликт» — это встроенная динамическая защита 3-го поколения (танки Т-90М, Т-80БВМ, Т-72Б3М), снижающая бронепробиваемость современных подкалиберных и тандемных снарядов более чем вдвое.',
      'гтд-1250': 'ГТД-1250 — это газотурбинный танковый двигатель мощностью 1250 л.с. танка Т-80БВМ, обеспечивающий мгновенный запуск при морозах до −50 °C и высокую скорость по бездорожью.',
      'калина': 'СУО «Калина» — это цифровая система управления огнём танка Т-90М «Прорыв», объединяющая тепловизионный прицел наводчика, панорамный прицел командира и автомат сопровождения цели.',
      'сосна-у': '«Сосна-У» — это многоканальный прицел наводчика (Т-72Б3М, Т-80БВМ) с тепловизором, лазерным дальномером и каналом наведения управляемых танковых ракет на дистанции до 5 км.',
      '2а82-1м': '2А82-1М — это 125-мм гладкоствольная танковая пушка повышенного могущества для танка Т-14 «Армата» с удлинённым стволом и увеличенной начальной скоростью снаряда.',
      'бахча-у': '«Бахча-У» — это унифицированный боевой модуль со 100-мм орудием-пусковой установкой 2А70, 30-мм пушкой 2А72 и 7,62-мм пулемётом ПКТМ, устанавливаемый на БМП-3 и БМД-4М.',
      'бережок': '«Бережок» — это боевой модуль модернизации БМП-2М с 30-мм пушкой 2А42, 4 ПТУР «Корнет», 30-мм гранатомётом АГ-30М и тепловизионным прицелом.',
      'бмпт': 'БМПТ «Терминатор» — это боевая машина поддержки танков на шасси Т-90 с двумя 30-мм пушками, 4 ПТУР «Атака-Т» и двумя гранатомётами АГС-17Д для подавления пехоты с ПТРК.',
      'бумеранг': 'К-17 «Бумеранг» — это перспективная колёсная боевая платформа 8×8 с кормовым выходом десанта, необитаемым боевым модулем и возможностью движения на плаву.',
      'т-15': 'Т-15 — это тяжёлая гусеничная боевая машина пехоты на базе платформы «Армата» с передним расположением двигателя и противоснарядным бронированием уровня танка.',
      'курганец': 'Б-11 «Курганец-25» — это средняя гусеничная боевая машина пехоты нового поколения с вынесенным необитаемым боевым модулем и усиленной противоминной защитой.',
      'тайфун-к': 'КамАЗ-63968 «Тайфун-К» — это защищённый бронеавтомобиль класса MRAP с V-образным противоминным днищем и комбинированной керамической бронёй (класс защиты 6а).',
      'тайфун-у': 'Урал-63095 «Тайфун-У» — это трёхосный защищённый бронеавтомобиль капотной компоновки для перевозки личного состава и монтажа разведывательных и связных комплексов.',
      'тигр-м': 'АМН-233114 «Тигр-М» — это многоцелевой армейский бронеавтомобиль 4×4, оснащаемый дистанционно управляемым боевым модулем «Арбалет-ДМ» с пулемётом «Корд» 12,7 мм.',
      'свинец-2': '3БМ60 «Свинец-2» — это современный 125-мм бронебойный оперённый подкалиберный снаряд (БОПС) повышенного удлинения для пробития современной многослойной брони.',
      'инвар-м': '9М119М «Инвар-М» — это управляемая противотанковая ракета с лазерным наведением и тандемной боевой частью, запускаемая прямо через ствол 125-мм пушки танка.',
      'хризантема': '9К123 «Хризантема-С» (машина 9П157-2) — это самоходный всепогодный ПТРК с радиолокационным и лазерным наведением, поражающий танки даже в плотном тумане и дыму.',
      'коалиция-св': '2С35 «Коалиция-СВ» — это перспективная 152-мм САУ с необитаемым боевым отделением, пневматическим заряжанием и дальностью стрельбы до 70 км.',
      'малка': '2С7М «Малка» — это самая мощная в мире 203-мм самоходная пушка большой мощности, предназначенная для разрушения бетонных укреплений и поражения целей на дальности до 47,5 км.',
      'тюльпан': '2С4 «Тюльпан» — это 240-мм самоходный миномёт (крупнейший калибр в мире), применяющий фугасные и корректируемые мины «Смельчак» для разрушения прочных укреплений.',
      'мальва': '2С43 «Мальва» — это 152-мм колёсная самоходная гаубица на шасси БАЗ-6910-027 (8×8), отличающаяся высокой скоростью переброски по дорогам и быстрой сменой позиции.',
      'торнадо-с': '9К515 «Торнадо-С» — это дальнобойная 300-мм реактивная система залпового огня (до 120 км) с корректируемыми снарядами, наводящимися по спутниковой системе ГЛОНАСС.',
      'ур-77': 'УР-77 «Метеорит» («Змей Горыныч») — это установка разминирования инженерных войск, проделывающая проходы шириной 6 м и длиной до 90 м в минных полях взрывным зарядом.',
      'имр-3м': 'ИМР-3М — это инженерная машина разграждения на шасси Т-90 с универсальным бульдозерным отвалом, стрелой-манипулятором и противоминной защитой.',
      'мту-90м': 'МТУ-90М — это танковый мостоукладчик, способный за 3 минуты навести металлический мост длиной 20 метров и грузоподъёмностью до 60 тонн без выхода экипажа.',
      'гмз-3': 'ГМЗ-3 — это гусеничный минный заградитель инженерных войск, предназначенный для скоростной постановки противотанковых минных полей в грунт и на поверхность.',
      'бмр-3ма': 'БМР-3МА «Вепрь» — это боевая машина разминирования на шасси Т-90 с колейным катковым тралом и передатчиком помех против радиоуправляемых фугасов.',
      'земледелие': 'ИСДМ «Земледелие» — это инженерная система дистанционного минирования, создающая минные поля любой конфигурации на дистанции до 15 км залпом реактивных снарядов.',
      'бат-2': 'БАТ-2 — это тяжёлый гусеничный путепрокладчик инженерных войск для расчистки завалов, засыпки воронок и прокладки колонных путей в сложной местности.',
      'су-57': 'Су-57 — это российский многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром АФАР Н036 «Белка» и внутренними отсеками вооружения.',
      'ту-160': 'Ту-160 «Белый лебедь» — это сверхзвуковой стратегический ракетоносец-бомбардировщик с изменяемой стреловидностью крыла, самый крупный и мощный боевой самолёт в мире.',
      'ка-52': 'Ка-52 «Аллигатор» — это разведывательно-ударный вертолёт соосной схемы с бронированной кабиной и уникальной вертолётной системой катапультирования экипажа К-37-800М.',
      'с-500': 'ЗРС С-500 «Прометей» — это система ПВО-ПРО дальнего действия, способная перехватывать баллистические ракеты, гиперзвуковые аппараты и цели в ближнем космосе.',
      'с-400': 'ЗРС С-400 «Триумф» — это зенитная ракетная система большой и средней дальности (до 400 км с ракетой 40Н6Е), одновременно обстреливающая до 80 воздушных целей.',
      'панцирь': '«Панцирь-С1» (и морской «Панцирь-М») — это зенитный ракетно-пушечный комплекс ближнего рубежа с 12 зенитными ракетами и двумя 30-мм автоматами для перехвата дронов и ракет.',
      'ланцет': '«Ланцет» — это российский барражирующий боеприпас (дрон-камикадзе) с Х-образным оперением для высокоточного поражения бронетехники, артиллерии и РЛС противника.',
      'орион': '«Орион» («Иноходец») — это средневысотный разведывательно-ударный БПЛА большой продолжительности полёта (до 24 часов), несущий корректируемые бомбы и ракеты.',
      'орлан-10': '«Орлан-10» — это самый массовый многоцелевой разведывательный БПЛА ВС РФ, применяемый для корректировки артиллерии и в составе комплексов РЭБ «Леер-3».',
      'охотник': 'С-70 «Охотник» — это тяжёлый реактивный ударный БПЛА схемы «летающее крыло» с технологиями малозаметности, работающий в связке с истребителем Су-57.',
      'бмд-4м': 'БМД-4М — это авиадесантируемая боевая машина десанта с боевым модулем «Бахча-У» (100-мм и 30-мм пушки), способная десантироваться на парашютах вместе с экипажем.',
      'красуха-4': '1РЛ257 «Красуха-4» — это наземный комплекс радиоэлектронной борьбы (РЭБ), подавляющий бортовые радары самолётов разведки, ударной авиации и спутники на дальности до 300 км.',
      'корнет': '9К135 «Корнет» — это переносной противотанковый ракетный комплекс с наведением по лазерному лучу и пробитием до 1200–1300 мм брони за динамической защитой.',
      'ак-12': 'АК-12 — это 5,45-мм автомат Калашникова 5-го поколения, принятый на вооружение ВС РФ в составе боевой экипировки «Ратник» с вывешенным стволом и планками Пикатинни.',
      'витязь': 'ДТ-30ПМ «Витязь» — это двухзвенный гусеничный снегоболотоход грузоподъёмностью 30 тонн, способный преодолевать болота, глубокий снег и водные преграды в Арктике.'
    };

    function buildSmartAnswerNote(qText, rightAns) {
      const lowAns = rightAns.toLowerCase();
      for (const [key, definition] of Object.entries(directDefinitions)) {
        if (lowAns.includes(key)) return definition;
      }

      // Если ответа нет в коротком списке — формируем живое, осмысленное определение из сути вопроса и ответа
      const cleanQ = qText
        .replace(/^(Какой|Какая|Какое|Какие|Как называется|Сколько|Для какой задачи|К какому роду войск)\s+/i, '')
        .replace(/\?$/, '')
        .trim();
      const lowerFirst = cleanQ.charAt(0).toLowerCase() + cleanQ.slice(1);
      return `${rightAns} — это ${lowerFirst}.`;
    }

    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.quiz-opt');
      if (!optBtn) return;

      setTimeout(() => {
        const card = optBtn.closest('.quiz-card');
        if (!card) return;
        card.querySelectorAll('.quiz-explain-box').forEach(el => el.remove());

        const rightBtn = card.querySelector('.quiz-opt.correct');
        const rightText = rightBtn ? rightBtn.innerText.trim() : '';
        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText.trim() : '';
        const explanation = buildSmartAnswerNote(qTitle, rightText);

        const nextDiv = card.querySelector('#q-next');
        const expHtml = `
          <div class="quiz-explain-box" style="
            margin-top: 14px; padding: 12px 16px;
            background: rgba(0, 180, 255, 0.12);
            border: 1px solid rgba(0, 180, 255, 0.45);
            border-left: 4px solid #facc15;
            color: #e4f1ff; font-size: 13.5px; line-height: 1.55;
          ">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">
              📘 Тактическая справка:
            </div>
            <div>${explanation}</div>
          </div>
        `;
        if (nextDiv) nextDiv.insertAdjacentHTML('beforebegin', expHtml);
        else card.insertAdjacentHTML('beforeend', expHtml);
      }, 90);
    }, true);
  })();
} catch (err) { console.error(err); }
;try {
  (function fixMarshalAndGeneralArmyEpaulettes() {
    function renderExactPogonSVG(type, isNavy = false) {
      const bg = isNavy ? '#08111e' : '#1b2b1e';
      const border = isNavy ? '#facc15' : '#c0392b';
      const gold = '#facc15';

      const star = (cx, cy, r = 5.5, redEdge = false) =>
        `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="${redEdge ? '#dc2626' : '#78350f'}" stroke-width="${redEdge ? '1.1' : '0.6'}"/>`;

      let inner = '';
      if (type === 'private') inner = '';
      else if (type === 'efr') inner = `<rect x="7" y="45" width="30" height="5" fill="${gold}"/>`;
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
        if (!isNavy) {
          // Генерал армии (как на образце): вверху малая звезда в лавровом венке, внизу большая звезда
          inner = `
            <path d="M15,25 C12,30 13,37 20,40 M29,25 C32,30 31,37 24,40" fill="none" stroke="${gold}" stroke-width="1.8" stroke-linecap="round"/>
            ${star(22, 32, 4.5, true)}
            ${star(22, 66, 10.5, true)}
          `;
        } else {
          // Адмирал флота: большая звезда в обрамлении лаврового венка с якорем
          inner = `
            <path d="M12,44 C8,52 10,64 19,69 M32,44 C36,52 34,64 25,69" fill="none" stroke="${gold}" stroke-width="2" stroke-linecap="round"/>
            ${star(22, 56, 9.5, false)}
            <path d="M22,50 V61 M18,53 H26 M17,58 C18,62 26,62 27,58" fill="none" stroke="#08111e" stroke-width="1.5" stroke-linecap="round"/>
          `;
        }
      } else if (type === 'marshal') {
        // Маршал РФ (как на образце): вверху двуглавый орёл (Герб РФ), внизу большая звезда 40 мм с сиянием
        inner = `
          <g fill="${gold}" stroke="${gold}" stroke-width="0.9">
            <path d="M13,31 Q16,24 22,28 Q28,24 31,31 Q29,37 22,35 Q15,37 13,31 Z"/>
            <circle cx="19.5" cy="24.5" r="1.4"/>
            <circle cx="24.5" cy="24.5" r="1.4"/>
            <line x1="22" y1="20.5" x2="22" y2="25"/>
            <rect x="20.2" y="29" width="3.6" height="4.2" fill="#dc2626" stroke="none"/>
          </g>
          <polygon points="22,51 25,60 34,60 27,66 30,75 22,69 14,75 17,66 10,60 19,60" fill="rgba(255,255,255,0.28)" transform="rotate(36 22 64)"/>
          ${star(22, 64, 11.2, true)}
        `;
      }

      return `<svg class="pogon-svg" viewBox="0 0 44 96"><polygon points="10,6 34,6 38,20 38,90 6,90 6,20" fill="${bg}" stroke="${border}" stroke-width="2"/><circle cx="22" cy="13" r="3" fill="${gold}"/>${inner}</svg>`;
    }

    if (window.structureTabs && window.structureTabs.ranks) {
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
                  <th>Состав военнослужащих</th>
                  <th>Войсковой погон</th>
                  <th>Войсковое звание</th>
                  <th>Корабельный погон</th>
                  <th>Корабельное звание</th>
                </tr>
                ${ranksData.map(([group, armyName, navyName, code]) => `
                  <tr>
                    <td style="color:#8fb3d9; font-weight:700;">${group}</td>
                    <td style="padding:8px;">${renderExactPogonSVG(code, false)}</td>
                    <td><b style="color:#ffffff; font-size:14.5px;">${armyName}</b></td>
                    <td style="padding:8px;">${navyName === '—' ? '—' : renderExactPogonSVG(code, true)}</td>
                    <td><b style="color:#38bdf8; font-size:14.5px;">${navyName}</b></td>
                  </tr>
                `).join('')}
              </table>
            </div>
          </div>
        `;
      };
    }
  })();
} catch (err) { console.error(err); }
;try {
 ;try {
  (function restoreCompareWithoutDashesAndRadarPvo() {
    // 1. ВОССТАНАВЛИВАЕМ «ПОЛИГОН ПВО» (РАДАР С 5 УРОВНЯМИ И КРАСНЫМ ТРАССЕРОМ)
    window.showRadarGamePage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Боевой тренажёр расчёта ПВО • Красный трассер • 5 уровней';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const levels = [
        { num: 1, title: 'Ур. 1: Дозвуковые БПЛА', speed: 0.95, goal: 5, spawnRate: 0.016 },
        { num: 2, title: 'Ур. 2: Крылатые ракеты', speed: 1.45, goal: 12, spawnRate: 0.022 },
        { num: 3, title: 'Ур. 3: Массированный налёт', speed: 1.95, goal: 22, spawnRate: 0.028 },
        { num: 4, title: 'Ур. 4: Сверхзвуковые цели', speed: 2.55, goal: 35, spawnRate: 0.034 },
        { num: 5, title: 'Ур. 5: Гиперзвуковой рубеж', speed: 3.25, goal: 999, spawnRate: 0.042 }
      ];

      let curLvl = 0, score = 0, ammo = 10, running = true;
      const targets = [], missiles = [], redTracers = [], explosions = [];

      box.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center;">
          <div style="margin-bottom: 12px; text-align: left;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
          <h2 class="section-title" style="margin-bottom: 10px;">Полигон ПВО • Перехват воздушных целей</h2>

          <div style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            ${levels.map((lv, i) => `
              <button class="tb-unit-btn ${i === 0 ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-pvolvl="${i}">${lv.title}</button>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:center; gap:20px; align-items:center; margin-bottom:10px; flex-wrap:wrap;">
            <span style="color:#facc15; font-weight:900;">УРОВЕНЬ: <span id="rg-lvl">1 / 5</span></span>
            <span style="color:#00b4ff; font-weight:800;">СБИТО: <span id="rg-score">0</span> / <span id="rg-goal">5</span></span>
            <span style="color:#2ecc71; font-weight:800;">РАКЕТЫ В ПУ: <span id="rg-ammo">10</span></span>
            <button id="rg-reload" class="ui-btn" style="padding:5px 14px;">Перезарядить ПУ ↻</button>
          </div>

          <canvas id="radar-game-canvas" width="520" height="520" style="width:100%; max-width:520px; height:520px; background:radial-gradient(circle, #061c18 0%, #03090e 100%); border:2px solid #00b4ff; border-radius:50%; box-shadow:0 0 30px rgba(0,180,255,0.3); cursor:crosshair; touch-action:none;"></canvas>
        </div>
      `;

      const canvas = document.getElementById('radar-game-canvas');
      const ctx = canvas.getContext('2d');
      const cx = 260, cy = 260;
      let sweep = 0;

      function setLevel(idx) {
        curLvl = idx;
        const lv = levels[curLvl];
        document.getElementById('rg-lvl').innerText = `${lv.num} / 5`;
        document.getElementById('rg-goal').innerText = lv.num === 5 ? '∞' : lv.goal;
        document.querySelectorAll('[data-pvolvl]').forEach((b, i) => b.classList.toggle('active', i === curLvl));
      }

      document.querySelectorAll('[data-pvolvl]').forEach(btn => {
        btn.onclick = () => {
          ammo = 10;
          document.getElementById('rg-ammo').innerText = ammo;
          setLevel(Number(btn.dataset.pvolvl));
        };
      });

      document.getElementById('rg-reload').onclick = () => {
        ammo = 10;
        document.getElementById('rg-ammo').innerText = ammo;
      };

      canvas.addEventListener('pointerdown', (e) => {
        if (!running || ammo <= 0) return;
        const rect = canvas.getBoundingClientRect();
        const tx = (e.clientX - rect.left) * (canvas.width / rect.width);
        const ty = (e.clientY - rect.top) * (canvas.height / rect.height);
        ammo--;
        document.getElementById('rg-ammo').innerText = ammo;

        redTracers.push({ x1: cx, y1: cy, x2: tx, y2: ty, t: 0 });
        missiles.push({ x: cx, y: cy, tx, ty, speed: 8.2 });
      });

      function spawnTarget() {
        const lv = levels[curLvl];
        const angle = Math.random() * Math.PI * 2;
        const r = 248;
        targets.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          speed: lv.speed * (0.85 + Math.random() * 0.35),
          code: 'Ц-' + Math.floor(100 + Math.random() * 899)
        });
      }
      spawnTarget();
      spawnTarget();

      function loop() {
        if (!document.getElementById('radar-game-canvas')) { running = false; return; }
        const lv = levels[curLvl];

        ctx.fillStyle = 'rgba(3, 12, 16, 0.28)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = 'rgba(0, 210, 180, 0.24)';
        ctx.lineWidth = 1;
        [75, 150, 225].forEach(rad => {
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(cx, 10); ctx.lineTo(cx, 510);
        ctx.moveTo(10, cy); ctx.lineTo(510, cy);
        ctx.stroke();

        sweep += 0.038;
        ctx.strokeStyle = 'rgba(0, 255, 190, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(sweep) * 250, cy + Math.sin(sweep) * 250);
        ctx.stroke();

        if (Math.random() < lv.spawnRate && targets.length < 3 + curLvl) spawnTarget();

        for (let i = targets.length - 1; i >= 0; i--) {
          const t = targets[i];
          const dx = cx - t.x, dy = cy - t.y;
          const dist = Math.hypot(dx, dy);
          t.x += (dx / dist) * t.speed;
          t.y += (dy / dist) * t.speed;

          ctx.fillStyle = '#ff3b5c';
          ctx.beginPath(); ctx.arc(t.x, t.y, 6, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px monospace';
          ctx.fillText(t.code, t.x + 9, t.y - 6);

          if (dist < 18) targets.splice(i, 1);
        }

        for (let i = redTracers.length - 1; i >= 0; i--) {
          const s = redTracers[i];
          s.t += 0.16;
          const head = Math.min(1, s.t);
          const tail = Math.max(0, s.t - 0.5);
          const hx = s.x1 + (s.x2 - s.x1) * head;
          const hy = s.y1 + (s.y2 - s.y1) * head;
          const tx = s.x1 + (s.x2 - s.x1) * tail;
          const ty = s.y1 + (s.y2 - s.y1) * tail;

          ctx.save();
          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(255, 30, 30, 0)');
          grad.addColorStop(0.5, '#ff1e1e');
          grad.addColorStop(1, '#ffcccc');

          ctx.strokeStyle = grad;
          ctx.shadowColor = '#ff1e1e';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
          ctx.restore();

          if (s.t >= 1.35) redTracers.splice(i, 1);
        }

        for (let i = missiles.length - 1; i >= 0; i--) {
          const m = missiles[i];
          const dx = m.tx - m.x, dy = m.ty - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 10) {
            explosions.push({ x: m.tx, y: m.ty, r: 4, alpha: 1 });
            for (let j = targets.length - 1; j >= 0; j--) {
              if (Math.hypot(targets[j].x - m.tx, targets[j].y - m.ty) < 30) {
                targets.splice(j, 1);
                score++;
                document.getElementById('rg-score').innerText = score;
                if (curLvl < levels.length - 1 && score >= lv.goal) {
                  ammo = 10;
                  document.getElementById('rg-ammo').innerText = ammo;
                  setLevel(curLvl + 1);
                  if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);
                }
              }
            }
            missiles.splice(i, 1);
          } else {
            m.x += (dx / dist) * m.speed;
            m.y += (dy / dist) * m.speed;
            ctx.fillStyle = '#ff4d4d';
            ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, Math.PI * 2); ctx.fill();
          }
        }

        for (let i = explosions.length - 1; i >= 0; i--) {
          const ex = explosions[i];
          ex.r += 2.2;
          ex.alpha -= 0.05;
          if (ex.alpha <= 0) { explosions.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(255, 70, 70, ${ex.alpha})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke();
        }

        requestAnimationFrame(loop);
      }
      loop();

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'radar' }, '', '#radar');
    };

    // 2. ВОССТАНАВЛИВАЕМ ПОЛНОЕ СРАВНЕНИЕ БЕЗ ПРОЧЕРКОВ «—»
    function normalizeParamKey(rawKey) {
      const k = rawKey.toLowerCase().trim();
      if (k.includes('габарит')) return 'Масса и габариты';
      if (k.includes('масс') || k.includes('водоизм')) return 'Боевая масса';
      if (k.includes('экипаж') || k.includes('расчёт') || k.includes('десант')) return 'Экипаж';
      if (k.includes('скорост')) return 'Максимальная скорость';
      if (k.includes('запас хода') || k.includes('дальность полёта') || k.includes('дальность плавания')) return 'Запас хода / Дальность действия';
      if (k.includes('вооруж') || k.includes('основное орудие') || k.includes('ракетн') || k.includes('артиллерийск') || k.includes('калибр')) return 'Основное вооружение и БК';
      if (k.includes('динамическ') || k.includes('активн')) return 'Динамическая и активная защита';
      if (k.includes('брон') || k.includes('защит')) return 'Состав брони и защита';
      if (k.includes('двигател') || k.includes('силовая установка') || k.includes('энергетическ')) return 'Силовая установка и мощность';
      if (k.includes('прицел') || k.includes('суо') || k.includes('управлен') || k.includes('брэф') || k.includes('рлс') || k.includes('радиолокац')) return 'Система управления огнём / БРЭО';
      if (k.includes('боеприпас') || k.includes('снаряд')) return 'Типы применяемых боеприпасов';
      return rawKey.trim();
    }

    function buildUnifiedSpecs(item) {
      const unified = new Map();
      const put = (key, val) => {
        if (!val) return;
        if (unified.has(key)) {
          const prev = unified.get(key);
          if (!prev.includes(val) && val.length > prev.length) unified.set(key, val);
        } else {
          unified.set(key, val);
        }
      };

      (item.stats || []).forEach(([val, label]) => put(normalizeParamKey(label), val));
      (item.specs || []).forEach(([label, val]) => put(normalizeParamKey(label), val));

      if (!unified.has('Назначение и класс')) unified.set('Назначение и класс', item.short || item.tag.replace(' • 3D', ''));
      if (!unified.has('Раздел ВС РФ')) unified.set('Раздел ВС РФ', item.tag.replace(' • 3D', ''));
      if (!unified.has('Динамическая и активная защита')) {
        unified.set('Динамическая и активная защита', item.id === 't14' ? 'КАЗ «Афганит» + встроенная ДЗ «Малахит»' : 'Штатный комплекс защиты / БКО ВС РФ');
      }
      if (!unified.has('Система управления огнём / БРЭО')) {
        unified.set('Система управления огнём / БРЭО', item.id === 't14' ? 'Цифровая БИУС «Армата» + РЛС АФАР + тепловизор 3-го поколения' : 'Цифровой прицельно-навигационный комплекс ВС РФ');
      }
      if (!unified.has('Типы применяемых боеприпасов')) {
        unified.set('Типы применяемых боеприпасов', 'Штатная номенклатура боеприпасов ВС РФ данного калибра/класса');
      }
      return unified;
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
      const optionsHtml = (sel) => items.map(it =>
        `<option value="${it.id}" ${it.id === sel ? 'selected' : ''}>${it.name}</option>`
      ).join('');

      const mapA = buildUnifiedSpecs(itemA);
      const mapB = buildUnifiedSpecs(itemB);
      const keys = Array.from(new Set([...mapA.keys(), ...mapB.keys()]));

      const rowsHtml = keys.map(k => {
        const vA = mapA.get(k) || 'Штатная комплектация ВС РФ';
        const vB = mapB.get(k) || 'Штатная комплектация ВС РФ';
        const isDiff = vA !== vB;
        if (onlyDiff && !isDiff) return '';
        return `
          <tr class="${isDiff ? 'drom-diff' : ''}">
            <td style="text-align:right; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${vA}</td>
            <th style="text-align:center;">${k}</th>
            <td style="text-align:left; font-weight:700; color:${isDiff ? '#e8f4ff' : '#8fb3d9'};">${vB}</td>
          </tr>
        `;
      }).join('');

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← На главную</button></div>
          <h2 class="section-title">Сравнение тактико-технических характеристик образцов ВВТ</h2>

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
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'compare' }, '', '#compare');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function restoreTacticalBoardAndExactEpaulettes() {
    const css = document.createElement('style');
    css.textContent = `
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
        filter: drop-shadow(0 2px 6px rgba(0,0,0,0.8));
      }
    `;
    document.head.appendChild(css);

    // 1. ВОССТАНАВЛИВАЕМ ПОЛНОЭКРАННЫЙ «БОЕВОЙ ПОРЯДОК» (С ГРУППИРОВКАМИ, ОКРУГАМИ, ДШГ И ОХВАТАМИ)
    window.showTacticalBoardPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Полноэкранная тактическая карта • Боевой порядок и охваты';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const unitCatalog = {
        infantry: {
          col: '#00e5ff', icon: '🪂',
          models: ['ДШГ', 'Штурм. отряд', 'МС отделение', 'Разведгруппа', 'Расчёт ПТРК', 'Расчёт БПЛА']
        },
        tank: {
          col: '#2ecc71', icon: '🛡️',
          models: ['Т-90М', 'Т-14 «Армата»', 'Т-80БВМ', 'БМПТ', 'БМП-3 / БМД-4М']
        },
        air: {
          col: '#38bdf8', icon: '✈️',
          models: ['Су-35С', 'Су-25СМ3', 'Ту-95МС', 'Ка-52', 'Ми-28НМ']
        },
        arty: {
          col: '#facc15', icon: '💥',
          models: ['2С35 «Коалиция»', 'ТОС-1А', 'РСЗО «Ураган»', '«Искандер-М»', 'САО «Хоста»']
        },
        pvo: {
          col: '#ff7b00', icon: '📡',
          models: ['С-400', 'С-350 «Витязь»', '«Панцирь-С1»', '«Тор-М2»', '«Бук-М3»']
        }
      };

      let activeGroup = 'infantry';
      let activeModel = unitCatalog.infantry.models[0];
      let arrowType = null;
      const placedUnits = [];
      const arrows = [];
      let dragStart = null;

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

          <div id="tb-group-bar" class="tb-toolbar" style="margin:8px 0;">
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
      function renderModelsBar() {
        if (arrowType) {
          const desc = arrowType === 'straight' ? 'прямого удара' : (arrowType === 'flank_left' ? 'левого флангового охвата' : 'правого флангового охвата');
          modelsBar.innerHTML = `<span style="color:#facc15; font-size:12.5px; font-weight:800;">Режим стрелки (${desc}): зажмите левую кнопку мыши в точке старта и протяните к цели.</span>`;
          return;
        }
        const grp = unitCatalog[activeGroup];
        modelsBar.innerHTML = `<span style="color:#8fb3d9; font-size:11.5px; font-weight:800; margin-right:6px;">ЮНИТ:</span>` +
          grp.models.map(m => `
            <button class="tb-unit-btn ${m === activeModel ? 'active' : ''}" style="font-size:11.5px; padding:5px 10px;" data-model="${m}">${grp.icon} ${m}</button>
          `).join('');

        modelsBar.querySelectorAll('[data-model]').forEach(btn => {
          btn.onclick = () => { activeModel = btn.dataset.model; renderModelsBar(); };
        });
      }
      renderModelsBar();

      box.querySelectorAll('[data-grp]').forEach(btn => {
        btn.onclick = () => {
          box.querySelectorAll('[data-grp], [data-arrow]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          arrowType = null;
          activeGroup = btn.dataset.grp;
          activeModel = unitCatalog[activeGroup].models[0];
          renderModelsBar();
        };
      });

      box.querySelectorAll('[data-arrow]').forEach(btn => {
        btn.onclick = () => {
          box.querySelectorAll('[data-grp], [data-arrow]').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          arrowType = btn.dataset.arrow;
          renderModelsBar();
        };
      });

      const canvas = document.getElementById('tactical-board-canvas');
      const ctx = canvas.getContext('2d');

      document.getElementById('tb-undo-btn').onclick = () => {
        if (arrowType && arrows.length) arrows.pop();
        else if (placedUnits.length) placedUnits.pop();
        else if (arrows.length) arrows.pop();
        drawBoard();
      };

      document.getElementById('tb-clear-btn').onclick = () => {
        placedUnits.length = 0; arrows.length = 0; drawBoard();
      };

      const getCoords = (e) => {
        const r = canvas.getBoundingClientRect();
        return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
      };

      canvas.addEventListener('pointerdown', (e) => {
        const p = getCoords(e);
        if (arrowType) {
          dragStart = p;
        } else {
          const grp = unitCatalog[activeGroup];
          const gName = document.getElementById('tb-group-name').value.trim();
          const dist = document.getElementById('tb-district-sel').value;
          placedUnits.push({
            x: p.x, y: p.y,
            icon: grp.icon,
            label: activeModel,
            sub: gName ? `${dist} • ${gName}` : dist,
            col: grp.col
          });
          drawBoard();
        }
      });

      canvas.addEventListener('pointerup', (e) => {
        if (arrowType && dragStart) {
          const end = getCoords(e);
          if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) {
            arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y, kind: arrowType });
          }
          dragStart = null;
          drawBoard();
        }
      });

      function drawTacticalArrow(ar) {
        const { x1, y1, x2, y2, kind } = ar;
        const dx = x2 - x1, dy = y2 - y1;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const dist = Math.hypot(dx, dy);
        const nx = -dy / dist, ny = dx / dist;

        let cx = mx, cy = my;
        if (kind === 'flank_left') { cx = mx + nx * (dist * 0.42); cy = my + ny * (dist * 0.42); }
        if (kind === 'flank_right') { cx = mx - nx * (dist * 0.42); cy = my - ny * (dist * 0.42); }

        const isFlank = kind !== 'straight';
        ctx.strokeStyle = isFlank ? '#facc15' : '#f43f5e';
        ctx.fillStyle = isFlank ? '#facc15' : '#f43f5e';
        ctx.lineWidth = 4.5;

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        if (isFlank) ctx.quadraticCurveTo(cx, cy, x2, y2);
        else ctx.lineTo(x2, y2);
        ctx.stroke();

        const angle = isFlank ? Math.atan2(y2 - cy, x2 - cx) : Math.atan2(dy, dx);
        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 18 * Math.cos(angle - 0.38), y2 - 18 * Math.sin(angle - 0.38));
        ctx.lineTo(x2 - 18 * Math.cos(angle + 0.38), y2 - 18 * Math.sin(angle + 0.38));
        ctx.closePath();
        ctx.fill();
      }

      function drawBoard() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)'; ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
        for (let y = 0; y < canvas.height; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)'; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.moveTo(0, 410); ctx.bezierCurveTo(500, 310, 1050, 490, 1600, 360); ctx.stroke();

        ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)'; ctx.lineWidth = 2; ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.moveTo(0, 260); ctx.quadraticCurveTo(800, 200, 1600, 280); ctx.stroke(); ctx.setLineDash([]);

        arrows.forEach(a => drawTacticalArrow(a));

        placedUnits.forEach(u => {
          const textW = Math.max(u.label.length * 7.2, u.sub.length * 6.2);
          const boxW = Math.max(76, Math.min(165, textW + 18));
          const boxH = 42;

          ctx.fillStyle = 'rgba(5, 12, 22, 0.94)';
          ctx.strokeStyle = u.col;
          ctx.lineWidth = 1.8;
          ctx.fillRect(u.x - boxW / 2, u.y - boxH / 2, boxW, boxH);
          ctx.strokeRect(u.x - boxW / 2, u.y - boxH / 2, boxW, boxH);

          ctx.font = 'bold 11.5px Arial';
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.fillText(`${u.icon} ${u.label}`, u.x, u.y - 3);

          ctx.font = 'bold 9.5px Arial';
          ctx.fillStyle = u.col;
          ctx.fillText(u.sub, u.x, u.y + 13);
        });
      }

      drawBoard();
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
    };

    // 2. ВОССТАНАВЛИВАЕМ ТОЧНЫЕ УСТАВНЫЕ ПОГОНЫ (СТАРШИНА, СТ. СЕРЖАНТ, ГЕНЕРАЛ АРМИИ, АДМИРАЛ ФЛОТА, МАРШАЛ РФ)
    function renderExactPogonSVG(type, isNavy = false) {
      const bg = isNavy ? '#08111e' : '#1b2b1e';
      const border = isNavy ? '#facc15' : '#c0392b';
      const gold = '#facc15';

      const star = (cx, cy, r = 5.5, redEdge = false) =>
        `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="${redEdge ? '#dc2626' : '#78350f'}" stroke-width="${redEdge ? '1.1' : '0.6'}"/>`;

      let inner = '';
      if (type === 'private') inner = '';
      else if (type === 'efr') inner = `<rect x="7" y="45" width="30" height="5" fill="${gold}"/>`;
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
        if (!isNavy) {
          inner = `
            <path d="M15,25 C12,30 13,37 20,40 M29,25 C32,30 31,37 24,40" fill="none" stroke="${gold}" stroke-width="1.8" stroke-linecap="round"/>
            ${star(22, 32, 4.5, true)}
            ${star(22, 66, 10.5, true)}
          `;
        } else {
          inner = `
            <path d="M12,44 C8,52 10,64 19,69 M32,44 C36,52 34,64 25,69" fill="none" stroke="${gold}" stroke-width="2" stroke-linecap="round"/>
            ${star(22, 56, 9.5, false)}
            <path d="M22,50 V61 M18,53 H26 M17,58 C18,62 26,62 27,58" fill="none" stroke="#08111e" stroke-width="1.5" stroke-linecap="round"/>
          `;
        }
      } else if (type === 'marshal') {
        inner = `
          <g fill="${gold}" stroke="${gold}" stroke-width="0.9">
            <path d="M13,31 Q16,24 22,28 Q28,24 31,31 Q29,37 22,35 Q15,37 13,31 Z"/>
            <circle cx="19.5" cy="24.5" r="1.4"/>
            <circle cx="24.5" cy="24.5" r="1.4"/>
            <line x1="22" y1="20.5" x2="22" y2="25"/>
            <rect x="20.2" y="29" width="3.6" height="4.2" fill="#dc2626" stroke="none"/>
          </g>
          <polygon points="22,51 25,60 34,60 27,66 30,75 22,69 14,75 17,66 10,60 19,60" fill="rgba(255,255,255,0.28)" transform="rotate(36 22 64)"/>
          ${star(22, 64, 11.2, true)}
        `;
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
                <th>Состав военнослужащих</th>
                <th>Войсковой погон</th>
                <th>Войсковое звание</th>
                <th>Корабельный погон</th>
                <th>Корабельное звание</th>
              </tr>
              ${ranksData.map(([group, armyName, navyName, code]) => `
                <tr>
                  <td style="color:#8fb3d9; font-weight:700;">${group}</td>
                  <td style="padding:8px;">${renderExactPogonSVG(code, false)}</td>
                  <td><b style="color:#ffffff; font-size:14.5px;">${armyName}</b></td>
                  <td style="padding:8px;">${navyName === '—' ? '—' : renderExactPogonSVG(code, true)}</td>
                  <td><b style="color:#38bdf8; font-size:14.5px;">${navyName}</b></td>
                </tr>
              `).join('')}
            </table>
          </div>
        </div>
      `;
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function fixRedTracerLevelsInRadarAndCleanQuizNotes() {
    // 1. КРАСНЫЙ ТРАССЕР + 5 УРОВНЕЙ СЛОЖНОСТИ В «ПОЛИГОНЕ ПВО» (РАДАРЕ)
    window.showRadarGamePage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Боевой тренажёр расчёта ПВО • Красный трассер • 5 уровней';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const levels = [
        { num: 1, title: 'Ур. 1: Дозвуковые БПЛА', speed: 0.95, goal: 5, spawnRate: 0.016 },
        { num: 2, title: 'Ур. 2: Крылатые ракеты', speed: 1.45, goal: 12, spawnRate: 0.022 },
        { num: 3, title: 'Ур. 3: Массированный налёт', speed: 1.95, goal: 22, spawnRate: 0.028 },
        { num: 4, title: 'Ур. 4: Сверхзвуковые цели', speed: 2.55, goal: 35, spawnRate: 0.034 },
        { num: 5, title: 'Ур. 5: Гиперзвуковой рубеж', speed: 3.25, goal: 999, spawnRate: 0.042 }
      ];

      let curLvl = 0;
      let score = 0;
      let ammo = 10;
      let running = true;
      const targets = [];
      const missiles = [];
      const redTracers = [];
      const explosions = [];

      box.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center;">
          <div style="margin-bottom: 12px; text-align: left;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
          <h2 class="section-title" style="margin-bottom: 10px;">Полигон ПВО • Перехват воздушных целей</h2>

          <div id="pvo-levels-bar" style="display:flex; justify-content:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            ${levels.map((lv, i) => `
              <button class="tb-unit-btn ${i === 0 ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-pvolvl="${i}">${lv.title}</button>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:center; gap:20px; align-items:center; margin-bottom:10px; flex-wrap:wrap;">
            <span style="color:#facc15; font-weight:900;">УРОВЕНЬ: <span id="rg-lvl">1 / 5</span></span>
            <span style="color:#00b4ff; font-weight:800;">СБИТО: <span id="rg-score">0</span> / <span id="rg-goal">5</span></span>
            <span style="color:#2ecc71; font-weight:800;">РАКЕТЫ В ПУ: <span id="rg-ammo">10</span></span>
            <button id="rg-reload" class="ui-btn" style="padding:5px 14px;">Перезарядить ПУ ↻</button>
          </div>

          <canvas id="radar-game-canvas" width="520" height="520" style="width:100%; max-width:520px; height:520px; background:radial-gradient(circle, #061c18 0%, #03090e 100%); border:2px solid #00b4ff; border-radius:50%; box-shadow:0 0 30px rgba(0,180,255,0.3); cursor:crosshair; touch-action:none;"></canvas>
        </div>
      `;

      const canvas = document.getElementById('radar-game-canvas');
      const ctx = canvas.getContext('2d');
      const cx = 260, cy = 260;
      let sweep = 0;

      function setLevel(idx) {
        curLvl = idx;
        const lv = levels[curLvl];
        document.getElementById('rg-lvl').innerText = `${lv.num} / 5`;
        document.getElementById('rg-goal').innerText = lv.num === 5 ? '∞' : lv.goal;
        document.querySelectorAll('[data-pvolvl]').forEach((b, i) => b.classList.toggle('active', i === curLvl));
      }

      document.querySelectorAll('[data-pvolvl]').forEach(btn => {
        btn.onclick = () => {
          ammo = 10;
          document.getElementById('rg-ammo').innerText = ammo;
          setLevel(Number(btn.dataset.pvolvl));
        };
      });

      document.getElementById('rg-reload').onclick = () => {
        ammo = 10;
        document.getElementById('rg-ammo').innerText = ammo;
      };

      canvas.addEventListener('pointerdown', (e) => {
        if (!running || ammo <= 0) return;
        const rect = canvas.getBoundingClientRect();
        const tx = (e.clientX - rect.left) * (canvas.width / rect.width);
        const ty = (e.clientY - rect.top) * (canvas.height / rect.height);
        ammo--;
        document.getElementById('rg-ammo').innerText = ammo;

        // 1. Красный трассер выстрела
        redTracers.push({ x1: cx, y1: cy, x2: tx, y2: ty, t: 0 });
        // 2. Зенитная ракета-перехватчик
        missiles.push({ x: cx, y: cy, tx, ty, speed: 8.2 });
      });

      function spawnTarget() {
        const lv = levels[curLvl];
        const angle = Math.random() * Math.PI * 2;
        const r = 248;
        targets.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * r,
          speed: lv.speed * (0.85 + Math.random() * 0.35),
          code: 'Ц-' + Math.floor(100 + Math.random() * 899)
        });
      }
      spawnTarget();
      spawnTarget();

      function loop() {
        if (!document.getElementById('radar-game-canvas')) { running = false; return; }
        const lv = levels[curLvl];

        ctx.fillStyle = 'rgba(3, 12, 16, 0.28)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Сетка радара
        ctx.strokeStyle = 'rgba(0, 210, 180, 0.24)';
        ctx.lineWidth = 1;
        [75, 150, 225].forEach(rad => {
          ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
        });
        ctx.beginPath();
        ctx.moveTo(cx, 10); ctx.lineTo(cx, 510);
        ctx.moveTo(10, cy); ctx.lineTo(510, cy);
        ctx.stroke();

        // Луч сканера
        sweep += 0.038;
        ctx.strokeStyle = 'rgba(0, 255, 190, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(sweep) * 250, cy + Math.sin(sweep) * 250);
        ctx.stroke();

        if (Math.random() < lv.spawnRate && targets.length < 3 + curLvl) spawnTarget();

        // Воздушные цели
        for (let i = targets.length - 1; i >= 0; i--) {
          const t = targets[i];
          const dx = cx - t.x, dy = cy - t.y;
          const dist = Math.hypot(dx, dy);
          t.x += (dx / dist) * t.speed;
          t.y += (dy / dist) * t.speed;

          ctx.fillStyle = '#ff3b5c';
          ctx.beginPath(); ctx.arc(t.x, t.y, 6, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px monospace';
          ctx.fillText(t.code, t.x + 9, t.y - 6);

          if (dist < 18) targets.splice(i, 1);
        }

        // Красные трассеры
        for (let i = redTracers.length - 1; i >= 0; i--) {
          const s = redTracers[i];
          s.t += 0.16;
          const head = Math.min(1, s.t);
          const tail = Math.max(0, s.t - 0.5);
          const hx = s.x1 + (s.x2 - s.x1) * head;
          const hy = s.y1 + (s.y2 - s.y1) * head;
          const tx = s.x1 + (s.x2 - s.x1) * tail;
          const ty = s.y1 + (s.y2 - s.y1) * tail;

          ctx.save();
          const grad = ctx.createLinearGradient(tx, ty, hx, hy);
          grad.addColorStop(0, 'rgba(255, 30, 30, 0)');
          grad.addColorStop(0.5, '#ff1e1e');
          grad.addColorStop(1, '#ffcccc');

          ctx.strokeStyle = grad;
          ctx.shadowColor = '#ff1e1e';
          ctx.shadowBlur = 16;
          ctx.lineWidth = 4;
          ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
          ctx.restore();

          if (s.t >= 1.35) redTracers.splice(i, 1);
        }

        // Ракеты-перехватчики
        for (let i = missiles.length - 1; i >= 0; i--) {
          const m = missiles[i];
          const dx = m.tx - m.x, dy = m.ty - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 10) {
            explosions.push({ x: m.tx, y: m.ty, r: 4, alpha: 1 });
            for (let j = targets.length - 1; j >= 0; j--) {
              if (Math.hypot(targets[j].x - m.tx, targets[j].y - m.ty) < 30) {
                targets.splice(j, 1);
                score++;
                document.getElementById('rg-score').innerText = score;
                if (curLvl < levels.length - 1 && score >= lv.goal) {
                  ammo = 10;
                  document.getElementById('rg-ammo').innerText = ammo;
                  setLevel(curLvl + 1);
                  if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);
                }
              }
            }
            missiles.splice(i, 1);
          } else {
            m.x += (dx / dist) * m.speed;
            m.y += (dy / dist) * m.speed;
            ctx.fillStyle = '#ff4d4d';
            ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, Math.PI * 2); ctx.fill();
          }
        }

        // Взрывы перехвата
        for (let i = explosions.length - 1; i >= 0; i--) {
          const ex = explosions[i];
          ex.r += 2.2;
          ex.alpha -= 0.05;
          if (ex.alpha <= 0) { explosions.splice(i, 1); continue; }
          ctx.strokeStyle = `rgba(255, 70, 70, ${ex.alpha})`;
          ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.arc(ex.x, ex.y, ex.r, 0, Math.PI * 2); ctx.stroke();
        }

        requestAnimationFrame(loop);
      }
      loop();

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'radar' }, '', '#radar');
    };

    // 2. ПОЛНЫЙ СЛОВАРЬ ПОНЯТНЫХ ОБЪЯСНЕНИЙ ДЛЯ ВСЕХ ВОПРОСОВ ТЕСТА (БЕЗ ЗАГЛУШЕК)
    const directDefinitions = {
      'птс-4': 'ПТС-4 — это российский гусеничный плавающий транспортёр инженерных войск, предназначенный для десантной переправы артиллерии, автомобилей, бронетранспортёров и личного состава через водные преграды.',
      'плесецк': 'Плесецк — это самый северный в мире космодром (расположен в Архангельской области), главный военный космодром Космических войск ВКС России для запуска спутников военного назначения и испытаний ракет.',
      'тмс-65у': 'ТМС-65У — это тепловая машина специальной обработки войск РХБ защиты с авиационным турбореактивным двигателем ВК-1, применяемая для быстрой дегазации техники и постановки густых дымовых завес.',
      'солнцепёк': 'ТОС-1А «Солнцепёк» — это тяжёлая огнемётная система на шасси танка Т-72 (24 направляющие калибра 220 мм), состоящая на вооружении войск РХБ защиты и поражающая цели термобарическими снарядами.',
      'тосочка': 'ТОС-2 «Тосочка» — это тяжёлая огнемётная система нового поколения на колёсном шасси Урал-63706 с собственным краном-манипулятором и увеличенной дальностью стрельбы термобарическими ракетами.',
      'ярс': 'ПГРК РС-24 «Ярс» — это российский подвижный грунтовый и шахтный ракетный комплекс стратегического назначения с межконтинентальной баллистической ракетой (МБР), составляющий основу наземной группировки ядерного сдерживания РВСН.',
      'авангард': '«Авангард» — это российский стратегический ракетный комплекс РВСН шахтного базирования с гиперзвуковым планирующим крылатым боевым блоком, летящим со скоростью свыше 27 Махов.',
      'сармат': 'РС-28 «Сармат» — это новейший тяжёлый жидкостный стратегический ракетный комплекс шахтного базирования, способный доставлять боевые блоки по суборбитальным траекториям через оба полюса Земли.',
      'кинжал': 'Х-47М2 «Кинжал» — это гиперзвуковой авиационный ракетный комплекс (скорость свыше 10 Махов), запускаемый с высотных истребителей-перехватчиков МиГ-31К для поражения защищённых целей и авианосцев.',
      'циркон': '3М22 «Циркон» — это первая в мире серийная гиперзвуковая противокорабельная крылатая ракета морского базирования со скоростью около 9 Махов и дальностью более 1000 км.',
      'борей-а': 'РПКСН проекта 955А «Борей-А» — это серия атомных подводных крейсеров стратегического назначения 4-го поколения, каждый из которых несёт 16 межконтинентальных баллистических ракет Р-30 «Булава».',
      'князь владимир': '«Князь Владимир» — это головной атомный подводный крейсер модернизированного проекта 955А «Борей-А», вооружённый 16 стратегическими баллистическими ракетами «Булава».',
      'ясень-м': 'АПЛ проекта 885М «Ясень-М» — это многоцелевые атомные подводные лодки 4-го поколения, вооружённые крылатыми ракетами «Калибр-ПЛ», «Оникс» и гиперзвуковыми ракетами «Циркон».',
      'варшавянка': 'ДЭПЛ проекта 636.3 «Варшавянка» — это серия сверхмалошумных дизель-электрических подводных лодок ВМФ РФ («Чёрная дыра»), вооружённых крылатыми ракетами «Калибр-ПЛ».',
      'афганит': 'КАЗ «Афганит» — это комплекс активной защиты танка Т-14 «Армата» с радарами АФАР, обнаруживающий и сбивающий на подлёте противотанковые ракеты и бронебойные подкалиберные снаряды.',
      'реликт': 'ДЗ «Реликт» — это встроенная динамическая защита 3-го поколения (танки Т-90М, Т-80БВМ, Т-72Б3М), снижающая бронепробиваемость современных подкалиберных и тандемных снарядов более чем вдвое.',
      'гтд-1250': 'ГТД-1250 — это газотурбинный танковый двигатель мощностью 1250 л.с. танка Т-80БВМ, обеспечивающий мгновенный запуск при морозах до −50 °C и высокую скорость по бездорожью.',
      'калина': 'СУО «Калина» — это цифровая система управления огнём танка Т-90М «Прорыв», объединяющая тепловизионный прицел наводчика, панорамный прицел командира и автомат сопровождения цели.',
      'сосна-у': '«Сосна-У» — это многоканальный прицел наводчика (Т-72Б3М, Т-80БВМ) с тепловизором, лазерным дальномером и каналом наведения управляемых танковых ракет на дистанции до 5 км.',
      '2а82-1м': '2А82-1М — это 125-мм гладкоствольная танковая пушка повышенного могущества для танка Т-14 «Армата» с удлинённым стволом и увеличенной начальной скоростью снаряда.',
      'бахча-у': '«Бахча-У» — это унифицированный боевой модуль со 100-мм орудием-пусковой установкой 2А70, 30-мм пушкой 2А72 и 7,62-мм пулемётом ПКТМ, устанавливаемый на БМП-3 и БМД-4М.',
      'бережок': '«Бережок» — это боевой модуль модернизации БМП-2М с 30-мм пушкой 2А42, 4 ПТУР «Корнет», 30-мм гранатомётом АГ-30М и тепловизионным прицелом.',
      'бмпт': 'БМПТ «Терминатор» — это боевая машина поддержки танков на шасси Т-90 с двумя 30-мм пушками, 4 ПТУР «Атака-Т» и двумя гранатомётами АГС-17Д для подавления пехоты с ПТРК.',
      'бумеранг': 'К-17 «Бумеранг» — это перспективная колёсная боевая платформа 8×8 с кормовым выходом десанта, необитаемым боевым модулем и возможностью движения на плаву.',
      'т-15': 'Т-15 — это тяжёлая гусеничная боевая машина пехоты на базе платформы «Армата» с передним расположением двигателя и противоснарядным бронированием уровня танка.',
      'курганец': 'Б-11 «Курганец-25» — это средняя гусеничная боевая машина пехоты нового поколения с вынесенным необитаемым боевым модулем и усиленной противоминной защитой.',
      'тайфун-к': 'КамАЗ-63968 «Тайфун-К» — это защищённый бронеавтомобиль класса MRAP с V-образным противоминным днищем и комбинированной керамической бронёй (класс защиты 6а).',
      'тайфун-у': 'Урал-63095 «Тайфун-У» — это трёхосный защищённый бронеавтомобиль капотной компоновки для перевозки личного состава и монтажа разведывательных и связных комплексов.',
      'тигр-м': 'АМН-233114 «Тигр-М» — это многоцелевой армейский бронеавтомобиль 4×4, оснащаемый дистанционно управляемым боевым модулем «Арбалет-ДМ» с пулемётом «Корд» 12,7 мм.',
      'свинец-2': '3БМ60 «Свинец-2» — это современный 125-мм бронебойный оперённый подкалиберный снаряд (БОПС) повышенного удлинения для пробития современной многослойной брони.',
      'инвар-м': '9М119М «Инвар-М» — это управляемая противотанковая ракета с лазерным наведением и тандемной боевой частью, запускаемая прямо через ствол 125-мм пушки танка.',
      'хризантема': '9К123 «Хризантема-С» (машина 9П157-2) — это самоходный всепогодный ПТРК с радиолокационным и лазерным наведением, поражающий танки даже в плотном тумане и дыму.',
      'коалиция-св': '2С35 «Коалиция-СВ» — это перспективная 152-мм САУ с необитаемым боевым отделением, пневматическим заряжанием и дальностью стрельбы до 70 км.',
      'малка': '2С7М «Малка» — это самая мощная в мире 203-мм самоходная пушка большой мощности, предназначенная для разрушения бетонных укреплений и поражения целей на дальности до 47,5 км.',
      'тюльпан': '2С4 «Тюльпан» — это 240-мм самоходный миномёт (крупнейший калибр в мире), применяющий фугасные и корректируемые мины «Смельчак» для разрушения прочных укреплений.',
      'мальва': '2С43 «Мальва» — это 152-мм колёсная самоходная гаубица на шасси БАЗ-6910-027 (8×8), отличающаяся высокой скоростью переброски по дорогам и быстрой сменой позиции.',
      'торнадо-с': '9К515 «Торнадо-С» — это дальнобойная 300-мм реактивная система залпового огня (до 120 км) с корректируемыми снарядами, наводящимися по спутниковой системе ГЛОНАСС.',
      'ур-77': 'УР-77 «Метеорит» («Змей Горыныч») — это установка разминирования инженерных войск, проделывающая проходы шириной 6 м и длиной до 90 м в минных полях взрывным зарядом.',
      'имр-3м': 'ИМР-3М — это инженерная машина разграждения на шасси Т-90 с универсальным бульдозерным отвалом, стрелой-манипулятором и противоминной защитой.',
      'мту-90м': 'МТУ-90М — это танковый мостоукладчик, способный за 3 минуты навести металлический мост длиной 20 метров и грузоподъёмностью до 60 тонн без выхода экипажа.',
      'гмз-3': 'ГМЗ-3 — это гусеничный минный заградитель инженерных войск, предназначенный для скоростной постановки противотанковых минных полей в грунт и на поверхность.',
      'бмр-3ма': 'БМР-3МА «Вепрь» — это боевая машина разминирования на шасси Т-90 с колейным катковым тралом и передатчиком помех против радиоуправляемых фугасов.',
      'земледелие': 'ИСДМ «Земледелие» — это инженерная система дистанционного минирования, создающая минные поля любой конфигурации на дистанции до 15 км залпом реактивных снарядов.',
      'бат-2': 'БАТ-2 — это тяжёлый гусеничный путепрокладчик инженерных войск для расчистки завалов, засыпки воронок и прокладки колонных путей в сложной местности.',
      'су-57': 'Су-57 — это российский многофункциональный истребитель пятого поколения с технологиями малозаметности, радаром АФАР Н036 «Белка» и внутренними отсеками вооружения.',
      'ту-160': 'Ту-160 «Белый лебедь» — это сверхзвуковой стратегический ракетоносец-бомбардировщик с изменяемой стреловидностью крыла, самый крупный и мощный боевой самолёт в мире.',
      'ка-52': 'Ка-52 «Аллигатор» — это разведывательно-ударный вертолёт соосной схемы с бронированной кабиной и уникальной вертолётной системой катапультирования экипажа К-37-800М.',
      'с-500': 'ЗРС С-500 «Прометей» — это система ПВО-ПРО дальнего действия, способная перехватывать баллистические ракеты, гиперзвуковые аппараты и цели в ближнем космосе.',
      'с-400': 'ЗРС С-400 «Триумф» — это зенитная ракетная система большой и средней дальности (до 400 км с ракетой 40Н6Е), одновременно обстреливающая до 80 воздушных целей.',
      'панцирь': '«Панцирь-С1» (и морской «Панцирь-М») — это зенитный ракетно-пушечный комплекс ближнего рубежа с 12 зенитными ракетами и двумя 30-мм автоматами для перехвата дронов и ракет.',
      'ланцет': '«Ланцет» — это российский барражирующий боеприпас (дрон-камикадзе) с Х-образным оперением для высокоточного поражения бронетехники, артиллерии и РЛС противника.',
      'орион': '«Орион» («Иноходец») — это средневысотный разведывательно-ударный БПЛА большой продолжительности полёта (до 24 часов), несущий корректируемые бомбы и ракеты.',
      'орлан-10': '«Орлан-10» — это самый массовый многоцелевой разведывательный БПЛА ВС РФ, применяемый для корректировки артиллерии и в составе комплексов РЭБ «Леер-3».',
      'охотник': 'С-70 «Охотник» — это тяжёлый реактивный ударный БПЛА схемы «летающее крыло» с технологиями малозаметности, работающий в связке с истребителем Су-57.',
      'бмд-4м': 'БМД-4М — это авиадесантируемая боевая машина десанта с боевым модулем «Бахча-У» (100-мм и 30-мм пушки), способная десантироваться на парашютах вместе с экипажем.',
      'красуха-4': '1РЛ257 «Красуха-4» — это наземный комплекс радиоэлектронной борьбы (РЭБ), подавляющий бортовые радары самолётов разведки, ударной авиации и спутники на дальности до 300 км.',
      'корнет': '9К135 «Корнет» — это переносной противотанковый ракетный комплекс с наведением по лазерному лучу и пробитием до 1200–1300 мм брони за динамической защитой.',
      'ак-12': 'АК-12 — это 5,45-мм автомат Калашникова 5-го поколения, принятый на вооружение ВС РФ в составе боевой экипировки «Ратник» с вывешенным стволом и планками Пикатинни.',
      'витязь': 'ДТ-30ПМ «Витязь» — это двухзвенный гусеничный снегоболотоход грузоподъёмностью 30 тонн, способный преодолевать болота, глубокий снег и водные преграды в Арктике.'
    };

    function buildSmartAnswerNote(qText, rightAns) {
      const lowAns = rightAns.toLowerCase();
      for (const [key, definition] of Object.entries(directDefinitions)) {
        if (lowAns.includes(key)) return definition;
      }

      // Если ответа нет в коротком списке — формируем живое, осмысленное определение из сути вопроса и ответа
      const cleanQ = qText
        .replace(/^(Какой|Какая|Какое|Какие|Как называется|Сколько|Для какой задачи|К какому роду войск)\s+/i, '')
        .replace(/\?$/, '')
        .trim();
      const lowerFirst = cleanQ.charAt(0).toLowerCase() + cleanQ.slice(1);
      return `${rightAns} — это ${lowerFirst}.`;
    }

    document.addEventListener('click', (e) => {
      const optBtn = e.target.closest('.quiz-opt');
      if (!optBtn) return;

      setTimeout(() => {
        const card = optBtn.closest('.quiz-card');
        if (!card) return;
        card.querySelectorAll('.quiz-explain-box').forEach(el => el.remove());

        const rightBtn = card.querySelector('.quiz-opt.correct');
        const rightText = rightBtn ? rightBtn.innerText.trim() : '';
        const qTitle = card.querySelector('h3') ? card.querySelector('h3').innerText.trim() : '';
        const explanation = buildSmartAnswerNote(qTitle, rightText);

        const nextDiv = card.querySelector('#q-next');
        const expHtml = `
          <div class="quiz-explain-box" style="
            margin-top: 14px; padding: 12px 16px;
            background: rgba(0, 180, 255, 0.12);
            border: 1px solid rgba(0, 180, 255, 0.45);
            border-left: 4px solid #facc15;
            color: #e4f1ff; font-size: 13.5px; line-height: 1.55;
          ">
            <div style="color:#facc15; font-weight:900; font-size:12px; letter-spacing:0.8px; text-transform:uppercase; margin-bottom:4px;">
              📘 Тактическая справка:
            </div>
            <div>${explanation}</div>
          </div>
        `;
        if (nextDiv) nextDiv.insertAdjacentHTML('beforebegin', expHtml);
        else card.insertAdjacentHTML('beforeend', expHtml);
      }, 90);
    }, true);
  })();
} catch (err) { console.error(err); }
;try {
  (function fixMarshalAndGeneralArmyEpaulettes() {
    function renderExactPogonSVG(type, isNavy = false) {
      const bg = isNavy ? '#08111e' : '#1b2b1e';
      const border = isNavy ? '#facc15' : '#c0392b';
      const gold = '#facc15';

      const star = (cx, cy, r = 5.5, redEdge = false) =>
        `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="${redEdge ? '#dc2626' : '#78350f'}" stroke-width="${redEdge ? '1.1' : '0.6'}"/>`;

      let inner = '';
      if (type === 'private') inner = '';
      else if (type === 'efr') inner = `<rect x="7" y="45" width="30" height="5" fill="${gold}"/>`;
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
        if (!isNavy) {
          // Генерал армии (как на образце): вверху малая звезда в лавровом венке, внизу большая звезда
          inner = `
            <path d="M15,25 C12,30 13,37 20,40 M29,25 C32,30 31,37 24,40" fill="none" stroke="${gold}" stroke-width="1.8" stroke-linecap="round"/>
            ${star(22, 32, 4.5, true)}
            ${star(22, 66, 10.5, true)}
          `;
        } else {
          // Адмирал флота: большая звезда в обрамлении лаврового венка с якорем
          inner = `
            <path d="M12,44 C8,52 10,64 19,69 M32,44 C36,52 34,64 25,69" fill="none" stroke="${gold}" stroke-width="2" stroke-linecap="round"/>
            ${star(22, 56, 9.5, false)}
            <path d="M22,50 V61 M18,53 H26 M17,58 C18,62 26,62 27,58" fill="none" stroke="#08111e" stroke-width="1.5" stroke-linecap="round"/>
          `;
        }
      } else if (type === 'marshal') {
        // Маршал РФ (как на образце): вверху двуглавый орёл (Герб РФ), внизу большая звезда 40 мм с сиянием
        inner = `
          <g fill="${gold}" stroke="${gold}" stroke-width="0.9">
            <path d="M13,31 Q16,24 22,28 Q28,24 31,31 Q29,37 22,35 Q15,37 13,31 Z"/>
            <circle cx="19.5" cy="24.5" r="1.4"/>
            <circle cx="24.5" cy="24.5" r="1.4"/>
            <line x1="22" y1="20.5" x2="22" y2="25"/>
            <rect x="20.2" y="29" width="3.6" height="4.2" fill="#dc2626" stroke="none"/>
          </g>
          <polygon points="22,51 25,60 34,60 27,66 30,75 22,69 14,75 17,66 10,60 19,60" fill="rgba(255,255,255,0.28)" transform="rotate(36 22 64)"/>
          ${star(22, 64, 11.2, true)}
        `;
      }

      return `<svg class="pogon-svg" viewBox="0 0 44 96"><polygon points="10,6 34,6 38,20 38,90 6,90 6,20" fill="${bg}" stroke="${border}" stroke-width="2"/><circle cx="22" cy="13" r="3" fill="${gold}"/>${inner}</svg>`;
    }

    if (window.structureTabs && window.structureTabs.ranks) {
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
                  <th>Состав военнослужащих</th>
                  <th>Войсковой погон</th>
                  <th>Войсковое звание</th>
                  <th>Корабельный погон</th>
                  <th>Корабельное звание</th>
                </tr>
                ${ranksData.map(([group, armyName, navyName, code]) => `
                  <tr>
                    <td style="color:#8fb3d9; font-weight:700;">${group}</td>
                    <td style="padding:8px;">${renderExactPogonSVG(code, false)}</td>
                    <td><b style="color:#ffffff; font-size:14.5px;">${armyName}</b></td>
                    <td style="padding:8px;">${navyName === '—' ? '—' : renderExactPogonSVG(code, true)}</td>
                    <td><b style="color:#38bdf8; font-size:14.5px;">${navyName}</b></td>
                  </tr>
                `).join('')}
              </table>
            </div>
          </div>
        `;
      };
    }
  })();
} catch (err) { console.error(err); }



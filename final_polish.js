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

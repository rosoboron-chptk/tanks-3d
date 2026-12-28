;try {
  (function initGrandPatriotRoundPavilion3D() {
    // 1. Кнопка «🏛️ 3D-Ангар (Прогулка)» в шапке и возле «Наша продукция»
    function placeHangarButtonCleanly() {
      document.querySelectorAll('#open-hangar-btn, #open-hangar-btn-header').forEach(b => b.remove());

      const makeBtn = (id, extraStyle = '') => {
        const btn = document.createElement('button');
        btn.id = id;
        btn.className = 'ui-btn';
        btn.style.cssText = 'border:1px solid #facc15; background:rgba(250,204,21,0.14); color:#facc15; font-weight:900; padding:7px 14px; cursor:pointer; box-shadow:0 0 12px rgba(250,204,21,0.28); ' + extraStyle;
        btn.innerHTML = '🏛️ 3D-Ангар (Прогулка)';
        btn.onclick = () => openVirtualHangar();
        return btn;
      };

      const header = document.querySelector('header');
      if (header) header.appendChild(makeBtn('open-hangar-btn-header', 'margin-left:auto; margin-right:16px;'));

      const secTitle = document.querySelector('.section-title');
      if (secTitle) secTitle.appendChild(makeBtn('open-hangar-btn', 'margin-left:16px; font-size:13px; vertical-align:middle;'));
    }
    placeHangarButtonCleanly();
    setTimeout(placeHangarButtonCleanly, 600);

    // 2. Полноэкранный UI ангара
    const modal = document.createElement('div');
    modal.id = 'hangar3d-modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:99999; background:#09111e; font-family:Segoe UI, sans-serif; color:#fff; user-select:none;';
    modal.innerHTML = `
      <div id="hangar-canvas-wrap" style="width:100%; height:100%;"></div>

      <div style="position:fixed; top:14px; left:16px; right:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; pointer-events:none;">
        <div style="pointer-events:auto; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button id="h-exit-btn" style="background:#dc2626; color:#fff; border:none; padding:9px 16px; font-weight:800; border-radius:6px; cursor:pointer;">✕ Выйти из павильона</button>
          <button class="h-tp-btn" data-x="0" data-z="38" data-ry="0" style="background:#00b4ff; color:#04101f; border:none; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Центр (Оружейная)</button>
          <button class="h-tp-btn" data-x="-55" data-z="20" data-ry="0.6" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Бронетехника и Артиллерия</button>
          <button class="h-tp-btn" data-x="55" data-z="20" data-ry="-0.6" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">ПВО, Авиация и БПЛА</button>
          <button class="h-tp-btn" data-x="0" data-z="-64" data-ry="0" style="background:#0d1f36; color:#38bdf8; border:1px solid #38bdf8; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Бассейн ВМФ и Авианосец</button>
          <button class="h-tp-btn" data-x="-18" data-z="-95" data-ry="-1.57" style="background:#0d1f36; color:#facc15; border:1px solid #facc15; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">🪜 Трап на палубу авианосца</button>
        </div>
        <div style="background:rgba(10,20,36,0.9); border:1px solid #38bdf8; padding:8px 14px; border-radius:6px; font-size:12.5px; color:#e2e8f0;">
          <b>Клик по экрану</b> — камера мышью • <b>W A S D</b> — идти • <b>Shift</b> — бег • <b>R</b> — карточка ТТХ
        </div>
      </div>

      <div style="position:fixed; top:50%; left:50%; width:6px; height:6px; margin:-3px 0 0 -3px; background:#facc15; border-radius:50%; pointer-events:none; box-shadow:0 0 8px #facc15;"></div>

      <div id="h-prompt" style="display:none; position:fixed; bottom:28px; left:50%; transform:translateX(-50%); background:rgba(7,16,30,0.95); border:2px solid #facc15; padding:12px 24px; border-radius:8px; text-align:center; box-shadow:0 0 28px rgba(250,204,21,0.45);">
        <div id="h-prompt-name" style="font-size:18px; font-weight:900; color:#ffffff;"></div>
        <div style="font-size:13px; color:#facc15; margin-top:4px; font-weight:700;">Нажмите [R], чтобы открыть карточку ТТХ</div>
      </div>

      <div id="h-spec-card" style="display:none; position:fixed; top:76px; right:20px; width:390px; max-width:92vw; background:rgba(8,18,34,0.97); border:2px solid #00b4ff; border-radius:10px; padding:18px; box-shadow:0 12px 35px rgba(0,0,0,0.85); z-index:100000;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e3a5f; padding-bottom:8px; margin-bottom:10px;">
          <b id="h-card-title" style="font-size:17px; color:#facc15;"></b>
          <button id="h-card-close" style="background:none; border:none; color:#94a3b8; font-size:19px; cursor:pointer;">✕</button>
        </div>
        <div id="h-card-body" style="font-size:13px; color:#e2e8f0; line-height:1.5; max-height:65vh; overflow-y:auto;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    let engineStarted = false, scene, camera, renderer, gltfLoader;
    let exhibits = [], nearestExhibit = null, yaw = 0, pitch = 0;
    let carrierDeckBounds = null;
    const keys = {};

    function loadScript(src) {
      return new Promise((res, rej) => {
        if (document.querySelector(`script[src="${src}"]`)) return res();
        const s = document.createElement('script');
        s.src = src; s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }

    async function ensureThree() {
      if (window.THREE && window.THREE.GLTFLoader) return;
      const cdn = 'https://unpkg.com' + '/three@0.128.0';
      await loadScript(cdn + '/build/three.min.js');
      await loadScript(cdn + '/examples/js/loaders/GLTFLoader.js');
    }

    // Музейная табличка «Парк Патриот»
    function createPatriotPlaqueTexture(item) {
      const T = window.THREE;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#081529';
      ctx.fillRect(0, 0, 512, 320);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 492, 300);
      ctx.strokeStyle = '#00b4ff';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, 472, 280);

      ctx.fillStyle = '#0f294a';
      ctx.fillRect(22, 22, 468, 44);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 17px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('★ ПАРК «ПАТРИОТ» • РОСОБОРОНЧПТК', 34, 50);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 25px Arial';
      ctx.fillText((item.name || '').slice(0, 30), 34, 104);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 15px Arial';
      ctx.fillText((item.short || item.tag || '').replace(' • 3D', '').slice(0, 48), 34, 134);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath(); ctx.moveTo(34, 150); ctx.lineTo(478, 150); ctx.stroke();

      ctx.font = '15px Arial';
      (item.specs || []).slice(0, 3).forEach(([k, v], idx) => {
        const y = 182 + idx * 34;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText((k + ':').slice(0, 24), 34, y);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 15px Arial';
        ctx.fillText(String(v).slice(0, 28), 245, y);
        ctx.font = '15px Arial';
      });

      const tex = new T.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    }

    function addPatriotStand(x, z, lookAtX, lookAtZ, item) {
      const T = window.THREE;
      const group = new T.Group();
      group.position.set(x, 0, z);
      group.lookAt(lookAtX, 0, lookAtZ);

      const post = new T.Mesh(
        new T.CylinderGeometry(0.05, 0.08, 1.15, 12),
        new T.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      post.position.y = 0.57;
      group.add(post);

      const board = new T.Mesh(
        new T.BoxGeometry(1.4, 0.88, 0.05),
        [
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshBasicMaterial({ map: createPatriotPlaqueTexture(item) }),
          new T.MeshStandardMaterial({ color: 0x0f172a })
        ]
      );
      board.position.set(0, 1.24, 0);
      board.rotation.x = -0.45;
      group.add(board);

      scene.add(group);
    }

    // Точная классификация и настоящие габариты (в метрах)
    function classifyExhibit(item) {
      const n = ((item.name || '') + ' ' + (item.tag || '') + ' ' + (item.id || '')).toLowerCase();

      // Исключаем бронеавтомобили (Тайфун-ВДВ с модулем Корд — это машина, а не ручной пулемёт!)
      const isVehicle = /тайфун|тигр|бтр|бмп|бмд|танк|сау|спрут|нона|ур-77|имр|бат|мту|гмз|бмр|рхм|тмс|арс|тда|камаз|урал|баз|мзкт|трал|витязь/.test(n);

      // 1. Ручное стрелковое оружие и экипировка -> на оружейные столы
      if (!isVehicle && /ак-12|ак-103|вал|винторез|асвк|6п50|корд|печенег|рпг|агс|ратник|шмель|гранатом|автомат|винтовк|пулемёт/.test(n)) {
        return { kind: 'weapon', targetSize: 1.2, podRadius: 0 };
      }
      // 2. Авианосец -> гигантский (72 метра!) с палубой для прогулки
      if (/авианос|шторм|кузнецов/.test(n)) {
        return { kind: 'carrier', targetSize: 72.0, podRadius: 0 };
      }
      // 3. Остальной ВМФ -> 42 метра в бассейне
      if (/борей|ясень|варшавянка|великий|обухов|грен|папанин|посейдон|вмф|лодк|крейсер|фрегат|корвет|ледокол|тральщик/.test(n) && !/бастион|бал|берег/.test(n)) {
        return { kind: 'navy', targetSize: 42.0, podRadius: 0 };
      }
      // 4. БПЛА -> на стойке-катапульте (3.6 м)
      if (/ланцет|орион|орлан|охотник|с-70|форпост|zala|герань|альтиус|элерон|бпла|дрон/.test(n)) {
        return { kind: 'uav', targetSize: 3.6, podRadius: 3.0 };
      }
      // 5. Тяжёлая авиация (Ту-160, Ту-95, Ил-76, Ил-78, А-50) -> 28 метров
      if (/ту-160|ту-95|ту-22|ил-76|ил-78|а-50/.test(n)) {
        return { kind: 'air_heavy', targetSize: 28.0, podRadius: 14.5 };
      }
      // 6. Истребители и вертолёты -> 17.5 метров
      if (/су-57|су-35|су-34|су-25|миг-31|як-130|ка-52|ми-28|ми-35|ми-26|ми-8|вкс|самолёт|вертолёт/.test(n)) {
        return { kind: 'air', targetSize: 17.5, podRadius: 9.8 };
      }
      // 7. Тяжёлые тягачи с тралами, РВСН и дальнобойные ЗРК -> 15 метров
      if (/ярс|сармат|авангард|искандер|с-400|с-500|с-300|торнадо|ураган|чмзап|трал|65225|баз-6403|мзкт/.test(n)) {
        return { kind: 'heavy_long', targetSize: 15.0, podRadius: 8.6 };
      }
      // 8. Бронеавтомобили и лёгкие десантные машины (Тигр, Тайфун, БМД-4М, Ракушка, Спрут) -> 6.5 метров
      if (/тигр|тайфун|бмд-4м|ракушка|бтр-мдм|нона|спрут|дрок|корнет/.test(n)) {
        return { kind: 'light_armored', targetSize: 6.5, podRadius: 4.8 };
      }
      // 9. Основные танки, БМП, САУ, инженерные машины -> 9.5 метров
      return { kind: 'armor', targetSize: 9.5, podRadius: 6.2 };
    }

    // Строим огромный красивый круглый купольный павильон (R = 145 м, высота 48 м)
    function buildGrandRoundPavilion() {
      const T = window.THREE;
      scene.add(new T.HemisphereLight(0xf8fafc, 0x334155, 1.55));

      const sun1 = new T.DirectionalLight(0xffffff, 1.2);
      sun1.position.set(60, 110, 50);
      scene.add(sun1);

      const sun2 = new T.DirectionalLight(0xe0f2fe, 0.8);
      sun2.position.set(-60, 90, -50);
      scene.add(sun2);

      // Огромный полированный пол круглого павильона (радиус 145 м)
      const floor = new T.Mesh(
        new T.CircleGeometry(145, 96),
        new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.2 })
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      // Декоративные кольцевые дорожки и золотая разметка как в Парке «Патриот»
      [28, 62, 102].forEach(r => {
        const ring = new T.Mesh(
          new T.RingGeometry(r - 0.25, r + 0.25, 96),
          new T.MeshBasicMaterial({ color: 0xfacc15, side: T.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;
        scene.add(ring);
      });

      // Круглая стена павильона (высота 32 м) с панорамными окнами
      const wallLower = new T.Mesh(
        new T.CylinderGeometry(144.5, 144.5, 10, 96, 1, true),
        new T.MeshStandardMaterial({ color: 0x0f172a, side: T.BackSide, roughness: 0.7 })
      );
      wallLower.position.y = 5;
      scene.add(wallLower);

      const wallGlass = new T.Mesh(
        new T.CylinderGeometry(144.5, 144.5, 22, 96, 1, true),
        new T.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, side: T.BackSide })
      );
      wallGlass.position.y = 21;
      scene.add(wallGlass);

      // Красивые колонны по периметру + патриотические знамёна/баннеры
      const colGeo = new T.CylinderGeometry(1.4, 1.4, 32, 20);
      const colMat = new T.MeshStandardMaterial({ color: 0x64748b, metalness: 0.4, roughness: 0.4 });
      const bannerCols = [0xdc2626, 0x1d4ed8, 0xf8fafc, 0x0284c7];

      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const col = new T.Mesh(colGeo, colMat);
        col.position.set(Math.cos(a) * 141.5, 16, Math.sin(a) * 141.5);
        scene.add(col);

        // Висящие под куполом баннеры
        const banner = new T.Mesh(
          new T.PlaneGeometry(5.5, 9.5),
          new T.MeshBasicMaterial({ color: bannerCols[i % bannerCols.length], side: T.DoubleSide })
        );
        banner.position.set(Math.cos(a) * 95, 27, Math.sin(a) * 95);
        banner.lookAt(0, 27, 0);
        scene.add(banner);
      }

      // Сплошной купольный потолок (сфера с внутренней обшивкой + светящиеся кольца-светильники)
      const solidDome = new T.Mesh(
        new T.SphereGeometry(145, 64, 24, 0, Math.PI * 2, 0, Math.PI / 2.6),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, side: T.BackSide })
      );
      solidDome.position.y = 14;
      scene.add(solidDome);

      // Светящиеся кольца и рёбра купола
      [35, 70, 105].forEach((rad, idx) => {
        const lightRing = new T.Mesh(
          new T.RingGeometry(rad - 1.2, rad + 1.2, 72),
          new T.MeshBasicMaterial({ color: 0xe0f2fe, side: T.DoubleSide })
        );
        lightRing.rotation.x = Math.PI / 2;
        lightRing.position.y = 48 - idx * 5.5;
        scene.add(lightRing);
      });

      // Центральная клумба и украшенная ёлка в центре круга
      const centerBase = new T.Mesh(
        new T.CylinderGeometry(7.5, 8.2, 0.4, 48),
        new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.5 })
      );
      centerBase.position.set(0, 0.2, 0);
      scene.add(centerBase);

      const trunk = new T.Mesh(new T.CylinderGeometry(0.5, 0.7, 2.5, 12), new T.MeshStandardMaterial({ color: 0x451a03 }));
      trunk.position.set(0, 1.4, 0);
      scene.add(trunk);
      [5.2, 4.2, 3.2, 2.1].forEach((r, idx) => {
        const cone = new T.Mesh(new T.ConeGeometry(r, 4.6, 24), new T.MeshStandardMaterial({ color: 0x15803d }));
        cone.position.set(0, 4.0 + idx * 2.5, 0);
        scene.add(cone);
      });
      const topStar = new T.Mesh(new T.OctahedronGeometry(0.8), new T.MeshBasicMaterial({ color: 0xff1e42 }));
      topStar.position.set(0, 13.8, 0);
      scene.add(topStar);

      // Большой выставочный бассейн ВМФ в северном секторе (z = -95)
      const poolWall = new T.Mesh(
        new T.BoxGeometry(156, 1.0, 44),
        new T.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.4 })
      );
      poolWall.position.set(0, 0.5, -95);
      scene.add(poolWall);

      const poolWater = new T.Mesh(
        new T.PlaneGeometry(152, 40),
        new T.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.35 })
      );
      poolWater.rotation.x = -Math.PI / 2;
      poolWater.position.set(0, 1.02, -95);
      scene.add(poolWater);
    }

    // Лестница-трап на палубу авианосца
    function buildCarrierStairs(deckX, deckZ, deckWidth, deckHeight, deckLength) {
      const T = window.THREE;
      const stairX = deckX - deckWidth / 2 - 4.5;
      const steps = 22;
      const stepH = deckHeight / steps;
      const stepD = 0.45;
      const startZ = deckZ + deckLength / 2 + steps * stepD;

      const stepMat = new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
      const railMat = new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5 });

      for (let i = 0; i <= steps; i++) {
        const y = i * stepH;
        const z = startZ - i * stepD;
        const step = new T.Mesh(new T.BoxGeometry(2.6, 0.14, 0.55), stepMat);
        step.position.set(stairX, y, z);
        scene.add(step);

        // Стойки перил
        if (i % 3 === 0) {
          [-1.2, 1.2].forEach(rx => {
            const post = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 1.0, 8), railMat);
            post.position.set(stairX + rx, y + 0.5, z);
            scene.add(post);
          });
        }
      }

      // Переходной мостик от верхней площадки трапа на палубу авианосца
      const bridge = new T.Mesh(new T.BoxGeometry(6.5, 0.2, 2.6), stepMat);
      bridge.position.set(stairX + 2.5, deckHeight, deckZ + deckLength / 2 - 1.2);
      scene.add(bridge);

      carrierDeckBounds = {
        minX: deckX - deckWidth / 2 - 2,
        maxX: deckX + deckWidth / 2 + 2,
        minZ: deckZ - deckLength / 2,
        maxZ: deckZ + deckLength / 2 + 2,
        deckY: deckHeight + 1.85,
        stairX,
        stairStartZ: startZ,
        stairTopZ: deckZ + deckLength / 2
      };
    }

    function populateAllInOneHall() {
      const T = window.THREE;
      exhibits = [];
      const catalog = (typeof items !== 'undefined' && Array.isArray(items)) ? items : (window.items || []);

      const groundGroup = [];
      const airGroup = [];
      const navyGroup = [];
      const weaponGroup = [];
      let carrierObj = null;

      catalog.forEach(it => {
        const cls = classifyExhibit(it);
        if (cls.kind === 'weapon') weaponGroup.push({ item: it, cls });
        else if (cls.kind === 'carrier') carrierObj = { item: it, cls };
        else if (cls.kind === 'navy') navyGroup.push({ item: it, cls });
        else if (cls.kind === 'air' || cls.kind === 'air_heavy') airGroup.push({ item: it, cls });
        else groundGroup.push({ item: it, cls });
      });

      // 1. ОРУЖЕЙНАЯ ГАЛЕРЕЯ (Вокруг центрального круга при z = 18..42, x = ±12)
      weaponGroup.forEach(({ item, cls }, idx) => {
        const side = idx % 2 === 0 ? -1 : 1;
        const row = Math.floor(idx / 2);
        const x = side * 11.5;
        const z = 42 - row * 4.2;

        const tableTop = new T.Mesh(
          new T.BoxGeometry(2.5, 0.1, 1.15),
          new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.5 })
        );
        tableTop.position.set(x, 0.95, z);
        scene.add(tableTop);

        const tableTrim = new T.Mesh(
          new T.BoxGeometry(2.54, 0.04, 1.19),
          new T.MeshBasicMaterial({ color: 0x00b4ff })
        );
        tableTrim.position.set(x, 0.92, z);
        scene.add(tableTrim);

        [[-1.1, -0.48], [1.1, -0.48], [-1.1, 0.48], [1.1, 0.48]].forEach(([lx, lz]) => {
          const leg = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.95, 8), new T.MeshStandardMaterial({ color: 0x64748b }));
          leg.position.set(x + lx, 0.47, z + lz);
          scene.add(leg);
        });

        [-0.45, 0.45].forEach(sx => {
          const stand = new T.Mesh(new T.BoxGeometry(0.06, 0.28, 0.18), new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 }));
          stand.position.set(x + sx, 1.12, z);
          scene.add(stand);
        });

        // Табличка строго перед столом со стороны прохода
        addPatriotStand(x - side * 1.45, z, x - side * 5, z, item);
        exhibits.push({ x, z, item, radius: 3.4 });

        loadModelIntoSpot(item, x, 1.24, z, cls.targetSize, side > 0 ? Math.PI / 2 : -Math.PI / 2);
      });

      // 2. АВИАНОСЕЦ С ТРАПОМ + КОРАБЛИ ВМФ В БАССЕЙНЕ (z = -95)
      if (carrierObj) {
        const cx = -24, cz = -95;
        addPatriotStand(cx, cz + 23.5, cx, cz + 35, carrierObj.item);
        exhibits.push({ x: cx, z: cz + 20, item: carrierObj.item, radius: 18 });
        loadModelIntoSpot(carrierObj.item, cx, 0.7, cz, carrierObj.cls.targetSize, Math.PI / 2, (sizeAfterScale) => {
          const deckH = Math.max(4.5, sizeAfterScale.y * 0.46);
          buildCarrierStairs(cx, cz, sizeAfterScale.x, deckH, sizeAfterScale.z);
        });
      }

      navyGroup.forEach(({ item, cls }, idx) => {
        const x = 22 + idx * 24;
        const z = -95;
        addPatriotStand(x, z + 23.5, x, z + 35, item);
        exhibits.push({ x, z: z + 20, item, radius: 14 });
        loadModelIntoSpot(item, x, 0.75, z, cls.targetSize, Math.PI / 2);
      });

      // 3. АВИАЦИЯ И ВЕРТОЛЁТЫ (Правый перрон x = 48 и 82)
      airGroup.forEach(({ item, cls }, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 48 + col * 36;
        const z = 58 - row * 28;

        createPodium(x, z, cls.podRadius);
        addPatriotStand(x - cls.podRadius - 1.3, z, x - 30, z, item);
        exhibits.push({ x, z, item, radius: cls.podRadius + 4 });

        loadModelIntoSpot(item, x, 0.26, z, cls.targetSize, -Math.PI / 2);
      });

      // 4. БРОНЕТЕХНИКА, АРТИЛЛЕРИЯ, ПВО И БПЛА (Левое крыло: x = -98, -66, -36 и центр-право x = 22)
      const colsX = [-98, -66, -36, 22];
      groundGroup.forEach(({ item, cls }, idx) => {
        const colIdx = idx % colsX.length;
        const rowIdx = Math.floor(idx / colsX.length);
        const x = colsX[colIdx];
        const z = 68 - rowIdx * 19.5;

        createPodium(x, z, cls.podRadius);
        let baseY = 0.26;
        if (cls.kind === 'uav') {
          const pylon = new T.Mesh(
            new T.CylinderGeometry(0.14, 0.28, 1.5, 12),
            new T.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 })
          );
          pylon.position.set(x, 1.0, z);
          scene.add(pylon);
          baseY = 1.75;
        }

        const faceDir = x < 0 ? 1 : -1;
        addPatriotStand(x + faceDir * (cls.podRadius + 1.2), z, x + faceDir * 25, z, item);
        exhibits.push({ x, z, item, radius: cls.podRadius + 3.5 });

        loadModelIntoSpot(item, x, baseY, z, cls.targetSize, faceDir > 0 ? Math.PI / 2 : -Math.PI / 2);
      });
    }

    function createPodium(x, z, r) {
      if (!r) return;
      const T = window.THREE;
      const pod = new T.Mesh(
        new T.CylinderGeometry(r, r + 0.4, 0.25, 40),
        new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.45, roughness: 0.35 })
      );
      pod.position.set(x, 0.125, z);
      scene.add(pod);

      const ring = new T.Mesh(
        new T.RingGeometry(r + 0.05, r + 0.32, 40),
        new T.MeshBasicMaterial({ color: 0x00b4ff, side: T.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.26, z);
      scene.add(ring);
    }

    function loadModelIntoSpot(item, x, baseY, z, targetSize, rotY, onReady) {
      const T = window.THREE;
      let rawPath = item.glb || item.model || item.src || item.file || '';
      if (rawPath && !rawPath.startsWith('http') && !rawPath.startsWith('./') && !rawPath.startsWith('/')) {
        rawPath = './' + rawPath;
      }
      if (!rawPath || !gltfLoader) return;

      const isSprut = /спрут|2с25/i.test((item.name || '') + (item.id || ''));

      gltfLoader.load(rawPath, (gltf) => {
        const model = gltf.scene;

        // Исправляем серый «Спрут-СДМ1»: применяем защитный армейский камуфляжный материал
        if (isSprut) {
          const camoMat = new T.MeshStandardMaterial({ color: 0x3b4d36, roughness: 0.55, metalness: 0.25 });
          model.traverse(child => {
            if (child.isMesh) {
              child.material = camoMat;
            }
          });
        }

        const box = new T.Box3().setFromObject(model);
        const size = box.getSize(new T.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = targetSize / maxDim;
        model.scale.setScalar(scale);
        model.rotation.y = rotY;

        const box2 = new T.Box3().setFromObject(model);
        const center = box2.getCenter(new T.Vector3());
        const size2 = box2.getSize(new T.Vector3());
        model.position.set(x - center.x, baseY - box2.min.y, z - center.z);
        scene.add(model);

        if (typeof onReady === 'function') onReady(size2);
      });
    }

    function showExhibitCard(item) {
      if (!item) return;
      if (document.pointerLockElement) document.exitPointerLock();
      document.getElementById('h-card-title').innerText = item.name;
      const specsHtml = (item.specs || []).map(([k, v]) => `<div style="margin-bottom:6px;"><b style="color:#38bdf8;">${k}:</b> ${v}</div>`).join('');
      document.getElementById('h-card-body').innerHTML = `<div style="color:#94a3b8; margin-bottom:10px;">${item.short || ''}</div>${specsHtml}`;
      document.getElementById('h-spec-card').style.display = 'block';
    }

    window.openVirtualHangar = async function() {
      modal.style.display = 'block';
      await ensureThree();
      const T = window.THREE;

      if (!engineStarted) {
        engineStarted = true;
        const wrap = document.getElementById('hangar-canvas-wrap');
        scene = new T.Scene();
        scene.background = new T.Color(0x0f172a);
        scene.fog = new T.FogExp2(0x0f172a, 0.0024);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 340);
        camera.position.set(0, 2.2, 54);

        renderer = new T.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        wrap.appendChild(renderer.domElement);

        gltfLoader = new T.GLTFLoader();
        buildGrandRoundPavilion();
        populateAllInOneHall();

        renderer.domElement.addEventListener('click', () => {
          if (document.getElementById('h-spec-card').style.display === 'none') {
            renderer.domElement.requestPointerLock();
          }
        });
        document.addEventListener('mousemove', (e) => {
          if (document.pointerLockElement === renderer.domElement) {
            yaw -= e.movementX * 0.0022;
            pitch = Math.max(-1.1, Math.min(1.1, pitch - e.movementY * 0.0022));
          }
        });
        window.addEventListener('keydown', (e) => {
          keys[e.code] = true;
          if (modal.style.display === 'block' && e.code === 'KeyR' && nearestExhibit) showExhibitCard(nearestExhibit.item);
        });
        window.addEventListener('keyup', (e) => { keys[e.code] = false; });
        window.addEventListener('resize', () => {
          if (!renderer) return;
          camera.aspect = window.innerWidth / window.innerHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(window.innerWidth, window.innerHeight);
        });

        document.getElementById('h-exit-btn').onclick = () => {
          if (document.pointerLockElement) document.exitPointerLock();
          modal.style.display = 'none';
        };
        document.getElementById('h-card-close').onclick = () => { document.getElementById('h-spec-card').style.display = 'none'; };

        document.querySelectorAll('.h-tp-btn').forEach(btn => {
          btn.onclick = () => {
            camera.position.set(Number(btn.dataset.x), 2.2, Number(btn.dataset.z));
            yaw = Number(btn.dataset.ry || 0);
            pitch = 0;
          };
        });

        function animate() {
          requestAnimationFrame(animate);
          if (modal.style.display !== 'block') return;

          camera.rotation.order = 'YXZ';
          camera.rotation.y = yaw;
          camera.rotation.x = pitch;

          const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 0.52 : 0.24;
          const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(forward, speed);
          if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(forward, -speed);
          if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed);
          if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed);

          // Подъём по трапу и прогулка по взлётной палубе авианосца
          let targetCamY = 2.2;
          if (carrierDeckBounds) {
            const b = carrierDeckBounds;
            // Если игрок на трапе
            if (Math.abs(camera.position.x - b.stairX) < 1.8 && camera.position.z <= b.stairStartZ && camera.position.z >= b.stairTopZ) {
              const progress = (b.stairStartZ - camera.position.z) / Math.max(0.1, b.stairStartZ - b.stairTopZ);
              targetCamY = 2.2 + progress * (b.deckY - 2.2);
            } else if (
              camera.position.x >= b.minX && camera.position.x <= b.maxX &&
              camera.position.z >= b.minZ && camera.position.z <= b.maxZ &&
              camera.position.y > 3.5
            ) {
              targetCamY = b.deckY;
            }
          }
          camera.position.y += (targetCamY - camera.position.y) * 0.2;

          // Ограничение внутри круглого павильона радиусом 138 м
          const distFromCenter = Math.hypot(camera.position.x, camera.position.z);
          if (distFromCenter > 138) {
            camera.position.x *= 138 / distFromCenter;
            camera.position.z *= 138 / distFromCenter;
          }

          let best = null, minD = 999;
          exhibits.forEach(ex => {
            const d = Math.hypot(camera.position.x - ex.x, camera.position.z - ex.z);
            if (d < ex.radius && d < minD) { minD = d; best = ex; }
          });
          nearestExhibit = best;
          const promptEl = document.getElementById('h-prompt');
          if (best) {
            document.getElementById('h-prompt-name').innerText = best.item.name;
            promptEl.style.display = 'block';
          } else {
            promptEl.style.display = 'none';
          }

          renderer.render(scene, camera);
        }
        animate();
      }
    };
  })();
} catch (err) { console.error(err); }

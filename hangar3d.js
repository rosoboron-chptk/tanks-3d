;try {
  (function initExactRealScalePavilion3D() {
    // 1. Кнопка входа в 3D-Ангар в шапке и возле «Наша продукция»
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

    // 2. Минималистичный интерфейс внутри ангара
    const modal = document.createElement('div');
    modal.id = 'hangar3d-modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:99999; background:#09111e; font-family:Segoe UI, sans-serif; color:#fff; user-select:none;';
    modal.innerHTML = `
      <div id="hangar-canvas-wrap" style="width:100%; height:100%;"></div>

      <div style="position:fixed; top:14px; left:16px; right:16px; display:flex; justify-content:space-between; align-items:center; pointer-events:none;">
        <button id="h-exit-btn" style="pointer-events:auto; background:#dc2626; color:#fff; border:none; padding:9px 18px; font-weight:800; border-radius:6px; cursor:pointer; box-shadow:0 4px 14px rgba(0,0,0,0.5);">✕ Выйти из ангара</button>
        <div style="background:rgba(10,20,36,0.88); border:1px solid #38bdf8; padding:8px 14px; border-radius:6px; font-size:12.5px; color:#e2e8f0;">
          <b>Клик по экрану</b> — обзор мышью • <b>W A S D</b> — идти • <b>Shift</b> — бег • <b>R</b> — полная карточка ТТХ
        </div>
      </div>

      <div style="position:fixed; top:50%; left:50%; width:6px; height:6px; margin:-3px 0 0 -3px; background:#facc15; border-radius:50%; pointer-events:none; box-shadow:0 0 8px #facc15;"></div>

      <div id="h-prompt" style="display:none; position:fixed; bottom:28px; left:50%; transform:translateX(-50%); background:rgba(7,16,30,0.95); border:2px solid #facc15; padding:12px 24px; border-radius:8px; text-align:center; box-shadow:0 0 28px rgba(250,204,21,0.45);">
        <div id="h-prompt-name" style="font-size:18px; font-weight:900; color:#ffffff;"></div>
        <div style="font-size:13px; color:#facc15; margin-top:4px; font-weight:700;">Нажмите [R], чтобы открыть полную карточку ТТХ</div>
      </div>

      <div id="h-spec-card" style="display:none; position:fixed; top:68px; right:20px; width:390px; max-width:92vw; background:rgba(8,18,34,0.97); border:2px solid #00b4ff; border-radius:10px; padding:18px; box-shadow:0 12px 35px rgba(0,0,0,0.85); z-index:100000;">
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

    function createPatriotPlaqueTexture(titleText, subText, specsList) {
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
      ctx.fillText((titleText || '').slice(0, 30), 34, 104);

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 15px Arial';
      ctx.fillText((subText || '').replace(' • 3D', '').slice(0, 48), 34, 134);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath(); ctx.moveTo(34, 150); ctx.lineTo(478, 150); ctx.stroke();

      ctx.font = '15px Arial';
      (specsList || []).slice(0, 3).forEach(([k, v], idx) => {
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

    function addPatriotStand(x, z, lookAtX, lookAtZ, title, sub, specs) {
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
        new T.BoxGeometry(1.45, 0.9, 0.05),
        [
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshBasicMaterial({ map: createPatriotPlaqueTexture(title, sub, specs) }),
          new T.MeshStandardMaterial({ color: 0x0f172a })
        ]
      );
      board.position.set(0, 1.24, 0);
      board.rotation.x = -0.45;
      group.add(board);

      scene.add(group);
    }

    // Точные паспортные габариты (в метрах) для каждой конкретной машины
    const EXACT_METERS = [
      [/авианос|шторм|кузнецов/, 'carrier', 240.0],
      [/борей/, 'navy', 170.0],
      [/ясень/, 'navy', 139.0],
      [/варшавянк/, 'navy', 73.8],
      [/великий|крейсер/, 'navy', 252.0],
      [/обухов|тральщик/, 'navy', 61.0],
      [/грен|бдк/, 'navy', 135.0],
      [/папанин|ледокол/, 'navy', 114.0],
      [/посейдон/, 'navy', 24.0],
      [/ту-160/, 'air_heavy', 54.1],
      [/ту-95/, 'air_heavy', 49.1],
      [/ту-22/, 'air_heavy', 42.4],
      [/ил-76|ил-78|а-50/, 'air_heavy', 46.6],
      [/ми-26/, 'air', 40.0],
      [/миг-31/, 'air', 22.6],
      [/су-34/, 'air', 23.3],
      [/су-35/, 'air', 21.9],
      [/су-57/, 'air', 20.1],
      [/су-25/, 'air', 15.5],
      [/як-130/, 'air', 11.5],
      [/ка-52/, 'air', 16.0],
      [/ми-28/, 'air', 17.9],
      [/ми-8|ми-35/, 'air', 21.3],
      [/охотник|с-70/, 'uav', 19.0],
      [/орион/, 'uav', 16.0],
      [/форпост/, 'uav', 8.5],
      [/орлан/, 'uav', 3.1],
      [/ланцет/, 'uav', 1.65],
      [/ярс/, 'heavy_long', 22.5],
      [/сармат/, 'heavy_long', 35.5],
      [/авангард/, 'heavy_long', 26.0],
      [/чмзап|трал|65225|баз-6403/, 'heavy_long', 21.5],
      [/с-400|с-500|с-300/, 'heavy_long', 13.5],
      [/искандер/, 'heavy_long', 13.1],
      [/бастион|бал|берег/, 'heavy_long', 14.5],
      [/торнадо|ураган/, 'heavy_long', 11.2],
      [/коалиция|2с35/, 'armor', 11.9],
      [/мста|2с19/, 'armor', 11.9],
      [/малка|2с7/, 'armor', 13.1],
      [/тюльпан|2с4/, 'armor', 8.5],
      [/т-14|армата/, 'armor', 10.8],
      [/т-90|т-80|т-72|бмпт/, 'armor', 9.55],
      [/спрут|2с25/, 'armor', 9.77],
      [/бмп-3/, 'armor', 7.2],
      [/бмп-2/, 'armor', 6.73],
      [/бтр-82/, 'armor', 7.65],
      [/бумеранг/, 'armor', 8.8],
      [/курганец/, 'armor', 8.2],
      [/бмд-4|ракушка|бтр-мдм/, 'light_armored', 6.5],
      [/нона|хоста|дрок/, 'light_armored', 6.0],
      [/тайфун-к|тайфун-у/, 'light_armored', 8.99],
      [/тайфун-вдв/, 'light_armored', 6.0],
      [/тигр/, 'light_armored', 5.7],
      [/панцирь/, 'armor', 11.8],
      [/бук/, 'armor', 9.3],
      [/тор/, 'armor', 7.5],
      [/витязь|дт-30/, 'heavy_long', 16.0]
    ];

    function classifyExhibitExact(item) {
      const n = ((item.name || '') + ' ' + (item.tag || '') + ' ' + (item.id || '')).toLowerCase();
      const isVehicle = /тайфун|тигр|бтр|бмп|бмд|танк|сау|спрут|нона|ур-77|имр|бат|мту|гмз|бмр|рхм|тмс|арс|тда|камаз|урал|баз|мзкт|трал|витязь|искандер|ярс|сармат|панцирь|тор|бук|с-300|с-400|с-500|оса|тунгуска|шилка|деривация|бастион|бал|берег/.test(n);

      if (!isVehicle && /ак-12|ак-103|ак-74|вал|винторез|асвк|свд|6п50|корд|печенег|пкм|рпг|агс|ратник|шмель|гранатом|автомат|винтовк|пулемёт|пистолет|стрелков/.test(n)) {
        return { kind: 'weapon', targetSize: 1.15, podRadius: 0 };
      }

      for (const [rx, kind, meters] of EXACT_METERS) {
        if (rx.test(n)) {
          const podRadius = (kind === 'carrier' || kind === 'navy') ? 0 : Math.max(4.5, meters * 0.56);
          return { kind, targetSize: meters, podRadius };
        }
      }
      return { kind: 'armor', targetSize: 8.8, podRadius: 5.8 };
    }

    // Огромный круглый павильон (радиус 360 м, диаметр 720 м, высота купола 95 м)
    function buildMegaRoundPavilion() {
      const T = window.THREE;
      scene.add(new T.HemisphereLight(0xf8fafc, 0x334155, 1.55));

      const sun1 = new T.DirectionalLight(0xffffff, 1.2);
      sun1.position.set(140, 240, 110);
      scene.add(sun1);

      const sun2 = new T.DirectionalLight(0xe0f2fe, 0.8);
      sun2.position.set(-140, 200, -110);
      scene.add(sun2);

      const floor = new T.Mesh(
        new T.CircleGeometry(360, 128),
        new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.2 })
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      [45, 115, 195, 280].forEach((r, idx) => {
        const ring = new T.Mesh(
          new T.RingGeometry(r - 0.45, r + 0.45, 128),
          new T.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xfacc15 : 0x00b4ff, side: T.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;
        scene.add(ring);
      });

      const wallLower = new T.Mesh(
        new T.CylinderGeometry(359, 359, 18, 128, 1, true),
        new T.MeshStandardMaterial({ color: 0x0f172a, side: T.BackSide, roughness: 0.7 })
      );
      wallLower.position.y = 9;
      scene.add(wallLower);

      const wallGlass = new T.Mesh(
        new T.CylinderGeometry(359, 359, 44, 128, 1, true),
        new T.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: T.BackSide })
      );
      wallGlass.position.y = 40;
      scene.add(wallGlass);

      const colGeo = new T.CylinderGeometry(2.2, 2.2, 62, 20);
      const colMat = new T.MeshStandardMaterial({ color: 0x64748b, metalness: 0.4, roughness: 0.4 });
      const bannerCols = [0xdc2626, 0x1d4ed8, 0xf8fafc, 0x0284c7];

      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const col = new T.Mesh(colGeo, colMat);
        col.position.set(Math.cos(a) * 354, 31, Math.sin(a) * 354);
        scene.add(col);

        const banner = new T.Mesh(
          new T.PlaneGeometry(11, 18),
          new T.MeshBasicMaterial({ color: bannerCols[i % bannerCols.length], side: T.DoubleSide })
        );
        banner.position.set(Math.cos(a) * 235, 56, Math.sin(a) * 235);
        banner.lookAt(0, 56, 0);
        scene.add(banner);
      }

      const solidDome = new T.Mesh(
        new T.SphereGeometry(360, 80, 32, 0, Math.PI * 2, 0, Math.PI / 2.6),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, side: T.BackSide })
      );
      solidDome.position.y = 24;
      scene.add(solidDome);

      [75, 160, 245].forEach((rad, idx) => {
        const lightRing = new T.Mesh(
          new T.RingGeometry(rad - 2.2, rad + 2.2, 96),
          new T.MeshBasicMaterial({ color: 0xe0f2fe, side: T.DoubleSide })
        );
        lightRing.rotation.x = Math.PI / 2;
        lightRing.position.y = 102 - idx * 12;
        scene.add(lightRing);
      });

      const centerBase = new T.Mesh(
        new T.CylinderGeometry(8.5, 9.2, 0.4, 48),
        new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.5 })
      );
      centerBase.position.set(0, 0.2, 0);
      scene.add(centerBase);

      const trunk = new T.Mesh(new T.CylinderGeometry(0.5, 0.7, 2.5, 12), new T.MeshStandardMaterial({ color: 0x451a03 }));
      trunk.position.set(0, 1.4, 0);
      scene.add(trunk);
      [5.5, 4.4, 3.3, 2.2].forEach((r, idx) => {
        const cone = new T.Mesh(new T.ConeGeometry(r, 4.8, 24), new T.MeshStandardMaterial({ color: 0x15803d }));
        cone.position.set(0, 4.2 + idx * 2.6, 0);
        scene.add(cone);
      });
      const topStar = new T.Mesh(new T.OctahedronGeometry(0.85), new T.MeshBasicMaterial({ color: 0xff1e42 }));
      topStar.position.set(0, 14.5, 0);
      scene.add(topStar);

      // Гигантский бассейн ВМФ (z = -245, ширина 420 м, глубина 115 м)
      const poolWall = new T.Mesh(
        new T.BoxGeometry(420, 1.4, 118),
        new T.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.4 })
      );
      poolWall.position.set(0, 0.7, -245);
      scene.add(poolWall);

      const poolWater = new T.Mesh(
        new T.PlaneGeometry(412, 110),
        new T.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.35 })
      );
      poolWater.rotation.x = -Math.PI / 2;
      poolWater.position.set(0, 1.42, -245);
      scene.add(poolWater);
    }

    function buildCarrierStairs(deckX, deckZ, deckWidth, deckHeight, deckLength) {
      const T = window.THREE;
      const stairX = deckX - deckWidth / 2 - 6.0;
      const steps = 42;
      const stepH = deckHeight / steps;
      const stepD = 0.45;
      const startZ = deckZ + deckLength / 2 + steps * stepD;

      const stepMat = new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
      const railMat = new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5 });

      for (let i = 0; i <= steps; i++) {
        const y = i * stepH;
        const z = startZ - i * stepD;
        const step = new T.Mesh(new T.BoxGeometry(3.2, 0.16, 0.55), stepMat);
        step.position.set(stairX, y, z);
        scene.add(step);

        if (i % 3 === 0) {
          [-1.45, 1.45].forEach(rx => {
            const post = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 1.05, 8), railMat);
            post.position.set(stairX + rx, y + 0.52, z);
            scene.add(post);
          });
        }
      }

      const bridge = new T.Mesh(new T.BoxGeometry(9.5, 0.28, 3.4), stepMat);
      bridge.position.set(stairX + 4.0, deckHeight, deckZ + deckLength / 2 - 1.5);
      scene.add(bridge);

      carrierDeckBounds = {
        minX: deckX - deckWidth / 2 - 4,
        maxX: deckX + deckWidth / 2 + 4,
        minZ: deckZ - deckLength / 2,
        maxZ: deckZ + deckLength / 2 + 4,
        deckY: deckHeight + 1.68,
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
        const cls = classifyExhibitExact(it);
        if (cls.kind === 'weapon') weaponGroup.push({ item: it, cls });
        else if (cls.kind === 'carrier') carrierObj = { item: it, cls };
        else if (cls.kind === 'navy') navyGroup.push({ item: it, cls });
        else if (cls.kind === 'air' || cls.kind === 'air_heavy') airGroup.push({ item: it, cls });
        else groundGroup.push({ item: it, cls });
      });

      // 1. ЕДИНАЯ ОРУЖЕЙНАЯ ВИТРИНА (Весь стрелковый арсенал на одном длинном столе при z = 22)
      if (weaponGroup.length > 0) {
        const slotW = 2.0;
        const totalW = Math.max(8, weaponGroup.length * slotW + 2);
        const tableZ = 22;

        const counter = new T.Mesh(
          new T.BoxGeometry(totalW, 0.95, 1.5),
          new T.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.4, metalness: 0.3 })
        );
        counter.position.set(0, 0.475, tableZ);
        scene.add(counter);

        const trim = new T.Mesh(
          new T.BoxGeometry(totalW + 0.08, 0.06, 1.58),
          new T.MeshBasicMaterial({ color: 0xfacc15 })
        );
        trim.position.set(0, 0.96, tableZ);
        scene.add(trim);

        addPatriotStand(
          0, tableZ + 1.15, 0, tableZ + 8,
          'Стрелковое вооружение и экипировка ВС РФ',
          `Единый оружейный стенд (${weaponGroup.length} образцов)`,
          [['Автоматы и винтовки', 'АК-12, АК-103, АС «Вал», ВСС, АСВК'], ['Пулемёты и гранатомёты', '«Корд», «Печенег», РПГ, АГС'], ['Экипировка', 'Боевой комплект «Ратник»']]
        );

        weaponGroup.forEach(({ item, cls }, idx) => {
          const wx = -((weaponGroup.length - 1) * slotW) / 2 + idx * slotW;
          [-0.38, 0.38].forEach(dx => {
            const stand = new T.Mesh(
              new T.BoxGeometry(0.05, 0.28, 0.16),
              new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 })
            );
            stand.position.set(wx + dx, 1.12, tableZ);
            scene.add(stand);
          });

          exhibits.push({ x: wx, z: tableZ, item, radius: 2.2 });
          loadModelIntoSpot(item, wx, 1.24, tableZ, cls.targetSize, 0);
        });
      }

      // 2. БАССЕЙН ВМФ (Гигантский авианосец 240 м + корабли и подлодки 1:1 при z = -245)
      if (carrierObj) {
        const cx = -110, cz = -245;
        addPatriotStand(cx, cz + 62, cx, cz + 80, carrierObj.item.name, carrierObj.item.short, carrierObj.item.specs);
        exhibits.push({ x: cx, z: cz + 56, item: carrierObj.item, radius: 36 });
        loadModelIntoSpot(carrierObj.item, cx, 1.0, cz, carrierObj.cls.targetSize, Math.PI / 2, (sizeAfterScale) => {
          const deckH = Math.max(11.0, sizeAfterScale.y * 0.46);
          buildCarrierStairs(cx, cz, sizeAfterScale.x, deckH, sizeAfterScale.z);
        });
      }

      navyGroup.forEach(({ item, cls }, idx) => {
        const nx = 15 + idx * 58;
        const nz = -245;
        addPatriotStand(nx, nz + 62, nx, nz + 80, item.name, item.short, item.specs);
        exhibits.push({ x: nx, z: nz + 56, item, radius: 28 });
        loadModelIntoSpot(item, nx, 1.05, nz, cls.targetSize, Math.PI / 2);
      });

      // 3. АВИАЦИОННЫЙ ПЕРРОН (Правое крыло зала: x = 115 и x = 225, с шагом 68 м под размах Ту-160)
      airGroup.forEach(({ item, cls }, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ax = 115 + col * 110;
        const az = 165 - row * 68;

        createPodium(ax, az, cls.podRadius);
        addPatriotStand(ax - cls.podRadius - 1.5, az, ax - 50, az, item.name, item.short, item.specs);
        exhibits.push({ x: ax, z: az, item, radius: cls.podRadius + 6 });

        loadModelIntoSpot(item, ax, 0.26, az, cls.targetSize, -Math.PI / 2);
      });

      // 4. ВСЁ НАЗЕМНОЕ ВООРУЖЕНИЕ, ТАНКИ, САУ, ПВО, РВСН И БПЛА (5 широких рядов с шагом 36 м)
      const colsX = [-265, -195, -125, -55, 42];
      groundGroup.forEach(({ item, cls }, idx) => {
        const colIdx = idx % colsX.length;
        const rowIdx = Math.floor(idx / colsX.length);
        const gx = colsX[colIdx];
        const gz = 195 - rowIdx * 36;

        createPodium(gx, gz, cls.podRadius);
        let baseY = 0.26;
        if (cls.kind === 'uav' && cls.targetSize < 10) {
          const pylon = new T.Mesh(
            new T.CylinderGeometry(0.14, 0.28, 1.5, 12),
            new T.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 })
          );
          pylon.position.set(gx, 1.0, gz);
          scene.add(pylon);
          baseY = 1.75;
        }

        const faceDir = gx < 0 ? 1 : -1;
        addPatriotStand(gx + faceDir * (cls.podRadius + 1.4), gz, gx + faceDir * 35, gz, item.name, item.short, item.specs);
        exhibits.push({ x: gx, z: gz, item, radius: cls.podRadius + 4.5 });

        loadModelIntoSpot(item, gx, baseY, gz, cls.targetSize, faceDir > 0 ? Math.PI / 2 : -Math.PI / 2);
      });
    }

    function createPodium(x, z, r) {
      if (!r) return;
      const T = window.THREE;
      const pod = new T.Mesh(
        new T.CylinderGeometry(r, r + 0.45, 0.25, 48),
        new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.45, roughness: 0.35 })
      );
      pod.position.set(x, 0.125, z);
      scene.add(pod);

      const ring = new T.Mesh(
        new T.RingGeometry(r + 0.05, r + 0.35, 48),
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
        model.updateMatrixWorld(true);

        const meshBox = new T.Box3();
        model.traverse(child => {
          if (child.isMesh) {
            if (isSprut) {
              child.material = new T.MeshStandardMaterial({ color: 0x3b4d36, roughness: 0.55, metalness: 0.25 });
            }
            meshBox.expandByObject(child);
          }
        });

        const size = meshBox.isEmpty() ? new T.Box3().setFromObject(model).getSize(new T.Vector3()) : meshBox.getSize(new T.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = targetSize / maxDim;
        model.scale.setScalar(scale);
        model.rotation.y = rotY;
        model.updateMatrixWorld(true);

        const finalBox = new T.Box3();
        model.traverse(child => {
          if (child.isMesh) finalBox.expandByObject(child);
        });
        if (finalBox.isEmpty()) finalBox.setFromObject(model);

        const center = finalBox.getCenter(new T.Vector3());
        const size2 = finalBox.getSize(new T.Vector3());
        model.position.set(x - center.x, baseY - finalBox.min.y, z - center.z);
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
        scene.fog = new T.FogExp2(0x0f172a, 0.0010);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 800);
        camera.position.set(0, 1.72, 42);

        renderer = new T.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        wrap.appendChild(renderer.domElement);

        gltfLoader = new T.GLTFLoader();
        buildMegaRoundPavilion();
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

        function animate() {
          requestAnimationFrame(animate);
          if (modal.style.display !== 'block') return;

          camera.rotation.order = 'YXZ';
          camera.rotation.y = yaw;
          camera.rotation.x = pitch;

          const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 0.85 : 0.34;
          const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(forward, speed);
          if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(forward, -speed);
          if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed);
          if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed);

          let targetCamY = 1.72;
          if (carrierDeckBounds) {
            const b = carrierDeckBounds;
            if (Math.abs(camera.position.x - b.stairX) < 2.2 && camera.position.z <= b.stairStartZ && camera.position.z >= b.stairTopZ) {
              const progress = (b.stairStartZ - camera.position.z) / Math.max(0.1, b.stairStartZ - b.stairTopZ);
              targetCamY = 1.72 + progress * (b.deckY - 1.72);
            } else if (
              camera.position.x >= b.minX && camera.position.x <= b.maxX &&
              camera.position.z >= b.minZ && camera.position.z <= b.maxZ &&
              camera.position.y > 4.0
            ) {
              targetCamY = b.deckY;
            }
          }
          camera.position.y += (targetCamY - camera.position.y) * 0.2;

          const distFromCenter = Math.hypot(camera.position.x, camera.position.z);
          if (distFromCenter > 348) {
            camera.position.x *= 348 / distFromCenter;
            camera.position.z *= 348 / distFromCenter;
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

;try {
  (function initUnifiedPatriotHangar3D() {
    // 1. Кнопка «🏛️ 3D-Ангар (Парк Патриот)» в шапке и возле «Наша продукция»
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
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:99999; background:#0b1320; font-family:Segoe UI, sans-serif; color:#fff; user-select:none;';
    modal.innerHTML = `
      <div id="hangar-canvas-wrap" style="width:100%; height:100%;"></div>

      <div style="position:fixed; top:14px; left:16px; right:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; pointer-events:none;">
        <div style="pointer-events:auto; display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button id="h-exit-btn" style="background:#dc2626; color:#fff; border:none; padding:9px 16px; font-weight:800; border-radius:6px; cursor:pointer;">✕ Выйти из павильона</button>
          <button class="h-tp-btn" data-x="0" data-z="52" style="background:#00b4ff; color:#04101f; border:none; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Главный вход</button>
          <button class="h-tp-btn" data-x="-34" data-z="12" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Бронетехника и Артиллерия</button>
          <button class="h-tp-btn" data-x="34" data-z="12" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">ПВО, Авиация и БПЛА</button>
          <button class="h-tp-btn" data-x="0" data-z="-42" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Бассейн ВМФ</button>
          <button class="h-tp-btn" data-x="0" data-z="24" style="background:#0d1f36; color:#facc15; border:1px solid #facc15; padding:8px 13px; font-weight:800; border-radius:6px; cursor:pointer;">Оружейная галерея</button>
        </div>
        <div style="background:rgba(10,20,36,0.9); border:1px solid #38bdf8; padding:8px 14px; border-radius:6px; font-size:12.5px; color:#e2e8f0;">
          <b>Клик по экрану</b> — камера мышью • <b>W A S D</b> — идти • <b>Shift</b> — бег • <b>R</b> — полная карточка ТТХ
        </div>
      </div>

      <div style="position:fixed; top:50%; left:50%; width:6px; height:6px; margin:-3px 0 0 -3px; background:#facc15; border-radius:50%; pointer-events:none; box-shadow:0 0 8px #facc15;"></div>

      <div id="h-prompt" style="display:none; position:fixed; bottom:28px; left:50%; transform:translateX(-50%); background:rgba(7,16,30,0.95); border:2px solid #facc15; padding:12px 24px; border-radius:8px; text-align:center; box-shadow:0 0 28px rgba(250,204,21,0.45);">
        <div id="h-prompt-name" style="font-size:18px; font-weight:900; color:#ffffff;"></div>
        <div style="font-size:13px; color:#facc15; margin-top:4px; font-weight:700;">Нажмите [R], чтобы открыть полную карточку ТТХ</div>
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

    // Генератор музейной таблички как в Парке «Патриот»
    function createPatriotPlaqueTexture(item) {
      const T = window.THREE;
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      // Фон таблички (тёмно-синий металл с золотой рамкой)
      ctx.fillStyle = '#081529';
      ctx.fillRect(0, 0, 512, 320);
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, 492, 300);
      ctx.strokeStyle = '#00b4ff';
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 20, 472, 280);

      // Шапка таблички
      ctx.fillStyle = '#0f294a';
      ctx.fillRect(22, 22, 468, 44);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 17px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('★ ПАРК «ПАТРИОТ» • РОСОБОРОНЧПТК', 34, 50);

      // Название образца
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px Arial';
      const title = (item.name || '').slice(0, 28);
      ctx.fillText(title, 34, 104);

      // Категория / назначение
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px Arial';
      const sub = (item.short || item.tag || '').replace(' • 3D', '').slice(0, 46);
      ctx.fillText(sub, 34, 134);

      // Разделитель
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.beginPath(); ctx.moveTo(34, 150); ctx.lineTo(478, 150); ctx.stroke();

      // Основные ТТХ (первые 3 характеристики)
      ctx.font = '16px Arial';
      const specs = (item.specs || []).slice(0, 3);
      specs.forEach(([k, v], idx) => {
        const y = 182 + idx * 34;
        ctx.fillStyle = '#94a3b8';
        ctx.fillText((k + ':').slice(0, 24), 34, y);
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 16px Arial';
        ctx.fillText(String(v).slice(0, 26), 245, y);
        ctx.font = '16px Arial';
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

      // Стойка-опора
      const post = new T.Mesh(
        new T.CylinderGeometry(0.05, 0.08, 1.15, 12),
        new T.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 })
      );
      post.position.y = 0.57;
      group.add(post);

      // Наклонная табличка
      const board = new T.Mesh(
        new T.BoxGeometry(1.35, 0.85, 0.05),
        [
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshStandardMaterial({ color: 0x0f172a }),
          new T.MeshBasicMaterial({ map: createPatriotPlaqueTexture(item) }),
          new T.MeshStandardMaterial({ color: 0x0f172a })
        ]
      );
      board.position.set(0, 1.22, 0);
      board.rotation.x = -0.45;
      group.add(board);

      scene.add(group);
    }

    // Определяем реальный габаритный масштаб и тип экспоната по его названию/тегу
    function classifyExhibit(item) {
      const n = ((item.name || '') + ' ' + (item.tag || '') + ' ' + (item.id || '')).toLowerCase();

      // 1. Стрелковое оружие и экипировка -> на стол с подставкой
      if (/ак-12|ак-103|вал|винторез|асвк|корд|печенег|рпг|агс|ратник|шмель|гранатом|автомат|винтовк|пулемёт/.test(n)) {
        return { kind: 'weapon', targetSize: 1.25, podRadius: 0 };
      }
      // 2. Военно-морской флот -> в выставочный бассейн
      if (/борей|ясень|варшавянка|великий|кузнецов|обухов|грен|папанин|посейдон|бастион|бал|берег|вмф|лодк|крейсер|фрегат|корвет|ледокол|тральщик/.test(n) && !/бастион|бал|берег/.test(n)) {
        return { kind: 'navy', targetSize: 22.0, podRadius: 0 };
      }
      // 3. БПЛА -> на стойку-катапульту
      if (/ланцет|орион|орлан|охотник|с-70|форпост|zala|герань|альтиус|элерон|бпла|дрон/.test(n)) {
        return { kind: 'uav', targetSize: 3.4, podRadius: 2.8 };
      }
      // 4. Авиация и вертолёты -> крупный масштаб
      if (/су-57|су-35|су-34|су-25|миг-31|ту-160|ту-95|ту-22|ил-76|ил-78|а-50|як-130|ка-52|ми-28|ми-35|ми-26|ми-8|вкс|самолёт|вертолёт|ракетоносец/.test(n)) {
        return { kind: 'air', targetSize: 18.5, podRadius: 9.5 };
      }
      // 5. Сверхтяжёлые тягачи с тралами, РВСН и дальнобойные ЗРК -> длинная база
      if (/ярс|сармат|авангард|искандер|с-400|с-500|с-300|торнадо|ураган|чмзап|трал|65225|баз-6403|мзкт/.test(n)) {
        return { kind: 'heavy_long', targetSize: 13.8, podRadius: 7.8 };
      }
      // 6. Бронеавтомобили и лёгкие десантные машины -> компактный реалистичный размер
      if (/тигр|тайфун-к|тайфун-у|тайфун-вдв|бмд-4м|ракушка|бтр-мдм|нона|спрут|дрок|корнет/.test(n)) {
        return { kind: 'light_armored', targetSize: 6.2, podRadius: 4.6 };
      }
      // 7. Основные танки, БМП, САУ, ПВО средней дальности, инженерные машины
      return { kind: 'armor', targetSize: 9.0, podRadius: 5.8 };
    }

    function buildGrandUnifiedPavilion() {
      const T = window.THREE;
      // Яркое равномерное освещение павильона
      scene.add(new T.HemisphereLight(0xf8fafc, 0x334155, 1.5));
      const sun1 = new T.DirectionalLight(0xffffff, 1.15);
      sun1.position.set(50, 80, 40);
      scene.add(sun1);
      const sun2 = new T.DirectionalLight(0xe0f2fe, 0.75);
      sun2.position.set(-50, 70, -40);
      scene.add(sun2);

      // Огромный пол павильона (190 × 190 м)
      const floor = new T.Mesh(
        new T.PlaneGeometry(190, 190),
        new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.15 })
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      // Выставочные дорожки (центральная аллея и поперечная)
      const mainAisle = new T.Mesh(
        new T.PlaneGeometry(12, 180),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
      );
      mainAisle.rotation.x = -Math.PI / 2;
      mainAisle.position.y = 0.02;
      scene.add(mainAisle);

      // Сплошной закрытый потолок-свод (высота 28 м) + арочные фермы и световые панели
      const ceiling = new T.Mesh(
        new T.PlaneGeometry(190, 190),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, side: T.DoubleSide })
      );
      ceiling.rotation.x = Math.PI / 2;
      ceiling.position.y = 28;
      scene.add(ceiling);

      // Стальные несущие балки и световые панели на потолке
      const beamMat = new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
      const lightPanelMat = new T.MeshBasicMaterial({ color: 0xe0f2fe });

      for (let z = -75; z <= 75; z += 25) {
        const beam = new T.Mesh(new T.BoxGeometry(190, 1.1, 0.9), beamMat);
        beam.position.set(0, 27.4, z);
        scene.add(beam);

        for (let x = -60; x <= 60; x += 30) {
          const lamp = new T.Mesh(new T.PlaneGeometry(14, 3.2), lightPanelMat);
          lamp.rotation.x = Math.PI / 2;
          lamp.position.set(x, 27.85, z + 12.5);
          scene.add(lamp);
        }
      }

      // Стены павильона по периметру
      const wallMat = new T.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
      const walls = [
        { w: 190, h: 28, x: 0, z: -95, ry: 0 },
        { w: 190, h: 28, x: 0, z: 95, ry: Math.PI },
        { w: 190, h: 28, x: -95, z: 0, ry: Math.PI / 2 },
        { w: 190, h: 28, x: 95, z: 0, ry: -Math.PI / 2 }
      ];
      walls.forEach(wl => {
        const m = new T.Mesh(new T.PlaneGeometry(wl.w, wl.h), wallMat);
        m.position.set(wl.x, wl.h / 2, wl.z);
        m.rotation.y = wl.ry;
        scene.add(m);
      });

      // Несущие колонны внутри зала
      const colGeo = new T.BoxGeometry(1.4, 28, 1.4);
      [-65, -22, 22, 65].forEach(cx => {
        [-65, -20, 25, 65].forEach(cz => {
          const col = new T.Mesh(colGeo, beamMat);
          col.position.set(cx, 14, cz);
          scene.add(col);
        });
      });

      // Бассейн для кораблей и подлодок ВМФ в северной части зала (z = -68)
      const poolBorder = new T.Mesh(
        new T.BoxGeometry(118, 0.8, 34),
        new T.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.4 })
      );
      poolBorder.position.set(0, 0.4, -68);
      scene.add(poolBorder);

      const water = new T.Mesh(
        new T.PlaneGeometry(114, 30),
        new T.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.4 })
      );
      water.rotation.x = -Math.PI / 2;
      water.position.set(0, 0.82, -68);
      scene.add(water);
    }

    function populateAllInOneHall() {
      const T = window.THREE;
      exhibits = [];
      const catalog = (typeof items !== 'undefined' && Array.isArray(items)) ? items : (window.items || []);

      const groundGroup = [];
      const airGroup = [];
      const navyGroup = [];
      const weaponGroup = [];

      catalog.forEach(it => {
        const cls = classifyExhibit(it);
        if (cls.kind === 'weapon') weaponGroup.push({ item: it, cls });
        else if (cls.kind === 'navy') navyGroup.push({ item: it, cls });
        else if (cls.kind === 'air') airGroup.push({ item: it, cls });
        else groundGroup.push({ item: it, cls });
      });

      // 1. ОРУЖЕЙНАЯ ГАЛЕРЕЯ (Столы со стойками-ножками вдоль центральной аллеи)
      weaponGroup.forEach(({ item, cls }, idx) => {
        const side = idx % 2 === 0 ? -1 : 1;
        const row = Math.floor(idx / 2);
        const x = side * 8.5;
        const z = 44 - row * 4.5;

        // Выставочный стол
        const tableTop = new T.Mesh(
          new T.BoxGeometry(2.4, 0.1, 1.1),
          new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.5 })
        );
        tableTop.position.set(x, 0.95, z);
        scene.add(tableTop);

        const tableTrim = new T.Mesh(
          new T.BoxGeometry(2.44, 0.04, 1.14),
          new T.MeshBasicMaterial({ color: 0x00b4ff })
        );
        tableTrim.position.set(x, 0.92, z);
        scene.add(tableTrim);

        // 4 ножки стола
        [[-1.05, -0.45], [1.05, -0.45], [-1.05, 0.45], [1.05, 0.45]].forEach(([lx, lz]) => {
          const leg = new T.Mesh(new T.CylinderGeometry(0.04, 0.04, 0.95, 8), new T.MeshStandardMaterial({ color: 0x64748b }));
          leg.position.set(x + lx, 0.47, z + lz);
          scene.add(leg);
        });

        // Две V-образные оружейные стойки-ножки на столе
        [-0.45, 0.45].forEach(sx => {
          const stand = new T.Mesh(
            new T.BoxGeometry(0.06, 0.28, 0.18),
            new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.6 })
          );
          stand.position.set(x + sx, 1.12, z);
          scene.add(stand);
        });

        addPatriotStand(x - side * 1.45, z, x - side * 4, z, item);
        exhibits.push({ x, z, item, radius: 3.5 });

        loadModelIntoSpot(item, x, 1.24, z, cls.targetSize, side > 0 ? Math.PI / 2 : -Math.PI / 2);
      });

      // 2. БАССЕЙН ВМФ (Корабли и подлодки в воде при z = -68)
      navyGroup.forEach(({ item, cls }, idx) => {
        const spacing = 104 / Math.max(1, navyGroup.length);
        const x = -48 + idx * spacing + spacing * 0.5;
        const z = -68;

        addPatriotStand(x, z + 18.2, x, z + 25, item);
        exhibits.push({ x, z: z + 16, item, radius: 12 });

        loadModelIntoSpot(item, x, 0.65, z, cls.targetSize, Math.PI / 2);
      });

      // 3. АВИАЦИЯ И ВЕРТОЛЁТЫ (Правый авиационный перрон)
      airGroup.forEach(({ item, cls }, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const x = 44 + col * 28;
        const z = 54 - row * 24;

        createPodium(x, z, cls.podRadius);
        addPatriotStand(x - cls.podRadius - 1.2, z, x - 20, z, item);
        exhibits.push({ x, z, item, radius: cls.podRadius + 4 });

        loadModelIntoSpot(item, x, 0.26, z, cls.targetSize, -Math.PI / 2);
      });

      // 4. БРОНЕТЕХНИКА, АРТИЛЛЕРИЯ, ПВО И БПЛА (4 ровные линии по павильону)
      const colsX = [-72, -48, -26, 22];
      groundGroup.forEach(({ item, cls }, idx) => {
        const colIdx = idx % colsX.length;
        const rowIdx = Math.floor(idx / colsX.length);
        const x = colsX[colIdx];
        const z = 62 - rowIdx * 16.5;

        createPodium(x, z, cls.podRadius);
        // Для БПЛА ставим стойку-катапульту на подиум
        let baseY = 0.26;
        if (cls.kind === 'uav') {
          const pylon = new T.Mesh(
            new T.CylinderGeometry(0.12, 0.25, 1.4, 12),
            new T.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 })
          );
          pylon.position.set(x, 0.95, z);
          scene.add(pylon);
          baseY = 1.65;
        }

        const faceDir = x < 0 ? 1 : -1;
        addPatriotStand(x + faceDir * (cls.podRadius + 1.0), z, x + faceDir * 15, z, item);
        exhibits.push({ x, z, item, radius: cls.podRadius + 3.5 });

        loadModelIntoSpot(item, x, baseY, z, cls.targetSize, faceDir > 0 ? Math.PI / 2 : -Math.PI / 2);
      });
    }

    function createPodium(x, z, r) {
      if (!r) return;
      const T = window.THREE;
      const pod = new T.Mesh(
        new T.CylinderGeometry(r, r + 0.35, 0.25, 36),
        new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.45, roughness: 0.35 })
      );
      pod.position.set(x, 0.125, z);
      scene.add(pod);

      const ring = new T.Mesh(
        new T.RingGeometry(r + 0.05, r + 0.3, 36),
        new T.MeshBasicMaterial({ color: 0x00b4ff, side: T.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(x, 0.26, z);
      scene.add(ring);
    }

    function loadModelIntoSpot(item, x, baseY, z, targetSize, rotY) {
      const T = window.THREE;
      let rawPath = item.glb || item.model || item.src || item.file || '';
      if (rawPath && !rawPath.startsWith('http') && !rawPath.startsWith('./') && !rawPath.startsWith('/')) {
        rawPath = './' + rawPath;
      }
      if (!rawPath || !gltfLoader) return;

      gltfLoader.load(rawPath, (gltf) => {
        const model = gltf.scene;
        const box = new T.Box3().setFromObject(model);
        const size = box.getSize(new T.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = targetSize / maxDim;
        model.scale.setScalar(scale);
        model.rotation.y = rotY;

        // Точно центрируем модель по X/Z на подиуме и ставим колёса/днище ровно на baseY
        const box2 = new T.Box3().setFromObject(model);
        const center = box2.getCenter(new T.Vector3());
        model.position.set(x - center.x, baseY - box2.min.y, z - center.z);
        scene.add(model);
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
        scene.fog = new T.FogExp2(0x0f172a, 0.0038);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 260);
        camera.position.set(0, 2.2, 54);

        renderer = new T.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        wrap.appendChild(renderer.domElement);

        gltfLoader = new T.GLTFLoader();
        buildGrandUnifiedPavilion();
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

        // Быстрый переход по секторам единого зала
        document.querySelectorAll('.h-tp-btn').forEach(btn => {
          btn.onclick = () => {
            camera.position.set(Number(btn.dataset.x), 2.2, Number(btn.dataset.z));
            yaw = 0; pitch = 0;
          };
        });

        function animate() {
          requestAnimationFrame(animate);
          if (modal.style.display !== 'block') return;

          camera.rotation.order = 'YXZ';
          camera.rotation.y = yaw;
          camera.rotation.x = pitch;

          const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 0.42 : 0.2;
          const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(forward, speed);
          if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(forward, -speed);
          if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed);
          if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed);

          camera.position.x = Math.max(-90, Math.min(90, camera.position.x));
          camera.position.z = Math.max(-88, Math.min(90, camera.position.z));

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

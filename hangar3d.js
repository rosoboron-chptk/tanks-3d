;try {
  (function initExactRepoModelsPavilion3D() {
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

    // Точная карта реальных файлов из репозитория rosoboron-chptk
    const EXACT_REPO_FILES = [
      [/авианос|шторм/, './project_23000e_shtorm_aircraft_carrier.glb'],
      [/великий|крейсер/, './models/petr_velikiy.glb'],
      [/ил-76/, './il-76.glb'],
      [/ту-95/, './tu-95m_with_rds-37-compressed.glb'],
      [/ту-22/, './tupolev_tu-22m3_strategic_bomber.glb'],
      [/миг-35/, './mig-35_9.61-compressed.glb'],
      [/су-35/, './sukhoi_su-35_fighter_jet.glb'],
      [/су-25/, './su-25.glb'],
      [/ми-24/, './mi24.glb'],
      [/ми-35/, './mi-35m_hind_desant__russian_army_warno_mod.glb'],
      [/ми-28/, './mi-28nm_lmur__russian_army_warno_mod.glb'],
      [/ми-8/, './mi-8amtsh_transport__russian_army_warno_mod.glb'],
      [/ка-52/, './pbr_kamov_ka-52-compressed.glb'],
      [/герань/, './geranium-2.glb'],
      [/zala|зала/, './zala_421_16e2.glb'],
      [/терминатор|бмпт/, './bmpt_terminator__russian_army_warno_mod-compressed.glb'],
      [/т-90м.*арена|арена-м/, './t-90m_arena-m_mbt__russian_army_warno_mod.glb'],
      [/т-90м|прорыв/, './t-90m_-_russia.glb'],
      [/т-90ам/, './uralvagonzavod_t-90am_main_battle_tank.glb'],
      [/т-90с/, './t-90s_mbt__russian_army_warno_mod.glb'],
      [/т-14|армата/, './t-14_armata_mbt__russian_army_warno_mod.glb'],
      [/т-80/, './b168fbca1f6c4ad0ad4e45b7a22f52bc.glb'],
      [/т-72/, './t-72b3m_mbt__russian_army_warno_mod-compressed.glb'],
      [/спрут|2с25/, './sprut-sdm_1_tank_no_material.glb'],
      [/бмп-3ф|морск/, './bmp-3f_-_russia.glb'],
      [/бмп-3/, './bmp-3_kaktus_era__russian_army_warno_mod.glb'],
      [/бтр-82.*решёт|экран/, './btr-82at_cage_armour__russian_army_warno.glb'],
      [/бтр-82/, './btr-82at_apc__russian_army_warno_mod.glb'],
      [/ракушка|бтр-мдм/, './bmd-4-based_rakushka_with_textures.-сбалансированный-compressed-максимум-compressed.glb'],
      [/брдм/, './brdm-2_scout_car__russian_army_warno_mod.glb'],
      [/мт-лб/, './mt-lbm_kord__russian_army_warno_mod.glb'],
      [/тайфун-к/, './typhoon-k_kamaz_mrap__russian_army_warno_mod.glb'],
      [/тайфун-вдв.*30/, './typhoon-vdv_30mm__russian_vdv_warno_mod.glb'],
      [/тайфун-вдв.*корд/, './typhoon-vdv_kord__russian_vdv_warno_mod.glb'],
      [/тайфун-вдв/, './typhoon-vdv_base__russian_vdv_warno_mod.glb'],
      [/урал-4320/, './ural-4320_soviet-army_truck-compressed.glb'],
      [/камаз-5350/, './kamaz-5350_truck__russian_army_warno_mod.glb'],
      [/чмзап|трал/, './chmzap_9990-073__-4420.glb'],
      [/коалиция|2с35/, './2s35_koalitsiya-sv.glb'],
      [/хоста|2с34/, './2s34_khosta_spm__russian_army_warno_mod.glb'],
      [/ураган|бм-27/, './bm-27_uragan.glb'],
      [/солнцепёк|тос-1/, './tos-1a_solntsepyok__russian_army_warno_mod-compressed.glb'],
      [/искандер/, './iskander-m_tel__russian_army_warno_mod.glb'],
      [/берег|а-222/, './a-222_bereg_self-propelled_artillery.glb'],
      [/ур-77|метеорит/, './ur-77_meteorit__russian_army_warno_mod.glb'],
      [/панцирь/, './pantsir-s1_spaagm__russian_army_warno_mod-compressed.glb'],
      [/тунгуска|2к22/, './zprk_2k22_tunguska-compressed.glb'],
      [/деривация|2с38/, './2s38_derivatsiya-pvo__russian_army_warno.glb'],
      [/бук-м3/, './buk-m3_sam_telar__russian_army_warno_mod.glb'],
      [/тор-м2/, './tor-m2_sam__russian_army_warno_mod.glb'],
      [/с-300/, './s-300v_antey_telar__russian_army_warno_mod.glb'],
      [/с-350|витязь/, './s-350_vityaz_tel__russian_army_warno_mod.glb'],
      [/92н6|рлс/, './s-400_92n6_radar__russian_army_warno_mod.glb'],
      [/тягач с-400/, './s-400_tractor_truck__russian_army_warno_mod.glb'],
      [/с-400/, './s-400_triumf_tel__russian_army_warno_mod.glb'],
      [/орсис|t-5000|винтовк/, './orsis_t-5000m (1).glb'],
      [/ак-103|автомат/, './ak_103.glb'],
      [/рпг-26/, './-26rpg-26rpg.glb'],
      [/корнет/, './kornet_atgm_launcher__russian_army_warno_mod.glb']
    ];

    // Точные реальные размеры (в метрах)
    const EXACT_METERS = [
      [/авианос|шторм|кузнецов/, 'carrier', 300.0],
      [/великий|крейсер/, 'navy', 252.0],
      [/борей/, 'navy', 170.0],
      [/ясень/, 'navy', 139.0],
      [/ил-76|ил-78|а-50/, 'air_heavy', 75.0],
      [/ту-95/, 'air_heavy', 62.0],
      [/ту-160/, 'air_heavy', 55.0],
      [/ту-22/, 'air_heavy', 42.4],
      [/ми-26/, 'air', 40.0],
      [/миг-31/, 'air', 22.6],
      [/су-34/, 'air', 23.3],
      [/су-35/, 'air', 21.9],
      [/су-57/, 'air', 20.1],
      [/миг-35/, 'air', 21.0],
      [/ми-24|ми-35/, 'air', 22.0],
      [/ми-28/, 'air', 18.5],
      [/ка-52/, 'air', 19.0],
      [/ми-8/, 'air', 21.3],
      [/су-25/, 'air', 15.5],
      [/як-130/, 'air', 11.5],
      [/герань/, 'uav', 3.5],
      [/zala|зала/, 'uav', 3.2],
      [/чмзап|трал/, 'heavy_long', 17.5],
      [/с-400|с-500|с-300|с-350/, 'heavy_long', 13.5],
      [/искандер/, 'heavy_long', 13.1],
      [/берег|а-222/, 'armor', 11.5],
      [/ураган|бм-27/, 'heavy_long', 11.2],
      [/коалиция|2с35/, 'armor', 11.9],
      [/т-14|армата/, 'armor', 10.8],
      [/т-90|т-80|т-72|бмпт|терминатор/, 'armor', 9.55],
      [/спрут|2с25/, 'armor', 9.77],
      [/панцирь/, 'armor', 11.8],
      [/тунгуска|2к22/, 'armor', 7.93],
      [/деривация|2с38/, 'armor', 8.5],
      [/бук/, 'armor', 9.3],
      [/тор/, 'armor', 7.5],
      [/солнцепёк|тос-1/, 'armor', 7.2],
      [/урал-4320|камаз-5350/, 'armor', 7.36],
      [/бмп-3/, 'armor', 7.2],
      [/бтр-82/, 'armor', 7.65],
      [/брдм/, 'light_armored', 5.75],
      [/ракушка|бтр-мдм/, 'light_armored', 6.1],
      [/хоста|2с34/, 'light_armored', 6.0],
      [/тайфун-к/, 'light_armored', 8.99],
      [/тайфун-вдв/, 'light_armored', 6.0]
    ];

    function classifyExhibitExact(item) {
      const n = ((item.name || '') + ' ' + (item.tag || '') + ' ' + (item.id || '')).toLowerCase();
      const isVehicle = /тайфун|тигр|брдм|бтр|бмп|бмд|танк|сау|спрут|нона|хоста|ур-77|имр|бат|мту|гмз|бмр|рхм|тмс|арс|тда|камаз|урал|баз|мзкт|трал|витязь|искандер|ярс|сармат|панцирь|тор|бук|с-300|с-350|с-400|с-500|оса|тунгуска|шилка|деривация|бастион|бал|берег|солнцепёк|мт-лб/.test(n);

      // Все винтовки, автоматы, РПГ и переносной ПТРК «Корнет» -> строго на столик!
      if (!isVehicle && /орсис|t-5000|корнет|ак-12|ак-103|ак-74|вал|винторез|асвк|свд|6п50|корд|печенег|пкм|рпг|агс|ратник|шмель|гранатом|автомат|винтовк|пулемёт|пистолет|стрелков/.test(n)) {
        return { kind: 'weapon', targetSize: 1.25, podRadius: 0 };
      }

      for (const [rx, kind, meters] of EXACT_METERS) {
        if (rx.test(n)) {
          const podRadius = (kind === 'carrier' || kind === 'navy') ? 0 : Math.max(4.2, meters * 0.54);
          return { kind, targetSize: meters, podRadius };
        }
      }
      return { kind: 'armor', targetSize: 8.5, podRadius: 5.5 };
    }

    function buildMegaRoundPavilion() {
      const T = window.THREE;
      scene.add(new T.HemisphereLight(0xf8fafc, 0x334155, 1.55));

      const sun1 = new T.DirectionalLight(0xffffff, 1.2);
      sun1.position.set(150, 260, 120);
      scene.add(sun1);

      const sun2 = new T.DirectionalLight(0xe0f2fe, 0.8);
      sun2.position.set(-150, 220, -120);
      scene.add(sun2);

      const floor = new T.Mesh(
        new T.CircleGeometry(380, 128),
        new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.2 })
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      [45, 120, 205, 295].forEach((r, idx) => {
        const ring = new T.Mesh(
          new T.RingGeometry(r - 0.45, r + 0.45, 128),
          new T.MeshBasicMaterial({ color: idx % 2 === 0 ? 0xfacc15 : 0x00b4ff, side: T.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.02;
        scene.add(ring);
      });

      const wallLower = new T.Mesh(
        new T.CylinderGeometry(379, 379, 18, 128, 1, true),
        new T.MeshStandardMaterial({ color: 0x0f172a, side: T.BackSide, roughness: 0.7 })
      );
      wallLower.position.y = 9;
      scene.add(wallLower);

      const wallGlass = new T.Mesh(
        new T.CylinderGeometry(379, 379, 46, 128, 1, true),
        new T.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: T.BackSide })
      );
      wallGlass.position.y = 41;
      scene.add(wallGlass);

      const colGeo = new T.CylinderGeometry(2.2, 2.2, 64, 20);
      const colMat = new T.MeshStandardMaterial({ color: 0x64748b, metalness: 0.4, roughness: 0.4 });
      const bannerCols = [0xdc2626, 0x1d4ed8, 0xf8fafc, 0x0284c7];

      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * Math.PI * 2;
        const col = new T.Mesh(colGeo, colMat);
        col.position.set(Math.cos(a) * 374, 32, Math.sin(a) * 374);
        scene.add(col);

        const banner = new T.Mesh(
          new T.PlaneGeometry(11, 18),
          new T.MeshBasicMaterial({ color: bannerCols[i % bannerCols.length], side: T.DoubleSide })
        );
        banner.position.set(Math.cos(a) * 245, 58, Math.sin(a) * 245);
        banner.lookAt(0, 58, 0);
        scene.add(banner);
      }

      const solidDome = new T.Mesh(
        new T.SphereGeometry(380, 80, 32, 0, Math.PI * 2, 0, Math.PI / 2.6),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, side: T.BackSide })
      );
      solidDome.position.y = 24;
      scene.add(solidDome);

      [80, 170, 260].forEach((rad, idx) => {
        const lightRing = new T.Mesh(
          new T.RingGeometry(rad - 2.2, rad + 2.2, 96),
          new T.MeshBasicMaterial({ color: 0xe0f2fe, side: T.DoubleSide })
        );
        lightRing.rotation.x = Math.PI / 2;
        lightRing.position.y = 106 - idx * 12;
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

      // Бассейн ВМФ по центру северного сектора (z = -255, ширина 520 м)
      const poolWall = new T.Mesh(
        new T.BoxGeometry(520, 1.4, 134),
        new T.MeshStandardMaterial({ color: 0x0f294a, roughness: 0.4 })
      );
      poolWall.position.set(0, 0.7, -255);
      scene.add(poolWall);

      const poolWater = new T.Mesh(
        new T.PlaneGeometry(512, 126),
        new T.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.15, metalness: 0.35 })
      );
      poolWater.rotation.x = -Math.PI / 2;
      poolWater.position.set(0, 1.42, -255);
      scene.add(poolWater);
    }

    function buildCarrierStairs(deckX, deckZ, deckWidth, deckHeight, deckLength) {
      const T = window.THREE;
      const stairX = deckX - deckWidth * 0.28;
      const steps = 46;
      const stepH = deckHeight / steps;
      const stepD = 0.45;
      const hullEdgeZ = deckZ + deckLength * 0.42;
      const startZ = hullEdgeZ + steps * stepD;

      const stepMat = new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.4 });
      const railMat = new T.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.5 });

      for (let i = 0; i <= steps; i++) {
        const y = i * stepH;
        const z = startZ - i * stepD;
        const step = new T.Mesh(new T.BoxGeometry(3.6, 0.18, 0.58), stepMat);
        step.position.set(stairX, y, z);
        scene.add(step);

        if (i % 3 === 0) {
          [-1.65, 1.65].forEach(rx => {
            const post = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1.1, 8), railMat);
            post.position.set(stairX + rx, y + 0.55, z);
            scene.add(post);
          });
        }
      }

      const bridge = new T.Mesh(new T.BoxGeometry(4.2, 0.25, 12.0), stepMat);
      bridge.position.set(stairX, deckHeight, hullEdgeZ - 5.0);
      scene.add(bridge);

      carrierDeckBounds = {
        minX: deckX - deckWidth * 0.48,
        maxX: deckX + deckWidth * 0.48,
        minZ: deckZ - deckLength * 0.48,
        maxZ: deckZ + deckLength * 0.48,
        deckY: deckHeight + 1.72,
        stairX,
        stairStartZ: startZ + 1.5,
        stairTopZ: hullEdgeZ - 6.0
      };
    }

    function populateAllInOneHall() {
      const T = window.THREE;
      exhibits = [];
      const catalog = (typeof items !== 'undefined' && Array.isArray(items)) ? [...items] : (window.items ? [...window.items] : []);

      // Добавляем ТАРКР «Пётр Великий» в экспозицию ВМФ
      if (!catalog.some(it => /великий/i.test((it.name || '') + (it.id || '')))) {
        catalog.push({
          id: 'petr_velikiy',
          name: 'ТАРКР «Пётр Великий» (пр. 11442)',
          short: 'Тяжёлый атомный ракетный крейсер Северного флота ВМФ РФ',
          glb: './models/petr_velikiy.glb',
          specs: [['Водоизмещение', '25 860 т'], ['Длина', '252 м'], ['Вооружение', '20 ПКР П-700 «Гранит», ЗРК С-300Ф «Форт»']]
        });
      }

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

      // 1. ЕДИНЫЙ ОРУЖЕЙНЫЙ СТОЛИК (Все винтовки, автоматы, РПГ и ПТРК «Корнет» при z = 22)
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
          'Стрелковое вооружение и ПТРК «Корнет»',
          `Единая оружейная экспозиция (${weaponGroup.length} образцов)`,
          [['Автоматы и винтовки', 'АК-103, ОРСИС Т-5000М, АС «Вал», ВСС'], ['Гранатомёты и ПТРК', 'РПГ-26 «Аглень», ПТРК «Корнет»'], ['Экипировка', 'Боевой комплект «Ратник»']]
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

      // 2. БАССЕЙН ВМФ: АВИАНОСЕЦ «ШТОРМ» ПО ЦЕНТРУ (x = 0, z = -255), «ПЁТР ВЕЛИКИЙ» И КОРАБЛИ РЯДОМ
      if (carrierObj) {
        const cx = 0, cz = -255;
        addPatriotStand(cx, cz + 68, cx, cz + 88, carrierObj.item.name, carrierObj.item.short, carrierObj.item.specs);
        exhibits.push({ x: cx, z: cz + 62, item: carrierObj.item, radius: 42 });
        loadModelIntoSpot(carrierObj.item, cx, 1.0, cz, carrierObj.cls.targetSize, Math.PI / 2, (sizeAfterScale) => {
          const deckH = Math.max(12.5, sizeAfterScale.y * 0.45);
          buildCarrierStairs(cx, cz, sizeAfterScale.x, deckH, sizeAfterScale.z);
        });
      }

      navyGroup.forEach(({ item, cls }, idx) => {
        const side = idx % 2 === 0 ? 1 : -1;
        const step = Math.floor(idx / 2) + 1;
        const nx = side * (85 + step * 52);
        const nz = -255;
        addPatriotStand(nx, nz + 68, nx, nz + 88, item.name, item.short, item.specs);
        exhibits.push({ x: nx, z: nz + 62, item, radius: 30 });
        loadModelIntoSpot(item, nx, 1.05, nz, cls.targetSize, Math.PI / 2);
      });

      // 3. АВИАЦИОННЫЙ ПЕРРОН (Правое крыло зала)
      airGroup.forEach(({ item, cls }, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const ax = 115 + col * 120;
        const az = 175 - row * 74;

        createPodium(ax, az, cls.podRadius);
        addPatriotStand(ax - cls.podRadius - 1.5, az, ax - 50, az, item.name, item.short, item.specs);
        exhibits.push({ x: ax, z: az, item, radius: cls.podRadius + 6 });

        loadModelIntoSpot(item, ax, 0.26, az, cls.targetSize, -Math.PI / 2);
      });

      // 4. ВСЁ НАЗЕМНОЕ ВООРУЖЕНИЕ, ТАНКИ, САУ, ПВО, РВСН И БПЛА
      const colsX = [-275, -202, -130, -58, 42];
      groundGroup.forEach(({ item, cls }, idx) => {
        const colIdx = idx % colsX.length;
        const rowIdx = Math.floor(idx / colsX.length);
        const gx = colsX[colIdx];
        const gz = 205 - rowIdx * 36;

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

    // Поиск точного .glb файла по словарю репозитория и полям item
    function resolveModelCandidates(item) {
      const list = [];
      const add = (p) => {
        if (!p || typeof p !== 'string') return;
        const clean = p.split('?')[0].trim();
        if (!/\.(glb|gltf)$/i.test(clean)) return;
        const norm = (!clean.startsWith('http') && !clean.startsWith('./') && !clean.startsWith('/')) ? ('./' + clean) : clean;
        if (!list.includes(norm)) list.push(norm);
      };

      const searchKey = ((item.name || '') + ' ' + (item.id || '')).toLowerCase();
      for (const [rx, repoFile] of EXACT_REPO_FILES) {
        if (rx.test(searchKey)) add(repoFile);
      }

      Object.values(item).forEach(val => add(val));

      if (item.id) {
        const rawId = String(item.id).trim();
        add(`./${rawId}.glb`);
        add(`./models/${rawId}.glb`);
      }
      return list;
    }

    function loadModelIntoSpot(item, x, baseY, z, targetSize, rotY, onReady) {
      const T = window.THREE;
      const candidates = resolveModelCandidates(item);
      if (!candidates.length || !gltfLoader) return;

      const isSprut = /спрут|2с25/i.test((item.name || '') + (item.id || ''));

      const tryLoad = (idx) => {
        if (idx >= candidates.length) return;
        gltfLoader.load(candidates[idx], (gltf) => {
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
        }, undefined, () => tryLoad(idx + 1));
      };
      tryLoad(0);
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
        scene.fog = new T.FogExp2(0x0f172a, 0.0009);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 850);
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
          if (distFromCenter > 368) {
            camera.position.x *= 368 / distFromCenter;
            camera.position.z *= 368 / distFromCenter;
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

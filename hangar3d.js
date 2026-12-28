;try {
  (function initGrandVirtualHangar3D() {
    // 1. Размещаем кнопку «🏛️ 3D-Ангар (Прогулка)» в верхней навигации, не закрывая ёлку и Кремль
    function placeHangarButtonCleanly() {
      document.querySelectorAll('#open-hangar-btn').forEach(b => b.remove());
      const topNav = document.querySelector('.nav-pills') || document.querySelector('.tabs') || document.querySelector('header nav');
      const btn = document.createElement('button');
      btn.id = 'open-hangar-btn';
      btn.className = 'ui-btn';
      btn.style.cssText = 'border-color:#facc15; color:#facc15; font-weight:900; margin-left:8px; box-shadow:0 0 12px rgba(250,204,21,0.28);';
      btn.innerHTML = '🏛️ 3D-Ангар (Прогулка)';
      btn.onclick = () => openVirtualHangar(0);

      if (topNav) {
        topNav.appendChild(btn);
      } else {
        const nyBtn = document.querySelector('.ny-box-btn');
        if (nyBtn) nyBtn.insertAdjacentElement('afterend', btn);
      }
    }
    placeHangarButtonCleanly();
    setTimeout(placeHangarButtonCleanly, 600);

    // 2. Полноэкранный интерфейс 3D-Ангара
    const modal = document.createElement('div');
    modal.id = 'hangar3d-modal';
    modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:99999; background:#0b1320; font-family:Segoe UI, sans-serif; color:#fff; user-select:none;';
    modal.innerHTML = `
      <div id="hangar-canvas-wrap" style="width:100%; height:100%;"></div>

      <div style="position:fixed; top:14px; left:16px; right:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; pointer-events:none;">
        <div style="pointer-events:auto; display:flex; gap:8px; flex-wrap:wrap;">
          <button id="h-exit-btn" style="background:#dc2626; color:#fff; border:none; padding:9px 16px; font-weight:800; border-radius:6px; cursor:pointer;">✕ Выйти из ангара</button>
          <button class="h-hall-btn" data-hall="0" style="background:#00b4ff; color:#04101f; border:none; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 1: Бронетехника и Артиллерия</button>
          <button class="h-hall-btn" data-hall="1" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 2: ПВО, ВКС и РВСН</button>
          <button class="h-hall-btn" data-hall="2" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 3: ВМФ, ВДВ и Спецтехника</button>
        </div>
        <div style="background:rgba(10,20,36,0.88); border:1px solid #38bdf8; padding:8px 14px; border-radius:6px; font-size:12.5px; color:#e2e8f0;">
          <b>Клик по экрану</b> — камера мышью • <b>W A S D</b> — идти • <b>Shift</b> — бег • <b>R</b> — карточка ТТХ
        </div>
      </div>

      <div style="position:fixed; top:50%; left:50%; width:6px; height:6px; margin:-3px 0 0 -3px; background:#facc15; border-radius:50%; pointer-events:none; box-shadow:0 0 8px #facc15;"></div>

      <div id="h-prompt" style="display:none; position:fixed; bottom:28px; left:50%; transform:translateX(-50%); background:rgba(7,16,30,0.94); border:2px solid #facc15; padding:12px 24px; border-radius:8px; text-align:center; box-shadow:0 0 28px rgba(250,204,21,0.45);">
        <div id="h-prompt-name" style="font-size:18px; font-weight:900; color:#ffffff;"></div>
        <div style="font-size:13px; color:#facc15; margin-top:4px; font-weight:700;">Нажмите [R], чтобы открыть карточку ТТХ</div>
      </div>

      <div id="h-spec-card" style="display:none; position:fixed; top:76px; right:20px; width:380px; max-width:92vw; background:rgba(8,18,34,0.97); border:2px solid #00b4ff; border-radius:10px; padding:18px; box-shadow:0 12px 35px rgba(0,0,0,0.85); z-index:100000;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e3a5f; padding-bottom:8px; margin-bottom:10px;">
          <b id="h-card-title" style="font-size:17px; color:#facc15;"></b>
          <button id="h-card-close" style="background:none; border:none; color:#94a3b8; font-size:19px; cursor:pointer;">✕</button>
        </div>
        <div id="h-card-body" style="font-size:13px; color:#e2e8f0; line-height:1.5; max-height:65vh; overflow-y:auto;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    let engineStarted = false, scene, camera, renderer, gltfLoader, activeModelsGroup = null;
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

    function buildGrandPavilion() {
      const T = window.THREE;
      // Яркое студийно-дневное освещение большого выставочного комплекса
      const hemi = new T.HemisphereLight(0xf0f9ff, 0x334155, 1.55);
      scene.add(hemi);

      const sun = new T.DirectionalLight(0xffffff, 1.25);
      sun.position.set(35, 65, 25);
      scene.add(sun);

      const fillLight = new T.DirectionalLight(0x93c5fd, 0.65);
      fillLight.position.set(-35, 40, -25);
      scene.add(fillLight);

      // Большой полированный пол радиусом 64 метра
      const floor = new T.Mesh(
        new T.CircleGeometry(64, 72),
        new T.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.2 })
      );
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      // Кольцевая дорожка и золотая разметка зала
      const trackRing = new T.Mesh(
        new T.RingGeometry(24, 34, 72),
        new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, side: T.DoubleSide })
      );
      trackRing.rotation.x = -Math.PI / 2;
      trackRing.position.y = 0.02;
      scene.add(trackRing);

      const goldLine = new T.Mesh(
        new T.RingGeometry(23.7, 24.0, 72),
        new T.MeshBasicMaterial({ color: 0xfacc15, side: T.DoubleSide })
      );
      goldLine.rotation.x = -Math.PI / 2;
      goldLine.position.y = 0.03;
      scene.add(goldLine);

      // Панорамные окна по периметру
      const lowerWall = new T.Mesh(
        new T.CylinderGeometry(63.5, 63.5, 4.5, 64, 1, true),
        new T.MeshStandardMaterial({ color: 0x1e293b, side: T.BackSide })
      );
      lowerWall.position.y = 2.25;
      scene.add(lowerWall);

      const glassWall = new T.Mesh(
        new T.CylinderGeometry(63.5, 63.5, 16, 64, 1, true),
        new T.MeshPhysicalMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.18, side: T.BackSide })
      );
      glassWall.position.y = 12.5;
      scene.add(glassWall);

      // Внешний пейзаж за окнами
      const outsideHills = new T.Mesh(
        new T.CylinderGeometry(95, 95, 22, 48, 1, true),
        new T.MeshBasicMaterial({ color: 0x14532d, side: T.BackSide })
      );
      outsideHills.position.y = 8;
      scene.add(outsideHills);

      // Несущие колонны и висящие под куполом баннеры
      const colGeo = new T.CylinderGeometry(1.1, 1.1, 21, 20);
      const colMat = new T.MeshStandardMaterial({ color: 0x64748b, metalness: 0.35, roughness: 0.45 });
      const bannerColors = [0x1d4ed8, 0xdc2626, 0x0284c7, 0x15803d];

      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const col = new T.Mesh(colGeo, colMat);
        col.position.set(Math.cos(a) * 61.5, 10.5, Math.sin(a) * 61.5);
        scene.add(col);

        const banner = new T.Mesh(
          new T.PlaneGeometry(3.2, 5.2),
          new T.MeshBasicMaterial({ color: bannerColors[i % bannerColors.length], side: T.DoubleSide })
        );
        banner.position.set(Math.cos(a) * 32, 16.5, Math.sin(a) * 32);
        banner.lookAt(0, 16.5, 0);
        scene.add(banner);
      }

      // Стеклянно-металлический купол
      const dome = new T.Mesh(
        new T.SphereGeometry(63.5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.3),
        new T.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.28 })
      );
      dome.position.y = 20;
      scene.add(dome);

      // Центральная высокая новогодняя ёлка
      const trunk = new T.Mesh(new T.CylinderGeometry(0.45, 0.6, 2.2, 12), new T.MeshStandardMaterial({ color: 0x451a03 }));
      trunk.position.set(0, 1.1, 0);
      scene.add(trunk);
      [4.5, 3.6, 2.7, 1.8].forEach((r, idx) => {
        const cone = new T.Mesh(new T.ConeGeometry(r, 4.2, 20), new T.MeshStandardMaterial({ color: 0x15803d }));
        cone.position.set(0, 3.4 + idx * 2.3, 0);
        scene.add(cone);
      });
      const star = new T.Mesh(new T.OctahedronGeometry(0.65), new T.MeshBasicMaterial({ color: 0xff1e42 }));
      star.position.set(0, 12.2, 0);
      scene.add(star);
    }

    function populateGrandHall(hallIndex) {
      const T = window.THREE;
      if (activeModelsGroup) scene.remove(activeModelsGroup);
      activeModelsGroup = new T.Group();
      scene.add(activeModelsGroup);
      exhibits = [];

      // Берём базу техники напрямую из app.js
      const catalog = (typeof items !== 'undefined' && Array.isArray(items)) ? items : (window.items || []);
      const perHall = 14;
      const hallItems = catalog.slice(hallIndex * perHall, hallIndex * perHall + perHall);

      hallItems.forEach((item, i) => {
        const isOuter = i >= 6;
        const ringCount = isOuter ? (hallItems.length - 6) : Math.min(6, hallItems.length);
        const idxInRing = isOuter ? (i - 6) : i;
        const angle = (idxInRing / Math.max(1, ringCount)) * Math.PI * 2 + (isOuter ? 0.25 : 0);
        const radius = isOuter ? 44 : 19.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        // Подиум с подсветкой
        const pod = new T.Mesh(
          new T.CylinderGeometry(5.2, 5.6, 0.3, 36),
          new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.45, roughness: 0.35 })
        );
        pod.position.set(x, 0.15, z);
        activeModelsGroup.add(pod);

        const ring = new T.Mesh(
          new T.RingGeometry(5.25, 5.55, 36),
          new T.MeshBasicMaterial({ color: 0x00b4ff, side: T.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(x, 0.31, z);
        activeModelsGroup.add(ring);

        // Временный голографический маркер, пока грузится .glb модель
        const placeholder = new T.Mesh(
          new T.BoxGeometry(3.8, 1.4, 2.2),
          new T.MeshBasicMaterial({ color: 0x00b4ff, wireframe: true })
        );
        placeholder.position.set(x, 1.1, z);
        placeholder.lookAt(0, 1.1, 0);
        activeModelsGroup.add(placeholder);

        exhibits.push({ x, z, item });

        const glbUrl = item.src || '';
        if (glbUrl && gltfLoader) {
          gltfLoader.load(glbUrl, (gltf) => {
            activeModelsGroup.remove(placeholder);
            const model = gltf.scene;
            const box = new T.Box3().setFromObject(model);
            const size = box.getSize(new T.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scale = 7.6 / maxDim;
            model.scale.setScalar(scale);

            const box2 = new T.Box3().setFromObject(model);
            const center = box2.getCenter(new T.Vector3());
            model.position.set(x - center.x, 0.31 - box2.min.y, z - center.z);
            model.lookAt(0, model.position.y, 0);
            activeModelsGroup.add(model);
          });
        }
      });

      document.querySelectorAll('.h-hall-btn').forEach((b, idx) => {
        b.style.background = idx === hallIndex ? '#00b4ff' : '#0d1f36';
        b.style.color = idx === hallIndex ? '#04101f' : '#ffffff';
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

    window.openVirtualHangar = async function(hallIdx = 0) {
      modal.style.display = 'block';
      await ensureThree();
      const T = window.THREE;

      if (!engineStarted) {
        engineStarted = true;
        const wrap = document.getElementById('hangar-canvas-wrap');
        scene = new T.Scene();
        scene.background = new T.Color(0x0f1c2e);
        scene.fog = new T.FogExp2(0x0f1c2e, 0.0055);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 220);
        camera.position.set(0, 2.3, 52);

        renderer = new T.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        wrap.appendChild(renderer.domElement);

        gltfLoader = new T.GLTFLoader();
        buildGrandPavilion();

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
        document.querySelectorAll('.h-hall-btn').forEach(btn => { btn.onclick = () => populateGrandHall(Number(btn.dataset.hall)); });

        function animate() {
          requestAnimationFrame(animate);
          if (modal.style.display !== 'block') return;

          camera.rotation.order = 'YXZ';
          camera.rotation.y = yaw;
          camera.rotation.x = pitch;

          const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 0.36 : 0.18;
          const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(forward, speed);
          if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(forward, -speed);
          if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed);
          if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed);

          const distFromCenter = Math.hypot(camera.position.x, camera.position.z);
          if (distFromCenter > 58) {
            camera.position.x *= 58 / distFromCenter;
            camera.position.z *= 58 / distFromCenter;
          }

          let best = null, minD = 9.5;
          exhibits.forEach(ex => {
            const d = Math.hypot(camera.position.x - ex.x, camera.position.z - ex.z);
            if (d < minD) { minD = d; best = ex; }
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

      camera.position.set(0, 2.3, 52);
      yaw = 0; pitch = 0;
      populateGrandHall(hallIdx);
    };
  })();
} catch (err) { console.error(err); }

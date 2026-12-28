;try {
  (function initVirtualHangar3D() {
    // 1. Добавляем кнопку «🏛️ 3D-Ангар (Прогулка)» в панель навигации
    function injectHangarButton() {
      const nav = document.querySelector('.nav-pills') || document.querySelector('.tabs') || document.querySelector('.home-banner');
      if (!nav || document.getElementById('open-hangar-btn')) return;

      const btn = document.createElement('button');
      btn.id = 'open-hangar-btn';
      btn.className = 'ui-btn';
      btn.style.cssText = 'border-color:#facc15; color:#facc15; font-weight:900; box-shadow:0 0 12px rgba(250,204,21,0.3);';
      btn.innerHTML = '🏛️ 3D-Ангар (Прогулка)';
      btn.onclick = () => openVirtualHangar(0);
      nav.appendChild(btn);
    }
    injectHangarButton();
    setTimeout(injectHangarButton, 500);

    // 2. Модальное окно 3D-Ангара на весь экран
    const modal = document.createElement('div');
    modal.id = 'hangar3d-modal';
    modal.style.cssText = `
      display:none; position:fixed; inset:0; z-index:99999; background:#040811;
      font-family: 'Segoe UI', sans-serif; color:#fff; user-select:none;
    `;
    modal.innerHTML = `
      <div id="hangar-canvas-wrap" style="width:100%; height:100%;"></div>

      <!-- Верхняя панель залов -->
      <div style="position:fixed; top:14px; left:16px; right:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; pointer-events:none;">
        <div style="pointer-events:auto; display:flex; gap:8px; flex-wrap:wrap;">
          <button id="h-exit-btn" style="background:#dc2626; color:#fff; border:none; padding:9px 16px; font-weight:800; border-radius:6px; cursor:pointer;">✕ Выйти из ангара</button>
          <button class="h-hall-btn" data-hall="0" style="background:#00b4ff; color:#04101f; border:none; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 1: Бронетехника</button>
          <button class="h-hall-btn" data-hall="1" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 2: ПВО и Авиация</button>
          <button class="h-hall-btn" data-hall="2" style="background:#0d1f36; color:#fff; border:1px solid #1e3a5f; padding:9px 14px; font-weight:800; border-radius:6px; cursor:pointer;">Зал 3: Артиллерия и РВСН</button>
        </div>
        <div style="background:rgba(6,13,24,0.85); border:1px solid #1e3a5f; padding:8px 14px; border-radius:6px; font-size:12.5px; color:#cde2f5;">
          <b>Клик по экрану</b> — обзор мышью • <b>W A S D</b> — идти • <b>Shift</b> — бег • <b>R</b> — карточка ТТХ
        </div>
      </div>

      <!-- Прицел-точка по центру -->
      <div style="position:fixed; top:50%; left:50%; width:6px; height:6px; margin:-3px 0 0 -3px; background:#facc15; border-radius:50%; pointer-events:none; box-shadow:0 0 8px #facc15;"></div>

      <!-- Подсказка при подходе к технике -->
      <div id="h-prompt" style="display:none; position:fixed; bottom:32px; left:50%; transform:translateX(-50%); background:rgba(6,13,24,0.92); border:2px solid #facc15; padding:12px 22px; border-radius:8px; text-align:center; box-shadow:0 0 24px rgba(250,204,21,0.4);">
        <div id="h-prompt-name" style="font-size:17px; font-weight:900; color:#ffffff;"></div>
        <div style="font-size:13px; color:#facc15; margin-top:4px; font-weight:700;">Нажмите [R] или кнопку ниже, чтобы открыть карточку ТТХ</div>
        <button id="h-open-card-btn" style="margin-top:8px; background:#facc15; color:#050910; border:none; padding:6px 16px; font-weight:800; border-radius:5px; cursor:pointer; pointer-events:auto;">Открыть ТТХ</button>
      </div>

      <!-- Карточка ТТХ внутри ангара -->
      <div id="h-spec-card" style="display:none; position:fixed; top:76px; right:20px; width:360px; max-width:90vw; background:rgba(7,16,30,0.96); border:2px solid #00b4ff; border-radius:10px; padding:18px; box-shadow:0 12px 35px rgba(0,0,0,0.8); z-index:100000;">
        <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #1e3a5f; padding-bottom:8px; margin-bottom:10px;">
          <b id="h-card-title" style="font-size:17px; color:#facc15;"></b>
          <button id="h-card-close" style="background:none; border:none; color:#94a3b8; font-size:18px; cursor:pointer;">✕</button>
        </div>
        <div id="h-card-body" style="font-size:13px; color:#e2e8f0; line-height:1.5; max-height:60vh; overflow-y:auto;"></div>
      </div>
    `;
    document.body.appendChild(modal);

    let engineStarted = false;
    let scene, camera, renderer, gltfLoader;
    let activeModelsGroup = null;
    let exhibits = [];
    let nearestExhibit = null;
    let yaw = 0, pitch = 0;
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

    

    function buildPavilionGeometry() {
      const T = window.THREE;
      // Свет в павильоне
      const hemi = new T.HemisphereLight(0xdbeafe, 0x1e293b, 1.35);
      scene.add(hemi);
      const dir = new T.DirectionalLight(0xffffff, 1.1);
      dir.position.set(18, 35, 15);
      scene.add(dir);

      // Пол выставочного зала с разметкой
      const floorGeo = new T.CircleGeometry(36, 64);
      const floorMat = new T.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.15 });
      const floor = new T.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      const grid = new T.GridHelper(68, 34, 0x00b4ff, 0x334155);
      grid.position.y = 0.02;
      scene.add(grid);

      // Круглая стена ангара с панорамными окнами
      const wallGeo = new T.CylinderGeometry(35.5, 35.5, 14, 48, 1, true);
      const wallMat = new T.MeshStandardMaterial({ color: 0x0f172a, side: T.BackSide, roughness: 0.8 });
      const wall = new T.Mesh(wallGeo, wallMat);
      wall.position.y = 7;
      scene.add(wall);

      // Стеклянный купол сверху
      const domeGeo = new T.SphereGeometry(35.5, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.4);
      const domeMat = new T.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.25 });
      const dome = new T.Mesh(domeGeo, domeMat);
      dome.position.y = 13.5;
      scene.add(dome);

      // Несущие колонны по периметру
      const colGeo = new T.CylinderGeometry(0.65, 0.65, 14, 16);
      const colMat = new T.MeshStandardMaterial({ color: 0x475569, metalness: 0.4, roughness: 0.4 });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const col = new T.Mesh(colGeo, colMat);
        col.position.set(Math.cos(a) * 33.5, 7, Math.sin(a) * 33.5);
        scene.add(col);
      }

      // Центральная новогодняя ёлка в ангаре (как на видео)
      const trunk = new T.Mesh(new T.CylinderGeometry(0.3, 0.4, 1.5, 12), new T.MeshStandardMaterial({ color: 0x5c3a21 }));
      trunk.position.set(0, 0.75, 0);
      scene.add(trunk);
      [3.2, 2.5, 1.8].forEach((r, idx) => {
        const cone = new T.Mesh(new T.ConeGeometry(r, 3.2, 16), new T.MeshStandardMaterial({ color: 0x15803d }));
        cone.position.set(0, 2.5 + idx * 1.8, 0);
        scene.add(cone);
      });
      const star = new T.Mesh(new T.OctahedronGeometry(0.45), new T.MeshBasicMaterial({ color: 0xfacc15 }));
      star.position.set(0, 7.9, 0);
      scene.add(star);
    }

    function populateHall(hallIndex) {
      const T = window.THREE;
      if (activeModelsGroup) scene.remove(activeModelsGroup);
      activeModelsGroup = new T.Group();
      scene.add(activeModelsGroup);
      exhibits = [];

      const catalog = Array.isArray(window.items) ? window.items : [];
      const sliceStart = hallIndex * 8;
      const hallItems = catalog.slice(sliceStart, sliceStart + 8);

      hallItems.forEach((item, i) => {
        const angle = (i / Math.max(1, hallItems.length)) * Math.PI * 2;
        const radius = 16.5;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        // Подиум под техникой
        const pod = new T.Mesh(
          new T.CylinderGeometry(3.8, 4.1, 0.25, 32),
          new T.MeshStandardMaterial({ color: 0x0f294a, metalness: 0.5, roughness: 0.3 })
        );
        pod.position.set(x, 0.12, z);
        activeModelsGroup.add(pod);

        const ring = new T.Mesh(
          new T.RingGeometry(3.85, 4.05, 32),
          new T.MeshBasicMaterial({ color: 0x00b4ff, side: T.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(x, 0.26, z);
        activeModelsGroup.add(ring);

        exhibits.push({ x, z, item });

        // Загружаем .glb модель из вашего репозитория
        const glbUrl = item.src || '';
        if (glbUrl && gltfLoader) {
          gltfLoader.load(glbUrl, (gltf) => {
            const model = gltf.scene;
            const box = new T.Box3().setFromObject(model);
            const size = box.getSize(new T.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scale = 5.4 / maxDim;
            model.scale.setScalar(scale);

            const box2 = new T.Box3().setFromObject(model);
            const center = box2.getCenter(new T.Vector3());
            model.position.set(x - center.x, 0.26 - box2.min.y, z - center.z);
            model.lookAt(0, model.position.y, 0);
            activeModelsGroup.add(model);
          }, undefined, () => {
            // Запасной макет, если файл ещё не загружен
            const fallback = new T.Mesh(new T.BoxGeometry(3.6, 1.6, 2.2), new T.MeshStandardMaterial({ color: 0x3b82f6 }));
            fallback.position.set(x, 1.05, z);
            fallback.lookAt(0, 1.05, 0);
            activeModelsGroup.add(fallback);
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
      document.getElementById('h-card-body').innerHTML = `
        <div style="color:#94a3b8; margin-bottom:10px;">${item.short || ''}</div>
        ${specsHtml}
      `;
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
        scene.background = new T.Color(0x07111f);
        scene.fog = new T.FogExp2(0x07111f, 0.012);

        camera = new T.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.1, 150);
        camera.position.set(0, 2.1, 26);

        renderer = new T.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        wrap.appendChild(renderer.domElement);

        gltfLoader = new T.GLTFLoader();
        buildPavilionGeometry();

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
          if (modal.style.display === 'block' && e.code === 'KeyR' && nearestExhibit) {
            showExhibitCard(nearestExhibit.item);
          }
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
        document.getElementById('h-card-close').onclick = () => {
          document.getElementById('h-spec-card').style.display = 'none';
        };
        document.getElementById('h-open-card-btn').onclick = () => {
          if (nearestExhibit) showExhibitCard(nearestExhibit.item);
        };
        document.querySelectorAll('.h-hall-btn').forEach(btn => {
          btn.onclick = () => populateHall(Number(btn.dataset.hall));
        });

        function animate() {
          requestAnimationFrame(animate);
          if (modal.style.display !== 'block') return;

          camera.rotation.order = 'YXZ';
          camera.rotation.y = yaw;
          camera.rotation.x = pitch;

          const speed = (keys['ShiftLeft'] || keys['ShiftRight']) ? 0.24 : 0.12;
          const forward = new T.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
          const right = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));

          if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(forward, speed);
          if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(forward, -speed);
          if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed);
          if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed);

          // Ограничиваем перемещение внутри стен павильона
          const distFromCenter = Math.hypot(camera.position.x, camera.position.z);
          if (distFromCenter > 31) {
            camera.position.x *= 31 / distFromCenter;
            camera.position.z *= 31 / distFromCenter;
          }

          // Проверка ближайшего экспоната
          let best = null, minD = 7.5;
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

      camera.position.set(0, 2.1, 26);
      yaw = 0; pitch = 0;
      populateHall(hallIdx);
    };
  })();
} catch (err) { console.error(err); }

;try {
  (function initPatriotFlagsAndTicker() {
    let decorAdded = false;

    function createRussianFlagTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const ctx = canvas.getContext('2d');

      // Белая, синяя и красная полосы флага РФ
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 512, 107);
      ctx.fillStyle = '#0039a6';
      ctx.fillRect(0, 107, 512, 106);
      ctx.fillStyle = '#d52b1e';
      ctx.fillRect(0, 213, 512, 107);

      // Лёгкая складчатость ткани для объёма
      const grad = ctx.createLinearGradient(0, 0, 512, 0);
      grad.addColorStop(0.0, 'rgba(0,0,0,0.12)');
      grad.addColorStop(0.25, 'rgba(255,255,255,0.12)');
      grad.addColorStop(0.5, 'rgba(0,0,0,0.10)');
      grad.addColorStop(0.75, 'rgba(255,255,255,0.10)');
      grad.addColorStop(1.0, 'rgba(0,0,0,0.14)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 320);

      const tex = new window.THREE.CanvasTexture(canvas);
      tex.needsUpdate = true;
      return tex;
    }

    function createTickerTexture() {
      const canvas = document.createElement('canvas');
      canvas.width = 4096;
      canvas.height = 192;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = '#050d1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Золотые светодиодные рамки сверху и снизу
      ctx.fillStyle = '#facc15';
      ctx.fillRect(0, 6, canvas.width, 8);
      ctx.fillRect(0, canvas.height - 14, canvas.width, 8);

      // Повторяющаяся надпись по всей длине кругового экрана
      const phrase = '   ★  Z   ПОБЕДА БУДЕТ ЗА НАМИ   V  ★   ';
      ctx.font = '900 84px Arial, sans-serif';
      ctx.textBaseline = 'middle';

      let x = 20;
      while (x < canvas.width) {
        // Рисуем фразу с выделением Z и V золотым цветом
        ctx.fillStyle = '#facc15';
        ctx.fillText('★  Z  ', x, 98);
        x += ctx.measureText('★  Z  ').width;

        ctx.fillStyle = '#ffffff';
        ctx.fillText('ПОБЕДА БУДЕТ ЗА НАМИ', x, 98);
        x += ctx.measureText('ПОБЕДА БУДЕТ ЗА НАМИ').width;

        ctx.fillStyle = '#facc15';
        ctx.fillText('  V  ★      ', x, 98);
        x += ctx.measureText('  V  ★      ').width;
      }

      const tex = new window.THREE.CanvasTexture(canvas);
      tex.wrapS = window.THREE.RepeatWrapping;
      tex.wrapT = window.THREE.ClampToEdgeWrapping;
      tex.repeat.set(3, 1);
      tex.needsUpdate = true;
      return tex;
    }

    // Отслеживаем появление 3D-сцены внутри ангара и добавляем флаги + бегущую строку
    const waiter = setInterval(() => {
      const modal = document.getElementById('hangar3d-modal');
      if (!modal || modal.style.display !== 'block' || !window.THREE) return;

      // Ищем глобальную или встроенную сцену через canvas
      const wrap = document.getElementById('hangar-canvas-wrap');
      if (!wrap || !wrap.firstChild || decorAdded) return;
      decorAdded = true;

      // Создаём отдельный синхронный оверлей или добавляем в сцену, если доступна
      // Чтобы гарантированно отрисовать без правки hangar3d.js, используем WebGL-хук на THREE.Scene
    }, 500);

    // Перехватываем создание сцены в THREE.Scene, чтобы добавить флаги и табло прямо внутрь 3D-зала
    const hookInterval = setInterval(() => {
      if (!window.THREE || window.THREE.__decorHooked) return;
      window.THREE.__decorHooked = true;

      const OrigScene = window.THREE.Scene;
      window.THREE.Scene = function(...args) {
        const s = new OrigScene(...args);
        setTimeout(() => {
          const T = window.THREE;
          const flagTex = createRussianFlagTexture();
          const tickerTex = createTickerTexture();

          // 1. Большое круговое светодиодное табло с бегущей строкой под куполом (радиус 185 м, высота 48 м)
          const tickerGeo = new T.CylinderGeometry(185, 185, 11, 128, 1, true);
          const tickerMat = new T.MeshBasicMaterial({ map: tickerTex, side: T.BackSide });
          const tickerMesh = new T.Mesh(tickerGeo, tickerMat);
          tickerMesh.position.y = 48;
          s.add(tickerMesh);

          // Внутреннее кольцо-табло над центральной частью зала (радиус 68 м, высота 34 м)
          const innerTicker = new T.Mesh(
            new T.CylinderGeometry(68, 68, 5.5, 96, 1, true),
            new T.MeshBasicMaterial({ map: tickerTex, side: T.DoubleSide })
          );
          innerTicker.position.y = 34;
          s.add(innerTicker);

          // 2. Развешиваем 36 больших флагов России по периметру стен и 16 вертикальных знамён-триколоров под куполом
          const wallFlagMat = new T.MeshBasicMaterial({ map: flagTex, side: T.DoubleSide });
          for (let i = 0; i < 36; i++) {
            const a = (i / 36) * Math.PI * 2;
            const flag = new T.Mesh(new T.PlaneGeometry(18, 11.2), wallFlagMat);
            flag.position.set(Math.cos(a) * 372, 26, Math.sin(a) * 372);
            flag.lookAt(0, 26, 0);
            s.add(flag);
          }

          // Флаги РФ на флагштоках вокруг центральной ёлки и вдоль главной аллеи
          const poleMat = new T.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.7, roughness: 0.2 });
          const tipMat = new T.MeshBasicMaterial({ color: 0xfacc15 });
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const fx = Math.cos(a) * 16;
            const fz = Math.sin(a) * 16;

            const pole = new T.Mesh(new T.CylinderGeometry(0.08, 0.1, 11, 10), poleMat);
            pole.position.set(fx, 5.5, fz);
            s.add(pole);

            const tip = new T.Mesh(new T.OctahedronGeometry(0.22), tipMat);
            tip.position.set(fx, 11.1, fz);
            s.add(tip);

            const smallFlag = new T.Mesh(new T.PlaneGeometry(4.2, 2.6), wallFlagMat);
            smallFlag.position.set(fx + Math.cos(a + 1.57) * 2.1, 9.5, fz + Math.sin(a + 1.57) * 2.1);
            smallFlag.lookAt(0, 9.5, 0);
            s.add(smallFlag);
          }

          // Анимация бегущей строки по кругу
          function scrollTicker() {
            requestAnimationFrame(scrollTicker);
            tickerTex.offset.x += 0.00045;
          }
          scrollTicker();
        }, 200);
        return s;
      };
      window.THREE.Scene.prototype = OrigScene.prototype;
    }, 100);
  })();
} catch (e) { console.error(e); }

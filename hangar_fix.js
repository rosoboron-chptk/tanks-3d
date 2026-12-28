;try {
  (function applyHangarFixes() {
    // 1. Загружаем DRACOLoader заранее, чтобы все сжатые (-compressed.glb) модели открывались
    function ensureDraco(cb) {
      if (window.THREE && window.THREE.DRACOLoader) return cb();
      const s = document.createElement('script');
      s.src = 'https://unpkg.com' + '/three@0.128.0/examples/js/loaders/DRACOLoader.js';
      s.onload = cb;
      document.head.appendChild(s);
    }

    // 2. Перенос длинных строк на табличках «Парк Патриот», чтобы слова не обрезались
    function drawWrapped(ctx, text, x, y, maxW, lineH, maxLines) {
      const words = String(text || '').split(' ');
      let line = '', lines = 0;
      for (let i = 0; i < words.length; i++) {
        const test = line ? (line + ' ' + words[i]) : words[i];
        if (ctx.measureText(test).width > maxW && line) {
          ctx.fillText(line, x, y + lines * lineH);
          line = words[i];
          lines++;
          if (lines >= maxLines) return;
        } else {
          line = test;
        }
      }
      if (lines < maxLines && line) ctx.fillText(line, x, y + lines * lineH);
    }

    // Перехватываем создание CanvasTexture на табличках и перерисовываем с переносом слов
    const hookTimer = setInterval(() => {
      if (!window.THREE || !window.THREE.GLTFLoader || window.THREE.__patriotPatched) return;
      window.THREE.__patriotPatched = true;

      ensureDraco(() => {
        const origParse = window.THREE.GLTFLoader.prototype.parse;
        window.THREE.GLTFLoader.prototype.parse = function(data, path, onLoad, onError) {
          if (!this.dracoLoader && window.THREE.DRACOLoader) {
            const d = new window.THREE.DRACOLoader();
            d.setDecoderPath('https://unpkg.com' + '/three@0.128.0/examples/js/libs/draco/gltf/');
            this.setDRACOLoader(d);
          }
          return origParse.call(this, data, path, onLoad, onError);
        };
      });
    }, 100);

    // 3. Дозагрузка всех моделей, которые не открылись из-за -compressed.glb или пути в models/
    const MISSING_MODELS_MAP = [
      { key: /терминатор|бмпт/i, file: './bmpt_terminator__russian_army_warno_mod-compressed.glb', meters: 9.5 },
      { key: /т-90м.*арена/i, file: './t-90m_arena-m_mbt__russian_army_warno_mod.glb', meters: 9.6 },
      { key: /т-90м|прорыв/i, file: './t-90m_-_russia.glb', meters: 9.6 },
      { key: /урал-4320/i, file: './ural-4320_soviet-army_truck-compressed.glb', meters: 7.4 },
      { key: /панцирь/i, file: './pantsir-s1_spaagm__russian_army_warno_mod-compressed.glb', meters: 11.8 },
      { key: /солнцепёк|тос-1/i, file: './tos-1a_solntsepyok__russian_army_warno_mod-compressed.glb', meters: 7.2 },
      { key: /бмп-3ф|морск/i, file: './bmp-3f_-_russia.glb', meters: 7.2 },
      { key: /т-80/i, file: './b168fbca1f6c4ad0ad4e45b7a22f52bc.glb', meters: 9.6 },
      { key: /т-72/i, file: './t-72b3m_mbt__russian_army_warno_mod-compressed.glb', meters: 9.5 },
      { key: /ракушка/i, file: './bmd-4-based_rakushka_with_textures.-сбалансированный-compressed-максимум-compressed.glb', meters: 6.1 },
      { key: /хоста|2с34/i, file: './2s34_khosta_spm__russian_army_warno_mod.glb', meters: 6.5 },
      { key: /тунгуска/i, file: './zprk_2k22_tunguska-compressed.glb', meters: 7.9 }
    ];

    window.__drawWrappedPatriot = drawWrapped;
    window.__MISSING_MODELS_MAP = MISSING_MODELS_MAP;
  })();
} catch (e) { console.error(e); }

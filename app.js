const CDN_ROOT = ['https://', 'cdn.jsdelivr', '.net/gh/rosoboron-cptk/tanks-3d@main/'].join('');

const extraCss = document.createElement('style');
extraCss.textContent = `
  body {
    background-color: #060a10 !important;
    background-image:
      radial-gradient(circle at 50% 0%, rgba(0, 180, 255, 0.14) 0%, transparent 60%),
      linear-gradient(rgba(0, 180, 255, 0.06) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 180, 255, 0.06) 1px, transparent 1px),
      linear-gradient(rgba(0, 119, 255, 0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 119, 255, 0.04) 1px, transparent 1px) !important;
    background-size: 100% 100%, 80px 80px, 80px 80px, 16px 16px, 16px 16px !important;
    color: #eef4fa !important;
    font-family: 'Segoe UI', Roboto, Arial, sans-serif !important;
  }
  header { background: rgba(6, 11, 18, 0.97) !important; border-bottom: 2px solid #00b4ff !important; box-shadow: 0 0 30px rgba(0, 180, 255, 0.25) !important; }
  .brand { letter-spacing: 2px !important; font-weight: 900 !important; color: #ffffff !important; text-shadow: 0 0 15px rgba(0, 180, 255, 0.65); }
  .brand-badge { background: #00b4ff !important; color: #050910 !important; font-weight: 900 !important; border: none !important; box-shadow: 0 0 18px #00b4ff !important; clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%); }
  .neon-nav-btn { display: flex !important; align-items: center !important; color: #cde2f5 !important; transition: 0.25s !important; font-size: 13px !important; padding: 0 11px !important; }
  .neon-nav-btn:hover { color: #00b4ff !important; background: rgba(0, 180, 255, 0.14) !important; text-shadow: 0 0 14px #00b4ff !important; box-shadow: inset 0 -3px 0 #00b4ff !important; }

  .neon-ticker { width: 100%; overflow: hidden; background: #04080e; border-bottom: 1px solid #00b4ff; box-shadow: 0 4px 25px rgba(0, 180, 255, 0.28); padding: 10px 0; white-space: nowrap; position: relative; z-index: 45; }
  .ticker-track { display: inline-block; padding-left: 100%; animation: tickerMove 28s linear infinite; color: #00b4ff; font-size: 13px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; text-shadow: 0 0 12px rgba(0, 180, 255, 0.85); }
  .neon-ticker:hover .ticker-track { animation-play-state: paused; }
  @keyframes tickerMove { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }

  .roe-prod-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 20px; margin: 20px 0 45px; }
  .roe-prod-card {
    position: relative; height: 290px; cursor: pointer;
    background-color: #081324;
    background-image:
      linear-gradient(180deg, rgba(0, 136, 255, 0.28) 0%, rgba(8, 19, 36, 0.92) 35%, rgba(8, 19, 36, 0.92) 65%, rgba(0, 136, 255, 0.28) 100%),
      linear-gradient(rgba(0, 180, 255, 0.08) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 180, 255, 0.08) 1px, transparent 1px);
    background-size: 100% 100%, 24px 24px, 24px 24px;
    border-top: 2px solid #0095ff; border-bottom: 2px solid #0095ff;
    border-left: 1px solid rgba(0, 180, 255, 0.18); border-right: 1px solid rgba(0, 180, 255, 0.18);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7), inset 0 0 25px rgba(0, 149, 255, 0.12);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    text-align: center; padding: 22px; transition: 0.3s;
  }
  .roe-prod-card:hover { transform: translateY(-6px); }
  .roe-prod-card svg.clean-icon {
    width: 114px !important; height: 76px !important; color: #0095ff;
    filter: drop-shadow(0 0 12px rgba(0, 149, 255, 0.7));
    margin-bottom: 18px !important; transition: 0.3s !important; display: block !important;
  }
  .roe-prod-card:hover svg.clean-icon { transform: scale(1.08) !important; }
  .roe-prod-title { color: #ffffff; font-size: 18px; font-weight: 600; line-height: 1.35; transition: 0.3s; }

  .roe-land:hover { border-color: #2ecc71 !important; box-shadow: 0 0 38px rgba(46, 204, 113, 0.45), inset 0 0 35px rgba(46, 204, 113, 0.25) !important; }
  .roe-land:hover svg.clean-icon, .roe-land:hover .roe-prod-title { color: #2ecc71 !important; filter: drop-shadow(0 0 18px #2ecc71) !important; }
  .roe-air:hover { border-color: #38bdf8 !important; box-shadow: 0 0 38px rgba(56, 189, 248, 0.48), inset 0 0 35px rgba(56, 189, 248, 0.28) !important; }
  .roe-air:hover svg.clean-icon, .roe-air:hover .roe-prod-title { color: #5cd6ff !important; filter: drop-shadow(0 0 18px #38bdf8) !important; }
  .roe-navy:hover { border-color: #0088ff !important; box-shadow: 0 0 38px rgba(0, 136, 255, 0.5), inset 0 0 35px rgba(0, 136, 255, 0.3) !important; }
  .roe-navy:hover svg.clean-icon, .roe-navy:hover .roe-prod-title { color: #33a1ff !important; filter: drop-shadow(0 0 18px #0088ff) !important; }
  .roe-ad:hover { border-color: #ff7b00 !important; box-shadow: 0 0 38px rgba(255, 123, 0, 0.45), inset 0 0 35px rgba(255, 123, 0, 0.25) !important; }
  .roe-ad:hover svg.clean-icon, .roe-ad:hover .roe-prod-title { color: #ff8c1a !important; filter: drop-shadow(0 0 18px #ff7b00) !important; }
  .roe-uav:hover { border-color: #a855f7 !important; box-shadow: 0 0 38px rgba(168, 85, 247, 0.45), inset 0 0 35px rgba(168, 85, 247, 0.25) !important; }
  .roe-uav:hover svg.clean-icon, .roe-uav:hover .roe-prod-title { color: #c084fc !important; filter: drop-shadow(0 0 18px #a855f7) !important; }
  .roe-small:hover { border-color: #f43f5e !important; box-shadow: 0 0 38px rgba(244, 63, 94, 0.45), inset 0 0 35px rgba(244, 63, 94, 0.25) !important; }
  .roe-small:hover svg.clean-icon, .roe-small:hover .roe-prod-title { color: #fb7185 !important; filter: drop-shadow(0 0 18px #f43f5e) !important; }
  .roe-struct:hover { border-color: #eab308 !important; box-shadow: 0 0 38px rgba(234, 179, 8, 0.45), inset 0 0 35px rgba(234, 179, 8, 0.25) !important; }
  .roe-struct:hover svg.clean-icon, .roe-struct:hover .roe-prod-title { color: #facc15 !important; filter: drop-shadow(0 0 18px #eab308) !important; }

  .home-banner, .hero-showcase { background: linear-gradient(125deg, #0b1c33 0%, #070d17 60%, #0d223d 100%) !important; border: 1px solid #00b4ff !important; border-left: 6px solid #00b4ff !important; clip-path: polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%) !important; box-shadow: 0 0 35px rgba(0, 180, 255, 0.2), inset 0 0 50px rgba(0,0,0,0.85) !important; }
  .home-banner h1, .hero-left h1 { text-shadow: 0 0 18px rgba(0, 180, 255, 0.45); }
  .hero-sub { color: #38c8ff !important; text-shadow: 0 0 8px rgba(56, 200, 255, 0.4); }
  .btn-3d, .btn-go { background: linear-gradient(90deg, #00b4ff 0%, #0077ff 100%) !important; color: #ffffff !important; font-weight: 900 !important; letter-spacing: 1px !important; clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%) !important; border: none !important; box-shadow: 0 0 20px rgba(0, 180, 255, 0.5) !important; }
  .btn-3d:hover, .btn-go:hover { background: #5cd6ff !important; color: #050910 !important; box-shadow: 0 0 28px #00b4ff !important; }
  .ui-btn { background: #0a1626 !important; color: #e6f2ff !important; border: 1px solid #1d4e80 !important; clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%) !important; }
  .ui-btn:hover { border-color: #00b4ff !important; color: #00b4ff !important; box-shadow: 0 0 15px rgba(0, 180, 255, 0.35) !important; }
  .stat-card, .tank-card, .feature-box { background: linear-gradient(160deg, #0b1829 0%, #060d17 100%) !important; border: 1px solid #183d66 !important; border-left: 4px solid #00b4ff !important; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%) !important; transition: 0.25s !important; }
  .tank-card:hover { border-color: #00b4ff !important; box-shadow: 0 0 30px rgba(0, 180, 255, 0.35) !important; transform: translateY(-4px) !important; }
  .tank-card-tag { border-color: #00b4ff !important; color: #00b4ff !important; box-shadow: 0 0 10px rgba(0, 180, 255, 0.3); }
  .stat-val { color: #00b4ff !important; font-size: 28px !important; text-shadow: 0 0 15px rgba(0, 180, 255, 0.6); }
  .section-title { border-bottom: 1px solid #183d66 !important; position: relative !important; padding-bottom: 12px !important; }
  .section-title::after { content: ""; position: absolute; bottom: -1px; left: 0; width: 120px; height: 3px; background: #00b4ff; box-shadow: 0 0 12px #00b4ff; }
  .slider-box { display: none !important; }

  .desc-text { background: linear-gradient(135deg, rgba(0, 180, 255, 0.09) 0%, rgba(8, 16, 28, 0.95) 100%) !important; border: 1px solid rgba(0, 180, 255, 0.4) !important; border-left: 4px solid #00b4ff !important; padding: 22px 26px !important; color: #e8f4ff !important; text-shadow: 0 0 8px rgba(0, 180, 255, 0.25) !important; box-shadow: 0 0 20px rgba(0, 180, 255, 0.14) !important; clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%) !important; margin-bottom: 16px !important; font-size: 15px !important; line-height: 1.7 !important; }
  .specs-table { background: linear-gradient(180deg, #091424 0%, #050b14 100%) !important; border: 1px solid #00b4ff !important; border-left: 4px solid #00b4ff !important; box-shadow: 0 0 25px rgba(0, 180, 255, 0.22) !important; clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%) !important; }
  .specs-table tr:nth-child(even) { background: rgba(0, 180, 255, 0.04) !important; }
  .specs-table tr:hover { background: rgba(0, 180, 255, 0.14) !important; box-shadow: inset 4px 0 0 #00b4ff !important; }
  .specs-table td { border-bottom: 1px solid rgba(0, 180, 255, 0.22) !important; padding: 15px 20px !important; }
  .specs-table td:first-child { color: #8fb3d9 !important; width: 35% !important; }
  .specs-table td:last-child { color: #00b4ff !important; text-shadow: 0 0 10px rgba(0, 180, 255, 0.5) !important; font-size: 15px !important; }

  .hotspot {
    width: 22px !important; height: 22px !important; border-radius: 50% !important;
    background: #00b4ff !important; border: 2px solid #050910 !important;
    box-shadow: 0 0 15px #00b4ff, 0 0 25px #00b4ff !important;
    touch-action: manipulation !important; cursor: pointer !important;
  }
  .hotspot::after {
    content: ""; position: absolute; top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    width: 48px; height: 48px; border-radius: 50%;
    background: rgba(0, 180, 255, 0.12);
  }
  .hotspot:hover, .hotspot:focus { background: #ffffff !important; box-shadow: 0 0 22px #00b4ff !important; }
  .card { background: rgba(6, 12, 22, 0.97) !important; border: 1px solid #00b4ff !important; border-left: 4px solid #00b4ff !important; box-shadow: 0 0 25px rgba(0, 180, 255, 0.35) !important; }
  .card .title { color: #00b4ff !important; text-shadow: 0 0 8px rgba(0, 180, 255, 0.45); }

  @media (max-width: 768px), (pointer: coarse) {
    .hotspot { width: 28px !important; height: 28px !important; }
    .hotspot::after { width: 58px !important; height: 58px !important; background: rgba(0, 180, 255, 0.18) !important; }
    .hotspot .card {
      position: fixed !important; left: 50% !important; bottom: 26px !important; top: auto !important;
      transform: translateX(-50%) !important; width: 90vw !important; max-width: 380px !important;
      z-index: 300 !important; font-size: 13px !important; padding: 12px 14px !important;
    }
  }

  .struct-card {
    background: linear-gradient(160deg, #0b1829 0%, #060d17 100%);
    border: 1px solid #183d66; border-left: 5px solid #00b4ff;
    padding: 26px 30px; margin-bottom: 24px;
    clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.65);
    opacity: 0; transform: translateY(45px);
    transition: opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s, box-shadow 0.3s;
  }
  .struct-card.is-visible { opacity: 1; transform: translateY(0); }
  .struct-card:hover { border-color: #00b4ff; box-shadow: 0 0 30px rgba(0, 180, 255, 0.28); }
  .struct-badge { display: inline-block; color: #00b4ff; font-size: 12px; font-weight: 900; letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 8px; }
  .struct-card h3 { margin: 0 0 12px; font-size: 22px; color: #ffffff; text-transform: uppercase; }
  .struct-card p { margin: 0 0 14px; color: #d4e4f7; font-size: 15px; line-height: 1.65; }
  .struct-list { margin: 0 0 16px; padding-left: 20px; color: #a8c4e0; font-size: 14px; line-height: 1.7; }
  .struct-list li b { color: #ffffff; }

  .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; margin: 20px 0 40px; }
  .feature-num { color: #38c8ff !important; font-size: 12px; font-weight: 800; letter-spacing: 1.5px; margin-bottom: 6px; }
  .feature-box h3 { margin: 0 0 10px; font-size: 18px; color: #ffffff; text-transform: uppercase; }
  .feature-box p { margin: 0; color: #b8cde0; font-size: 14px; }
  footer { background: #04080e; border-top: 2px solid #00b4ff; box-shadow: 0 -5px 25px rgba(0, 180, 255, 0.18); padding: 50px 20px 30px; color: #7c97b3; font-size: 13px; margin-top: 60px; }
  .footer-grid { max-width: 1240px; margin: 0 auto 35px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 30px; }
  .footer-col h4 { color: #00b4ff; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 14px; border-bottom: 1px solid #183d66; padding-bottom: 8px; }
  .footer-col a { display: block; color: #a8c2db; text-decoration: none; margin-bottom: 8px; cursor: pointer; }
  .footer-col a:hover { color: #00b4ff; }
  .footer-bottom { max-width: 1240px; margin: 0 auto; border-top: 1px solid #112a47; padding-top: 20px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 15px; text-transform: uppercase; font-size: 12px; }
`;
document.head.appendChild(extraCss);

const hdr = document.querySelector('header');
if (hdr) {
  hdr.innerHTML = `
    <div class="nav-wrap">
      <div class="brand" onclick="showHome('all')"><span class="brand-badge">ЧПТК</span> РОСОБОРОНЧПТК</div>
      <ul class="nav-menu">
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('all')">Главная</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('land')">Сухопутные</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('air')">Авиация</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('navy')">Флот</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('ad')">ПВО</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('uav')">БПЛА</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showHome('small')">Стрелковое</a></li>
        <li class="nav-item"><a class="nav-link neon-nav-btn" onclick="showStructurePage()">Структура ВС РФ</a></li>
      </ul>
    </div>
  `;
  let ticker = document.querySelector('.neon-ticker');
  if (!ticker) {
    hdr.insertAdjacentHTML('afterend', '<div class="neon-ticker"></div>');
    ticker = document.querySelector('.neon-ticker');
  }
  ticker.innerHTML = `
    <div class="ticker-track">
      <span>⚡ РОСОБОРОНЧПТК • ПОДРАЗДЕЛЕНИЕ ЧПТК • ОТДЕЛЕНИЕ ТРАНСПОРТА И ЛОГИСТИКИ • ГРУППА ОП-16 • ИНТЕРАКТИВНЫЙ 3D-КАТАЛОГ ВООРУЖЕНИЯ И ВОЕННОЙ ТЕХНИКИ • СУХОПУТНЫЕ ВОЙСКА • ВКС • ВМФ • ПВО • БПЛА • СТРЕЛКОВОЕ ВООРУЖЕНИЕ ⚡</span>
    </div>
  `;
}

const mvScript = document.createElement('script');
mvScript.type = 'module';
mvScript.src = ['ht', 'tps://', 'ajax.googleapis', '.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js'].join('');
document.head.appendChild(mvScript);
const items = [
  { id: 't80', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-80БВМ (Обр. 2022)', model: './models/t80bvm-compressed-compressed.glb', hero: CDN_ROOT + 'img/t80-hero.png',
    short: 'Модернизированный основной боевой танк с газотурбинным двигателем ГТД-1250 мощностью 1250 л.с., многоканальным прицелом «Сосна-У» и встроенной ДЗ «Реликт».',
    fullDesc: [
      'Танк Т-80БВМ оснащён модернизированной 125-мм гладкоствольной пушкой 2А46М-4 с повышенным ресурсом ствола и усовершенствованным механизмом заряжания под современные удлинённые бронебойные подкалиберные снаряды. Многоканальный прицел наводчика «Сосна-У» с тепловизором 2-го поколения, лазерным дальномером и автоматом сопровождения цели обеспечивает обнаружение и поражение бронетехники с места и в движении днём и ночью.',
      'В машине реализована многоуровневая система защиты: 5-слойная комбинированная лобовая броня дополнена встроенной динамической защитой «Реликт» и кормовыми решётчатыми экранами. Газотурбинный двигатель ГТД-1250 обеспечивает удельную мощность 27,2 л.с./т и гарантированный пуск при морозах до -50 °C.'
    ],
    stats: [['46 т','Боевая масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость по шоссе'],['500 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '46,0 т (длина с пушкой вперёд 9556 мм, ширина с экранами 3584 мм, высота 2202 мм, клиренс 451 мм)'],
      ['Экипаж, чел.', '3 человека (командир, наводчик, механик-водитель)'],
      ['Состав брони', '5-слойная комбинированная ВЛД (бронесталь + стеклотекстолит + сталь, наклон 68°), литая башня с корундовыми ячейками и противорадиационным подбоем'],
      ['Динамическая и доп. защита', 'Встроенная ДЗ 3-го поколения «Реликт» (элементы 4С23 и 4С24 на лбу, бортах и башне) + кормовые противокумулятивные решётчатые экраны'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А46М-4 с теплозащитным кожухом (боекомплект 45 выстрелов, 28 в конвейере МЗ)'],
      ['Типы применяемых снарядов', 'БОПС 3БМ59 «Свинец-1» / 3БМ60 «Свинец-2» / «Манго», ПТУР 9М119М «Инвар» (до 5000 м), ОФС 3ОФ26, кумулятивные 3БК29М'],
      ['Прицельный комплекс и СУО', 'Многоканальный прицел «Сосна-У» (тепловизор 2-го поколения, лазерный дальномер, АСЦ) + дублирующий прицел 1Г42'],
      ['Дополнительное вооружение', '12,7-мм зенитный пулемёт НСВТ «Утёс» (300 патронов) и спаренный 7,62-мм пулемёт ПКТ (1250 патронов)'],
      ['Силовая установка и ход', 'Многотопливный газотурбинный двигатель ГТД-1250 (1250 л.с., удельная мощность 27,2 л.с./т), скорость по шоссе 70 км/ч, запас хода 500 км']
    ]
  },
  { id: 't14', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-14 «Армата»', model: CDN_ROOT + 't-14_armata_mbt__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/1646946211999955_ekm-lHoE.jpg',
    short: 'Перспективный основной боевой танк на унифицированной гусеничной платформе с необитаемой башней, изолированной бронекапсулой экипажа и КАЗ «Афганит».',
    fullDesc: [
      'Т-14 «Армата» построен по принципиально новой компоновочной схеме с полностью необитаемой дистанционно управляемой башней и размещением всего экипажа из трёх человек в изолированной многослойной бронекапсуле в носовой части корпуса. Высокоэнергетическая 125-мм гладкоствольная пушка 2А82-1М превосходит зарубежные аналоги по дульной энергии.',
      'Многоуровневая защита включает комплекс активной защиты «Афганит» с радиолокаторами с АФАР, перехватывающий даже бронебойные подкалиберные снаряды, и динамическую защиту нового поколения «Малахит».'
    ],
    stats: [['55 т','Боевая масса'],['3 чел.','Экипаж в капсуле'],['80 км/ч','Макс. скорость'],['500 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '55,0 т (длина с пушкой вперёд 10 800 мм, ширина 3500 мм, высота по крыше башни 3300 мм)'],
      ['Экипаж и компоновка', '3 человека, размещены в изолированной многослойной бронекапсуле в носовой части корпуса'],
      ['Состав брони', 'Композитная многослойная броня (высокотвёрдая бронесталь + керамика + высокомодульный полиэтилен) + противоосколочный подбой'],
      ['Активная и динамическая защита', 'КАЗ «Афганит» (4 РЛС с АФАР, ИК-пеленгаторы, мортирки перехвата БОПС и ПТУР) + встроенная модульная ДЗ «Малахит»'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А82-1М (боекомплект 45 выстрелов, 32 в изолированном автомате заряжания)'],
      ['Типы применяемых снарядов', 'Удлинённые БОПС «Вакуум-1» и «Вакуум-2», управляемые ракеты 3УБК21 «Спринтер», ОФС с программируемым подрывом «Тельник»'],
      ['Силовая установка и ход', 'Х-образный 12-цилиндровый турбодизель 12Н360 мощностью 1500 л.с. (удельная мощность 27,3 л.с./т), скорость до 80 км/ч, запас хода 500 км']
    ]
  },
  { id: 't90m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90М «Прорыв»', model: CDN_ROOT + 't-90m_-_russia.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('images (4).jpg'),
    short: 'Глубоко модернизированный ОБТ с новым башенным модулем, 125-мм пушкой 2А46М-5, цифровой СУО «Калина» и всеракурсной защитой «Реликт».',
    fullDesc: [
      'Танк Т-90М «Прорыв» получил принципиально новую сварную башню с вынесенным в кормовую нишу изолированным боекомплектом, что радикально повысило живучесть экипажа. Автоматизированная система управления огнём «Калина» объединяет панорамный прицел командира и тепловизионный прицел наводчика в единый цифровой контур.',
      'Огневая мощь обеспечивается 125-мм пушкой 2А46М-5 повышенной точности и дистанционно управляемой пулемётной установкой «Корд-МТ» на крыше башни. Форсированный дизель В-92С2Ф мощностью 1130 л.с. обеспечивает высокую подвижность.'
    ],
    stats: [['48 т','Боевая масса'],['3 чел.','Экипаж'],['70 км/ч','Макс. скорость'],['550 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '48,0 т (длина с пушкой вперёд 9530 мм, ширина 3780 мм, высота 2225 мм, клиренс 450 мм)'],
      ['Экипаж, чел.', '3 человека (командир, наводчик, механик-водитель)'],
      ['Состав брони', 'Многослойная комбинированная лобовая броня корпуса и сварной башни с отражающими листами + внутренний арамидный противоосколочный подбой'],
      ['Динамическая и доп. защита', 'Всеракурсная модульная ДЗ «Реликт» (лоб, борта, крыша башни) + бортовые бронеэкраны и противокумулятивные решётки МТО'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А46М-5 с датчиком изгиба ствола (боекомплект 40 выстрелов: 22 в АЗ + 10 в кормовой нише + 8 в корпусе)'],
      ['Типы применяемых снарядов', 'БОПС «Свинец-1» / «Свинец-2» / «Манго», ПТУР 9М119М1 «Инвар-М», ОФС с управляемым подрывом «Тельник», КС 3БК29М'],
      ['Система управления огнём', 'Цифровая СУО «Калина» с панорамным тепловизионным прицелом командира ПНК, прицелом наводчика «Сосна-У» и АСЦ'],
      ['Силовая установка и ход', 'Форсированный V-образный дизель В-92С2Ф (1130 л.с.) + автономный энергоагрегат, скорость по шоссе 70 км/ч, запас хода 550 км']
    ]
  },
  { id: 't90arena', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90М (КАЗ «Арена-М»)', model: CDN_ROOT + 't-90m_arena-m_mbt__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/fDd_pyBdEOFsLHYzq5f47INjZMr2yOMbaGsQmVt4btHdbgKQ-ziUjDCp-aJ8xhzHO5Fkqtv6TyIvbbqtU1yCyig3_PWGDw.jpg',
    short: 'Модификация танка Т-90М, оснащённая комплексом активной защиты «Арена-М» для автоматического перехвата подлетающих ПТУР и гранат РПГ.',
    fullDesc: [
      'Т-90М с комплексом активной защиты «Арена-М» сочетает все преимущества платформы «Прорыв» с круговой противоракетной защитой ближнего рубежа. Многофункциональные радиолокационные станции с высокой помехозащищённостью непрерывно сканируют пространство вокруг танка.',
      'При обнаружении противотанковой управляемой ракеты или реактивной гранаты бортовой вычислитель за доли секунды отстреливает защитный боеприпас из шахт по периметру башни, уничтожая цель направленным потоком осколков на безопасном расстоянии от брони.'
    ],
    stats: [['48,5 т','Боевая масса'],['3 чел.','Экипаж'],['70 км/ч','Скорость'],['360°','Сектор КАЗ «Арена-М»']],
    specs: [
      ['Боевая масса и габариты', '48,5 т (экипаж 3 человека, длина с пушкой вперёд 9530 мм, ширина 3780 мм)'],
      ['Комплекс активной защиты', 'КАЗ «Арена-М» (многофункциональные РЛС обнаружения + шахты с отстреливаемыми защитными боеприпасами направленного действия)'],
      ['Динамическая защита и броня', 'Многослойная комбинированная броня + всеракурсная встроенная ДЗ 3-го поколения «Реликт» + решётчатые экраны'],
      ['Основное вооружение и БК', '125-мм гладкоствольная пушка 2А46М-5 (40 выстрелов) + ДПУ 12,7-мм «Корд-МТ» + спаренный 7,62-мм ПКТМ'],
      ['Силовая установка и ход', 'Турбодизель В-92С2Ф мощностью 1130 л.с., автоматическая КП, скорость по шоссе 70 км/ч, запас хода 550 км']
    ]
  },
  { id: 't90am', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90А «Владимир»', model: CDN_ROOT + 'uralvagonzavod_t-90am_main_battle_tank.glb', hero: CDN_ROOT + 'img/600px-T-90A_12april_Alabino_01.jpg',
    short: 'Основной боевой танк с комплексом оптико-электронного подавления «Штора-1», сварной башней, 125-мм пушкой 2А46М-5 и дизелем В-92С2 мощностью 1000 л.с.',
    fullDesc: [
      'Т-90А «Владимир» — серийный российский основной боевой танк, оснащённый новой сварной башней повышенной снарядостойкости, модернизированной 125-мм гладкоствольной пушкой 2А46М-5 и тепловизионным прицелом наводчика «Эсса». Характерной особенностью облика танка являются два инфракрасных прожектора комплекса оптико-электронного подавления «Штора-1» по бокам от пушки.',
      'Броневая защита включает многослойную комбинированную лобовую броню корпуса и башни, усиленную встроенной динамической защитой «Контакт-5», а дизель В-92С2 мощностью 1000 л.с. обеспечивает уверенную проходимость.'
    ],
    stats: [['46,5 т','Боевая масса'],['3 чел.','Экипаж'],['65 км/ч','Скорость'],['550 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '46,5 т (длина с пушкой вперёд 9530 мм, ширина 3780 мм, высота 2225 мм, клиренс 450 мм)'],
      ['Экипаж, чел.', '3 человека (командир, наводчик, механик-водитель)'],
      ['Динамическая и активная защита', 'Встроенная ДЗ «Контакт-5» + комплекс оптико-электронного подавления ТШУ-1-7 «Штора-1» (2 ИК-прожектора ОТШУ-1-7)'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А46М-5 (боекомплект 42 выстрела, 22 в автомате заряжания)'],
      ['Прицельный комплекс', 'Тепловизионный прицел наводчика «Эсса» + дневной прицел 1Г46 + панорамный прицел командира ПНК-4С'],
      ['Силовая установка и ход', 'V-образный 12-цилиндровый турбодизель В-92С2 мощностью 1000 л.с., скорость по шоссе 65 км/ч, запас хода 550 км']
    ]
  },
  { id: 't90s', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-90С', model: CDN_ROOT + 't-90s_mbt__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/1689100613_t-90.jpg',
    short: 'Экспортная модификация основного боевого танка Т-90 с усиленным кондиционированием, тепловизором «Эсса» и динамической защитой «Контакт-5».',
    fullDesc: [
      'Т-90С — экспортная модификация основного боевого танка Т-90, адаптированная для эксплуатации в странах с жарким пустынным и тропическим климатом. Оснащена системой кондиционирования боевого отделения, модернизированной системой охлаждения двигателя и тепловизионным прицелом «Эсса».',
      '125-мм гладкоствольная пушка 2А46М и комплекс управляемого вооружения «Рефлекс» позволяют поражать цели на дистанции до 5000 метров в любое время суток.'
    ],
    stats: [['46,5 т','Боевая масса'],['3 чел.','Экипаж'],['60 км/ч','Макс. скорость'],['550 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '46,5 т (экипаж 3 человека, длина с пушкой вперёд 9530 мм, ширина 3780 мм)'],
      ['Защита и бронирование', 'Многослойная комбинированная броня + встроенная ДЗ «Контакт-5» + система постановки аэрозольных завес «Туча»'],
      ['Основное вооружение и БК', '125-мм гладкоствольная пушка 2А46М (42 выстрела) + 12,7-мм зенитный пулемёт НСВТ + 7,62-мм ПКТ'],
      ['Силовая установка и ход', 'Многотопливный турбодизель В-92С2 мощностью 1000 л.с., скорость по шоссе 60 км/ч, запас хода 550 км']
    ]
  },
  { id: 't72b3m', cat: 'land', tag: 'ОБТ • 3D', name: 'Т-72Б3М', model: CDN_ROOT + 't-72b3m_mbt__russian_army_warno_mod-compressed.glb', hero: CDN_ROOT + 'img/what-do-you-think-of-the-look-of-the-t-72b3m-v0-dnpzmz7jltde1.webp',
    short: 'Модернизированный Т-72Б с двигателем мощностью 1130 л.с., многоканальным прицелом «Сосна-У» и всеракурсной динамической защитой «Реликт».',
    fullDesc: [
      'Т-72Б3М оснащён усовершенствованной 125-мм пушкой 2А46М-5 с доработанным автоматом заряжания и многоканальным прицелом наводчика «Сосна-У» с независимой стабилизацией поля зрения и тепловизионным каналом.',
      'Подвижность танка существенно повышена благодаря установке дизеля В-92С2Ф мощностью 1130 л.с. и автоматической трансмиссии, а борта корпуса и корма башни прикрыты модулями динамической защиты «Реликт».'
    ],
    stats: [['46 т','Боевая масса'],['3 чел.','Экипаж'],['65 км/ч','Скорость'],['500 км','Запас хода']],
    specs: [
      ['Боевая масса и габариты', '46,0 т (длина с пушкой вперёд 9530 мм, ширина 3590 мм, высота 2226 мм)'],
      ['Динамическая и доп. защита', 'Встроенная ДЗ «Реликт» на корпусе, бортах и башне + кормовые решётчатые экраны + защита крыши башни'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А46М-5 (боекомплект 45 выстрелов, 22 в карусели автомата заряжания)'],
      ['Прицельный комплекс', 'Многоканальный прицел «Сосна-У» с тепловизором, лазерным дальномером и АСЦ + цифровой баллистический вычислитель'],
      ['Силовая установка и ход', 'Многотопливный дизель В-92С2Ф (1130 л.с.) с автоматической КП, скорость по шоссе 65 км/ч, запас хода 500 км']
    ]
  },
  { id: 'bmpt', cat: 'land', tag: 'БМПТ • 3D', name: 'БМПТ «Терминатор»', model: CDN_ROOT + 'bmpt_terminator__russian_army_warno_mod-compressed.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('BMPT_at_Engineering_Technologies_2012_(3).jpg'),
    short: 'Боевая машина поддержки танков на танковом шасси с двумя 30-мм пушками 2А42, 4 ПТУР «Атака-Т» и двумя гранатомётами АГС-17Д.',
    fullDesc: [
      'БМПТ «Терминатор» предназначена для действия в составе танковых формирований и уничтожения танкоопасных средств противника — расчётов ПТРК, гранатомётчиков, бронетехники и низколетящих вертолётов.',
      'Многоканальный комплекс вооружения позволяет одновременно обстреливать до трёх различных целей: две спаренные 30-мм пушки 2А42, 4 сверхзвуковых ПТУР «Атака-Т» и два курсовых 30-мм автоматических гранатомёта АГС-17Д в надгусеничных полках.'
    ],
    stats: [['48 т','Боевая масса'],['5 чел.','Экипаж'],['2 × 30 мм','Пушки 2А42'],['4 ПТУР','Ракеты «Атака-Т»']],
    specs: [
      ['Боевая масса и экипаж', '48,0 т (экипаж 5 человек: командир, наводчик, механик-водитель и два оператора курсовых гранатомётов)'],
      ['Состав брони и защиты', 'Танковая противоснарядная броня + встроенная ДЗ «Реликт» по периметру корпуса и бортов + кормовые решётчатые экраны'],
      ['Основное вооружение и БК', '2 × 30-мм автоматические пушки 2А42 (850 снарядов) + 4 ПТУР 9М120-1 «Атака-Т» (дальность до 6000 м)'],
      ['Дополнительное вооружение', '2 × 30-мм автоматических гранатомёта АГС-17Д (600 гранат) + спаренный 7,62-мм пулемёт ПКТМ (2000 патр.)'],
      ['Силовая установка и ход', 'Многотопливный турбодизель В-92С2 мощностью 1000 л.с., скорость по шоссе 65 км/ч, запас хода 550 км']
    ]
  },
  { id: 'sprut', cat: 'land', tag: 'ВДВ • 3D', name: '2С25М «Спрут-СДМ1»', model: CDN_ROOT + 'sprut-sdm_1_tank_no_material.glb', hero: CDN_ROOT + 'img/2222577_original.jpg',
    short: 'Авиадесантируемая плавающая самоходная противотанковая пушка калибра 125 мм для Воздушно-десантных войск и морской пехоты.',
    fullDesc: [
      '2С25М «Спрут-СДМ1» — единственная в мире лёгкая авиадесантируемая плавающая боевая машина, обладающая огневой мощью полноценного основного боевого танка. Оснащена 125-мм гладкоствольной пушкой 2А75М с автоматом заряжания и цифровой СУО «Калина».',
      'Машина способна десантироваться парашютным способом с экипажем внутри из самолётов Ил-76, форсировать водные преграды на плаву со скоростью до 10 км/ч и вести огонь на плаву при волнении моря до 3 баллов.'
    ],
    stats: [['18 т','Боевая масса'],['125 мм','Пушка 2А75М'],['70 км/ч','Скорость по шоссе'],['10 км/ч','Скорость на плаву']],
    specs: [
      ['Боевая масса и экипаж', '18,0 т (экипаж 3 человека; парашютное десантирование на системах ПБС из самолётов Ил-76)'],
      ['Основное орудие и БК', '125-мм гладкоствольная пушка 2А75М (боекомплект 40 выстрелов, 22 в автомате заряжания)'],
      ['Типы применяемых снарядов', 'Все типы танковых 125-мм снарядов: БОПС «Свинец-1/2», «Манго», ПТУР «Инвар-М», ОФС 3ОФ26'],
      ['Дополнительное вооружение', 'Дистанционно управляемый пулемётный модуль 7,62-мм ПКТМ на крыше башни + спаренный 7,62-мм ПКТМ'],
      ['Силовая установка и ход', 'Дизель УТД-29 мощностью 500 л.с., гидропневматическая подвеска с изменяемым клиренсом, скорость 70 км/ч / на плаву 10 км/ч']
    ]
  },
  { id: 'bmp3k', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3 (ДЗ «Кактус»)', model: CDN_ROOT + 'bmp-3_kaktus_era__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/ppnwa33h2je61.jpg',
    short: 'Боевая машина пехоты с комплексом динамической защиты «Кактус» и мощным блоком вооружения из 100-мм орудия и 30-мм автопушки.',
    fullDesc: [
      'БМП-3 оснащена уникальным комплексом вооружения в двухместной башне: 100-мм орудием — пусковой установкой 2А70, спаренной 30-мм автоматической пушкой 2А72 и тремя 7,62-мм пулемётами ПКТ. Это позволяет уничтожать танки управляемыми ракетами «Аркан» и подавлять живую силу ОФС.',
      'В данной модификации алюминиевый бронекорпус дополнительно усилен навесными блоками динамической защиты «Кактус».'
    ],
    stats: [['20,5 т','Боевая масса'],['3+7 чел.','Экипаж / Десант'],['70 км/ч','Скорость по шоссе'],['600 км','Запас хода']],
    specs: [
      ['Боевая масса и вместимость', '20,5 т (экипаж 3 человека + 7 десантников в кормовом отделении и 2 места в носовой части)'],
      ['Состав брони и ДЗ', 'Высокопрочный алюминиевый бронесплав АБТ-102 + разнесённая стальная лобовая броня + навесная ДЗ «Кактус»'],
      ['Основное вооружение и БК', '100-мм нарезное орудие 2А70 (40 выстрелов, 22 в АЗ) + спаренная 30-мм автопушка 2А72 (500 снарядов)'],
      ['Типы применяемых боеприпасов', 'ПТУР 9М117М1 «Аркан» (8 ракет, дальность до 5500 м), 100-мм ОФС 3УОФ19, 30-мм БТ и ОФЗ'],
      ['Двигатель и ход на плаву', 'Дизель УТД-29 (500 л.с.), скорость по шоссе 70 км/ч, на плаву на водомётах 10 км/ч']
    ]
  },
  { id: 'bmp3f', cat: 'land', tag: 'БМП • 3D', name: 'БМП-3Ф (Морская)', model: CDN_ROOT + 'bmp-3f_-_russia.glb', hero: CDN_ROOT + 'img/bmp3.jpg',
    short: 'Специализированная боевая машина морской пехоты с повышенной остойчивостью, водоотражательным щитком и запасом плавучести.',
    fullDesc: [
      'БМП-3Ф разработана специально для подразделений морской пехоты и действий в прибрежной зоне. Конструкция отличается увеличенным запасом плавучести, телескопической воздухозаборной трубой и усовершенствованным водоотражательным щитком.',
      'Машина способна вести прицельный огонь из 100-мм и 30-мм орудий непосредственно на плаву и совершать длительные морские переходы в течение 7 часов.'
    ],
    stats: [['18,7 т','Боевая масса'],['3+7 чел.','Экипаж / Десант'],['70 км/ч','Скорость на суше'],['10 км/ч','Скорость на плаву']],
    specs: [
      ['Боевая масса и вместимость', '18,7 т (экипаж 3 человека + 7 десантников морской пехоты)'],
      ['Состав брони и морская защита', 'Коррозионностойкий алюминиевый сплав АБТ-102 + увеличенный водоотражательный щиток и труба ОПВТ'],
      ['Основное вооружение и БК', '100-мм орудие 2А70 (40 выстрелов) + 30-мм пушка 2А72 (500 снарядов) + 3 × 7,62-мм ПКТ (6000 патронов)'],
      ['Силовая установка и ход', 'Многотопливный дизель УТД-29 (500 л.с.), два водомётных движителя, скорость по шоссе 70 км/ч, на плаву 10 км/ч']
    ]
  },
  { id: 'rakushka', cat: 'land', tag: 'ВДВ • 3D', name: 'БТР-МДМ «Ракушка»', model: CDN_ROOT + encodeURIComponent('bmd-4-based_rakushka_with_textures.-сбалансированный-compressed-максимум-compressed.glb'), hero: CDN_ROOT + 'img/5398752_original.jpg',
    short: 'Авиадесантируемый плавающий бронетранспортёр ВДВ на базе БМД-4М для перевозки до 13 десантников, боеприпасов и раненых.',
    fullDesc: [
      'БТР-МДМ «Ракушка» — новейший многоцелевой десантный бронетранспортёр Воздушно-десантных войск, унифицированный по ходовой части и силовой установке с боевой машиной десанта БМД-4М. Увеличенный объём бронекорпуса позволяет разместить до 13 десантников в полной экипировке.',
      'Машина десантируется парашютным способом из самолётов военно-транспортной авиации, форсирует водные преграды на плаву и вооружена двумя 7,62-мм пулемётами ПКТМ.'
    ],
    stats: [['13,2 т','Боевая масса'],['2+13 чел.','Экипаж / Десант'],['70 км/ч','Скорость по шоссе'],['10 км/ч','Скорость на плаву']],
    specs: [
      ['Боевая масса и вместимость', '13,2 т (экипаж 2 человека + до 13 десантников или 2 тонны груза; парашютное десантирование)'],
      ['Состав брони', 'Противопульный и противоосколочный корпус из броневого алюминиевого сплава с кевларовым подбоем'],
      ['Вооружение и БК', '2 × 7,62-мм пулемёта ПКТМ (на турели и в курсовой установке корпуса, боекомплект 4000 патронов)'],
      ['Силовая установка и подвеска', 'Дизель 2В-06-2 мощностью 450 л.с., гидропневматическая подвеска с изменяемым клиренсом, водомётные движители']
    ]
  }
  ,
  { id: 'koalitsiya', cat: 'land', tag: 'САУ • 3D', name: 'САУ 2С35 «Коалиция-СВ»', model: CDN_ROOT + '2s35_koalitsiya-sv.glb', hero: CDN_ROOT + 'img/k1212.jpg',
    short: 'Новейшая 152-мм самоходная артиллерийская установка с необитаемой башней, изолированной бронекапсулой экипажа и темпом огня до 16 выстр./мин.',
    fullDesc: [
      '2С35 «Коалиция-СВ» — перспективная межвидовая 152-мм самоходная артиллерийская установка с полностью автоматизированным боевым отделением в необитаемой башне и размещением экипажа в изолированной бронекапсуле корпуса.',
      'Сверхдлинная 152-мм гаубица 2А88 с микроволновой системой воспламенения зарядов обеспечивает дальность стрельбы управляемыми и активно-реактивными снарядами до 70 км и позволяет вести огонь в режиме «шквал огня».'
    ],
    stats: [['48 т','Боевая масса'],['152 мм','Гаубица 2А88'],['до 70 км','Дальность огня'],['до 16 выстр/м','Скорострельность']],
    specs: [
      ['Боевая масса и экипаж', '48,0 т (экипаж 3 человека в изолированной носовой бронекапсуле)'],
      ['Основное орудие и БК', '152-мм гаубица 2А88 (боекомплект 70 выстрелов, полностью автоматизированное заряжание на любых углах)'],
      ['Типы применяемых снарядов', 'Управляемые снаряды «Краснополь-Д», активно-реактивные и осколочно-фугасные снаряды дальностью до 70 км'],
      ['Дополнительное вооружение', 'Дистанционно управляемый боевой модуль «Корд» калибра 12,7 мм на крыше башни'],
      ['Силовая установка и ход', 'Многотопливный дизель В-92С2Ф мощностью 1000 л.с., скорость по шоссе 65 км/ч, запас хода 500 км']
    ]
  },
  { id: 'khosta', cat: 'land', tag: 'САО • 3D', name: 'САО 2С34 «Хоста»', model: CDN_ROOT + '2s34_khosta_spm__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/images.jpg',
    short: '120-мм самоходное артиллерийское орудие, сочетающее свойства пушки, гаубицы и миномёта на бронированном гусеничном шасси.',
    fullDesc: [
      '2С34 «Хоста» — 120-мм самоходное артиллерийское орудие, созданное на базе САУ 2С1 «Гвоздика» с установкой нарезного полуавтоматического орудия 2А80-1, объединяющего возможности гаубицы и миномёта.',
      'Орудие способно вести огонь как 120-мм осколочно-фугасными и управляемыми снарядами «Китолов-2М», так и любыми 120-мм миномётными минами на дальность до 14 км, а также преодолевать водные преграды на плаву.'
    ],
    stats: [['16 т','Боевая масса'],['120 мм','Орудие 2А80-1'],['до 14 км','Дальность огня'],['60 км/ч','Скорость по шоссе']],
    specs: [
      ['Боевая масса и экипаж', '16,0 т (экипаж 4 человека; плавающее бронированное гусеничное шасси)'],
      ['Основное орудие и БК', '120-мм нарезное орудие 2А80-1 (боекомплект 40 выстрелов, углы возвышения от -2° до +80°)'],
      ['Типы применяемых боеприпасов', '120-мм снаряды 3ОФ49, управляемые снаряды «Китолов-2М» с лазерным наведением и все типы 120-мм мин'],
      ['Силовая установка и ход', 'Дизельный двигатель ЯМЗ-238Н мощностью 300 л.с., скорость по шоссе 60 км/ч, на плаву 4,5 км/ч']
    ]
  },
  { id: 'bereg', cat: 'land', tag: 'БЕРЕГ • 3D', name: 'Береговой комплекс А-222 «Берег»', model: CDN_ROOT + 'a-222_bereg_self-propelled_artillery.glb', hero: CDN_ROOT + 'img/00119595_0.jpg',
    short: '130-мм береговой самоходный артиллерийский комплекс на шасси МАЗ-543М для поражения скоростных надводных кораблей и десантных катеров.',
    fullDesc: [
      'А-222 «Берег» — единственный в мире 130-мм береговой самоходный артиллерийский комплекс, предназначенный для обороны побережья от скоростных надводных кораблей, десантных катеров и наземных целей.',
      'Артиллерийская установка размещена на четырёхосном шасси повышенной проходимости МАЗ-543М и управляется центральным постом с радиолокационной и оптико-электронной станцией обнаружения целей на дистанции до 35 км.'
    ],
    stats: [['43,7 т','Боевая масса'],['130 мм','Корабельная пушка'],['до 23 км','Дальность стрельбы'],['12 выстр/м','Скорострельность']],
    specs: [
      ['Боевая масса и расчёт', '43,7 т (расчёт артиллерийской установки 8 человек; шасси МАЗ-543М 8×8)'],
      ['Основное орудие и БК', '130-мм нарезная полуавтоматическая пушка (боекомплект 40 унитарных выстрелов, темп до 12 выстр./мин)'],
      ['Поражаемые цели и дальность', 'Надводные цели со скоростью до 100 узлов на дальности до 23 км (обнаружение РЛС на дистанции до 35 км)'],
      ['Силовая установка и ход', 'Дизель Д12А-525А мощностью 525 л.с., колёсная формула 8×8, скорость по шоссе 60 км/ч']
    ]
  },
  { id: 'tos1a', cat: 'land', tag: 'РСЗО • 3D', name: 'ТОС-1А «Солнцепёк»', model: CDN_ROOT + 'tos-1a_solntsepyok__russian_army_warno_mod-compressed.glb', hero: CDN_ROOT + 'img/soln_mod.jpg',
    short: 'Тяжёлая огнемётная система залпового огня калибра 220 мм на шасси танка Т-72 для поражения укреплений термобарическими ракетами.',
    fullDesc: [
      'Тяжёлая огнемётная система ТОС-1А «Солнцепёк» предназначена для огневой поддержки пехоты и танков, вывода из строя бронетехники и разрушения долговременных укреплений. Пакет из 24 направляющих калибра 220 мм размещён на бронированном шасси танка Т-72.',
      'Применение неуправляемых реактивных снарядов с термобарической боевой частью создаёт на площади до 40 000 м² зону избыточного давления и высокой температуры.'
    ],
    stats: [['44,3 т','Боевая масса'],['3 чел.','Экипаж'],['24 шт.','Направляющих'],['до 6 км','Дальность стрельбы']],
    specs: [
      ['Боевая масса и габариты', '44,3 т (длина 7240 мм, ширина 3580 мм, высота 3070 мм, экипаж 3 человека)'],
      ['Калибр и боекомплект', '220 мм, 24 трубчатые направляющие (3 ряда по 8 стволов) на поворотной платформе'],
      ['Типы применяемых снарядов', 'Реактивные снаряды МО.1.01.04М и ТБС-М3 с термобарической и зажигательной БЧ (дальность до 6–10 км)'],
      ['Силовая установка и ход', 'V-образный 12-цилиндровый дизель В-84МС мощностью 840 л.с., скорость по шоссе 60 км/ч, запас хода 550 км']
    ]
  },
  { id: 'uragan', cat: 'land', tag: 'РСЗО • 3D', name: 'РСЗО 9К57 «Ураган» (БМ-27)', model: CDN_ROOT + 'bm-27_uragan.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent("165th_Artillery_Brigade's_9K57_Uragan_MLRS_04.jpg"),
    short: 'Реактивная система залпового огня калибра 220 мм с 16 направляющими на четырёхосном шасси ЗИЛ-135ЛМ для поражения целей на дальности до 35 км.',
    fullDesc: [
      'РСЗО 9К57 «Ураган» — реактивная система залпового огня калибра 220 мм, предназначенная для поражения живой силы, легкобронированной техники, артиллерийских батарей и командных пунктов на удалении до 35 км.',
      'Пакет из 16 трубчатых направляющих смонтирован на специальном четырёхосном шасси высокой проходимости ЗИЛ-135ЛМ с двумя карбюраторными двигателями и раздельным приводом бортов.'
    ],
    stats: [['20 т','Боевая масса'],['220 мм','Калибр реактивных снарядов'],['16 шт.','Направляющих'],['до 35 км','Дальность залпа']],
    specs: [
      ['Боевая масса и расчёт', '20,0 т (боевой расчёт 4 человека, время полного залпа 16 снарядами — 20 секунд)'],
      ['Калибр и боекомплект', '220 мм, 16 трубчатых направляющих; площадь сплошного поражения одним залпом до 426 000 м²'],
      ['Типы применяемых снарядов', 'Осколочно-фугасные 9М27Ф, кассетные с осколочными элементами 9М27К, противотанковые и противопехотные мины'],
      ['Базовое шасси и ход', 'Четырёхосное шасси ЗИЛ-135ЛМ (8×8, 2 двигателя по 180 л.с.), скорость по шоссе 65 км/ч, запас хода 570 км']
    ]
  },
  { id: 'iskander', cat: 'land', tag: 'ОТРК • 3D', name: 'ОТРК 9К720 «Искандер-М»', model: CDN_ROOT + 'iskander-m_tel__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/otrk_iskanderm-n6k4rzkn-1511108036.jpeg',
    short: 'Оперативно-тактический ракетный комплекс с двумя квазибаллистическими ракетами, способными преодолевать любую современную ПРО на дальности до 500 км.',
    fullDesc: [
      '9К720 «Искандер-М» — высокоточный оперативно-тактический ракетный комплекс, предназначенный для уничтожения систем ПВО и ПРО, аэродромов, командных пунктов и критически важных объектов инфраструктуры в глубине обороны противника.',
      'Каждая самоходная пусковая установка 9П78-1 на шасси МЗКТ-7930 несет две ракеты (9М723 или крылатые 9М728), совершающие интенсивное противозенитное маневрирование с перегрузками до 30G и отстрелом ложных целей.'
    ],
    stats: [['42 т','Боевая масса'],['2 ракеты','На одной СПУ'],['до 500 км','Дальность пуска'],['до 2100 м/с','Скорость ракеты']],
    specs: [
      ['Боевая масса и расчёт', '42,0 т (боевой расчёт 3 человека; самоходная пусковая установка 9П78-1 на шасси МЗКТ-7930)'],
      ['Боекомплект и типы ракет', '2 ракеты на СПУ: квазибаллистические 9М723 (с системой РЭБ и ложными целями) или крылатые 9М728 (Р-500)'],
      ['Боевая часть и точность', 'Масса БЧ 480 кг (осколочно-фугасная, кассетная, проникающая бетонобойная); круговое вероятное отклонение 5–7 м'],
      ['Дальность и траектория', 'Дальность поражения от 50 до 500 км, высота полёта до 50 км, маневрирование с перегрузками 20–30G'],
      ['Базовое шасси и ход', 'Четырёхосное полноприводное шасси МЗКТ-7930 (8×8, дизель ЯМЗ-846 мощностью 500 л.с.), скорость 70 км/ч']
    ]
  },
  { id: 'btr82at', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ', model: CDN_ROOT + 'btr-82at_apc__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/btr-82a.jpg',
    short: 'Модернизированный бронетранспортёр с 30-мм автоматической пушкой 2А72, комбинированным тепловизионным прицелом и усиленной защитой.',
    fullDesc: [
      'БТР-82АТ представляет собой современную модернизацию колёсного бронетранспортёра с установкой двухплоскостного стабилизатора вооружения и комбинированного прицела с тепловизионным каналом и лазерным дальномером.',
      'Корпус оснащён противоосколочным подбоем из кевлара, улучшенной противоминной защитой днища и комплектом навесных бронеэкранов.'
    ],
    stats: [['16 т','Боевая масса'],['3+7 чел.','Экипаж / Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']],
    specs: [
      ['Боевая масса и вместимость', '16,0 т (экипаж 3 человека + 7 десантников, длина 7580 мм, ширина 2985 мм, высота 2725 мм)'],
      ['Состав брони', 'Катаная стальная броня + внутренний арамидный подбой + навесные стальные бронеэкраны'],
      ['Основное вооружение и БК', '30-мм автоматическая пушка 2А72 (300 снарядов) + спаренный 7,62-мм пулемёт ПКТМ (2000 патронов)'],
      ['Силовая установка и шасси', 'Турбодизель КамАЗ-740.14-300 (300 л.с.), колёсная формула 8×8, водомётный движитель (до 9 км/ч)']
    ]
  },
  { id: 'btr82cage', cat: 'land', tag: 'БТР • 3D', name: 'БТР-82АТ (Решётчатые экраны)', model: CDN_ROOT + 'btr-82at_cage_armour__russian_army_warno.glb', hero: CDN_ROOT + 'img/23314967_original.jpg',
    short: 'Модификация БТР-82АТ, оснащённая комплектом противокумулятивных решётчатых экранов и дополнительной бронезащитой.',
    fullDesc: [
      'Данная модификация БТР-82АТ оборудована заводским комплектом навесных противокумулятивных решётчатых экранов и дополнительных стальных бронелистов, защищающих бортовые проекции, башню и МТО от гранат РПГ.',
      'При сохранении высокой подвижности на колёсном шасси 8×8 машина получила повышенную выживаемость в условиях городских боёв.'
    ],
    stats: [['16,5 т','Боевая масса'],['3+7 чел.','Экипаж / Десант'],['80 км/ч','Скорость'],['600 км','Запас хода']],
    specs: [
      ['Боевая масса и вместимость', '16,5 т (экипаж 3 человека + 7 десантников)'],
      ['Состав брони и решётки', 'Сварной стальной бронекорпус + кевларовый подбой + навесные бронеплиты и решётчатые экраны'],
      ['Основное вооружение и БК', '30-мм автоматическая пушка 2А72 (300 снарядов) + спаренный 7,62-мм ПКТМ (2000 патронов)'],
      ['Двигатель и подвижность', 'Дизель КамАЗ-740.14-300 (300 л.с.), формула 8×8, скорость по шоссе 80 км/ч, запас хода 600 км']
    ]
  },
  { id: 'brdm2', cat: 'land', tag: 'РАЗВ • 3D', name: 'БРДМ-2', model: CDN_ROOT + 'brdm-2_scout_car__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('BRDM-2_(1964)_owned_by_James_Stewart_pic8.jpg'),
    short: 'Бронированная разведывательно-дозорная машина высокой проходимости с дополнительными опускаемыми колёсами и водомётным движителем.',
    fullDesc: [
      'БРДМ-2 — классическая бронированная разведывательно-дозорная машина с уникальной ходовой частью: помимо четырёх основных ведущих колёс, в средней части корпуса установлены четыре дополнительных выдвижных колеса с цепным приводом для преодоления широких окопов и траншей.',
      'Герметичный бронекорпус и водомётный движитель позволяют машине уверенно форсировать водные преграды на плаву со скоростью до 10 км/ч.'
    ],
    stats: [['7 т','Боевая масса'],['4 чел.','Экипаж'],['100 км/ч','Скорость по шоссе'],['10 км/ч','Скорость на плаву']],
    specs: [
      ['Боевая масса и экипаж', '7,0 т (экипаж 4 человека: командир, водитель, стрелок и разведчик-наблюдатель)'],
      ['Вооружение и БК', '14,5-мм крупнокалиберный пулемёт КПВТ (500 патр.) + спаренный 7,62-мм пулемёт ПКТ (2000 патр.) в башне БПУ-1'],
      ['Силовая установка и ход', 'Карбюраторный двигатель ГАЗ-41 (140 л.с.), формула 4×4 + 4 выдвижных катка, водомётный движитель, запас хода 750 км']
    ]
  },
  { id: 'mtlbm', cat: 'land', tag: 'МТ-ЛБ • 3D', name: 'МТ-ЛБМ (12,7-мм «Корд»)', model: CDN_ROOT + 'mt-lbm_kord__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/Medic_MT-LB_-_TankBiathlon2013-36.jpg',
    short: 'Многоцелевой лёгкий бронированный транспортёр-тягач высокой проходимости с турельной установкой 12,7-мм пулемёта «Корд».',
    fullDesc: [
      'МТ-ЛБМ — модернизированный многоцелевой лёгкий бронированный транспортёр-тягач, обладающий выдающейся проходимостью по глубокому снегу, болотам и бездорожью благодаря низкому удельному давлению на грунт (0,46 кг/см²).',
      'Оснащён турелью с 12,7-мм крупнокалиберным пулемётом «Корд» с бронещитком и способен перевозить до 11 десантников или буксировать артиллерийские орудия массой до 6,5 тонн.'
    ],
    stats: [['11,9 т','Боевая масса'],['2+11 чел.','Экипаж / Десант'],['61 км/ч','Скорость'],['6 км/ч','Скорость на плаву']],
    specs: [
      ['Боевая масса и вместимость', '11,9 т (экипаж 2 человека + 11 десантников или 2,5 т груза; буксируемый прицеп до 6,5 т)'],
      ['Вооружение и БК', '12,7-мм крупнокалиберный пулемёт «Корд» на поворотной турели с бронещитком (боекомплект 500 патронов)'],
      ['Силовая установка и проходимость', 'Дизельный двигатель ЯМЗ-238В (240 л.с.), удельное давление на грунт 0,46 кг/см², движение на плаву за счёт перемотки гусениц']
    ]
  },
  { id: 'typhoonk', cat: 'land', tag: 'БРА • 3D', name: 'Тайфун-К (КамАЗ-63968)', model: CDN_ROOT + 'typhoon-k_kamaz_mrap__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/kamaz639681.jpg',
    short: 'Универсальный бронеавтомобиль повышенной защищённости класса MRAP с комбинированной керамической бронёй и противоминным V-образным днищем.',
    fullDesc: [
      'Тайфун-К (КамАЗ-63968) — многофункциональный модульный бронеавтомобиль класса MRAP с комбинированным бронированием 6А класса и V-образным противоминным днищем (до 8 кг ВВ).',
      'Независимая регулируемая гидропневматическая подвеска позволяет изменять клиренс на ходу.'
    ],
    stats: [['24 т','Полная масса'],['3+13 чел.','Экипаж / Десант'],['105 км/ч','Макс. скорость'],['1200 км','Запас хода']],
    specs: [
      ['Полная масса и вместимость', '24,0 т (экипаж 3 человека + 13 десантников в энергопоглощающих креслах)'],
      ['Состав брони и противоминная защита', 'Комбинированная броня 6А класса (14,5-мм пули Б-32) + V-образное днище (до 8 кг ВВ)'],
      ['Силовая установка и КП', 'Турбодизель ЯМЗ-5367 (450 л.с.), 6-ступенчатая АКПП, формула 6×6, регулируемая подвеска']
    ]
  },
  { id: 'typhoon30', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (30-мм БМ-30-Д)', model: CDN_ROOT + 'typhoon-vdv_30mm__russian_vdv_warno_mod.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('images (10).jpg'),
    short: 'Десантируемый бронеавтомобиль К-4386 с необитаемым боевым модулем 30-мм автоматической пушки 2А42.',
    fullDesc: [
      'Тайфун-ВДВ (К-4386) в варианте огневой поддержки оснащён дистанционно управляемым боевым модулем БМ-30-Д с 30-мм пушкой 2А42 и спаренным пулемётом ПКТМ.',
      'Несущий бронекорпус с противоминной защитой до 6 кг тротила сочетается с парашютным десантированием из Ил-76.'
    ],
    stats: [['13,5 т','Боевая масса'],['8 чел.','Экипаж / Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']],
    specs: [
      ['Боевая масса и вместимость', '13,5 т (экипаж 2 человека + 6 десантников)'],
      ['Основное вооружение и БК', 'Модуль БМ-30-Д: 30-мм пушка 2А42 (300 сн.) + 7,62-мм ПКТМ (1200 патр.)'],
      ['Силовая установка и ход', 'Дизель КамАЗ-610.10-350 (350 л.с.), формула 4×4, парашютное десантирование']
    ]
  },
  { id: 'typhoonkord', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ («Корд»)', model: CDN_ROOT + 'typhoon-vdv_kord__russian_vdv_warno_mod.glb', hero: CDN_ROOT + 'img/the-light-scout-vehicle-for-vdv-faction-k-4386-typhoon-k-v0-3ly3v9175uvd1.webp',
    short: 'Бронеавтомобиль К-4386 с поворотной турелью 12,7-мм крупнокалиберного пулемёта «Корд» и бронещитком стрелка.',
    fullDesc: [
      'Модификация десантируемого бронеавтомобиля К-4386 с турельной установкой 12,7-мм крупнокалиберного пулемёта «Корд» и круговым бронещитком.',
      'Мощный 350-сильный дизель обеспечивает скорость до 100 км/ч и запас хода до 1200 км.'
    ],
    stats: [['13 т','Боевая масса'],['8 чел.','Экипаж / Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']],
    specs: [
      ['Боевая масса и вместимость', '13,0 т (экипаж + десант 8 военнослужащих)'],
      ['Основное вооружение и БК', '12,7-мм пулемёт «Корд» (6П50, боекомплект 450 патронов)'],
      ['Силовая установка и шасси', 'Дизель КамАЗ-610.10-350 (350 л.с.), АКПП, формула 4×4, скорость до 100 км/ч']
    ]
  },
  { id: 'typhoonbase', cat: 'land', tag: 'ВДВ • 3D', name: 'Тайфун-ВДВ (К-4386)', model: CDN_ROOT + 'typhoon-vdv_base__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/k4386_taifunvdv-qfrkqik1-1505929051.jpg',
    short: 'Защищённый автомобиль Воздушно-десантных войск с несущим бронекорпусом и независимой гидропневматической подвеской.',
    fullDesc: [
      'Базовый бронеавтомобиль К-4386 «Тайфун-ВДВ» создан как лёгкая и высокомобильная защищённая платформа для ВДВ и спецназа.',
      'Энергопоглощающие кресла десанта и усиленное днище защищают экипаж при подрыве до 6 кг ВВ.'
    ],
    stats: [['12,5 т','Полная масса'],['8 чел.','Экипаж / Десант'],['100 км/ч','Скорость'],['1200 км','Запас хода']],
    specs: [
      ['Полная масса и вместимость', '12,5 т (грузоподъёмность 2,0 т; вместимость 8 военнослужащих)'],
      ['Состав брони и защита', 'Несущий комбинированный бронекорпус, противоминная защита до 6 кг ВВ'],
      ['Силовая установка и ход', 'Дизель КамАЗ-610.10-350 (350 л.с.), 9-ступенчатая АКПП, запас хода 1200 км']
    ]
  },
  { id: 'ur77', cat: 'land', tag: 'ИНЖ • 3D', name: 'УР-77 «Метеорит» (Змей Горыныч)', model: CDN_ROOT + 'ur-77_meteorit__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/Openwater2016-47.jpg',
    short: 'Самоходная реактивная установка разминирования на базе 2С1 «Гвоздика» для проделывания проходов в противотанковых минных полях.',
    fullDesc: [
      'УР-77 «Метеорит» («Змей Горыныч») — самоходная реактивная установка разминирования, проделывающая проходы шириной 6 м и длиной до 90 м в минных полях.',
      'Ракеты ДМ-70 забрасывают гибкие заряды УЗП-77 на дистанцию до 500 метров за 3–5 минут.'
    ],
    stats: [['15,5 т','Боевая масса'],['2 чел.','Экипаж'],['90 × 6 м','Размер прохода'],['3–5 мин','Время разминирования']],
    specs: [
      ['Боевая масса и экипаж', '15,5 т (экипаж 2 человека; база 2С1 «Гвоздика»)'],
      ['Вооружение разминирования', '2 пусковые направляющие с ракетами ДМ-70 и 2 заряда УЗП-77 (масса ВВ до 725 кг)'],
      ['Силовая установка и ход', 'Дизель ЯМЗ-238Н мощностью 300 л.с., скорость по шоссе 60 км/ч, на плаву 4,5 км/ч']
    ]
  },
  { id: 'kamaz', cat: 'land', tag: 'АВТО • 3D', name: 'КамАЗ-5350 «Мустанг»', model: CDN_ROOT + 'kamaz-5350_truck__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('камаз-5350 (4).jpg'),
    short: 'Армейский многоцелевой полноприводный автомобиль грузоподъёмностью 6 тонн для буксировки артиллерии и перевозки подразделений.',
    fullDesc: [
      'КамАЗ-5350 «Мустанг» — базовый трёхосный армейский грузовой автомобиль с колёсной формулой 6×6 и системой регулирования давления в шинах.',
      'Предназначен для перевозки личного состава (24 бойца), грузов (6 т) и буксировки прицепов (7 т).'
    ],
    stats: [['15,5 т','Полная масса'],['6 т','Грузоподъёмность'],['100 км/ч','Скорость'],['1000 км','Запас хода']],
    specs: [
      ['Полная и снаряжённая масса', 'Полная масса 15,5 т (грузоподъёмность 6,0 т, прицеп до 7,0 т)'],
      ['Вместимость кузова', 'Кабина на 3 места + бортовая платформа на 24 военнослужащих'],
      ['Силовая установка и ход', 'Турбодизель КамАЗ-740.30-260 (260 л.с.), полный привод 6×6, брод 1,75 м, запас хода 1000 км']
    ]
  },
  { id: 'ural', cat: 'land', tag: 'АВТО • 3D', name: 'Урал-4320', model: CDN_ROOT + 'ural-4320_soviet-army_truck-compressed.glb', hero: CDN_ROOT + 'img/u1000.jpg',
    short: 'Армейский грузовой автомобиль повышенной проходимости с колёсной формулой 6×6 для работы в тяжёлых дорожных условиях.',
    fullDesc: [
      'Урал-4320 — полноприводный армейский грузовик с капотной компоновкой и выдающейся геометрической проходимостью.',
      'Дизельный двигатель ЯМЗ-238 и широкопрофильные шины обеспечивают уверенное движение по бездорожью и снегу.'
    ],
    stats: [['15,2 т','Полная масса'],['6 т','Грузоподъёмность'],['85 км/ч','Скорость'],['1000 км','Запас хода']],
    specs: [
      ['Полная и снаряжённая масса', 'Полная масса 15,2 т (грузоподъёмность 6,0 т, прицеп до 11,5 т)'],
      ['Вместимость кузова', 'Кабина на 3 человека + кузов на 27 военнослужащих'],
      ['Силовая установка и КП', 'Дизель ЯМЗ-238 (240 л.с.), формула 6×6, брод до 1,5 м, запас хода 1000 км']
    ]
  },
  { id: 'chmzap', cat: 'land', tag: 'ТРАЛ • 3D', name: 'Тягач Урал-4420 с полуприцепом ЧМЗАП-9990', model: CDN_ROOT + 'chmzap_9990-073__-4420.glb', hero: CDN_ROOT + 'img/gen240x2.jpg',
    short: 'Армейский автопоезд-тяжеловоз в составе седельного тягача Урал-4420 (6×6) и низкорамного трала ЧМЗАП-9990 для перевозки бронетехники.',
    fullDesc: [
      'Автопоезд в составе полноприводного седельного тягача Урал-4420 и многоосного низкорамного полуприцепа ЧМЗАП-9990 предназначен для оперативной переброски бронетехники и САУ.',
      'Откидные въездные трапы и лебёдка позволяют быстро загружать гусеничные и колёсные машины массой до 52 тонн.'
    ],
    stats: [['до 52 т','Грузоподъёмность трала'],['6×6','Колёсная формула'],['75 км/ч','Макс. скорость'],['850 км','Запас хода']],
    specs: [
      ['Состав автопоезда', 'Седельный тягач Урал-4420 (6×6) + полуприцеп-тяжеловоз ЧМЗАП-9990-073'],
      ['Грузоподъёмность и трапы', 'Перевозимый груз до 45–52 т, откидные трапы и лебёдка'],
      ['Силовая установка и ход', 'Дизель ЯМЗ-238М2 / ЯМЗ-7511 (240–400 л.с.), полный привод 6×6, скорость до 75 км/ч']
    ]
  }
  ,
  // --- АВИАЦИЯ ВКС (САМОЛЁТЫ) ---
  { id: 'tu95', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-95МС (с РДС-37)', model: CDN_ROOT + 'tu-95m_with_rds-37-compressed.glb', hero: CDN_ROOT + 'img/Tu-95-istoriya-sozdaniya-legendarnogo-strategicheskogo-turbovintovogo-raketonostsa.webp',
    short: 'Турбовинтовой стратегический ракетоносец-бомбардировщик дальней авиации ВКС с соосными винтами и крылатыми ракетами.',
    fullDesc: [
      'Ту-95МС — единственный в мире серийный турбовинтовой стратегический ракетоносец-бомбардировщик с четырьмя турбовинтовыми двигателями НК-12МП и соосными винтами противоположного вращения.',
      'Вооружён стратегическими крылатыми ракетами большой дальности Х-101 и Х-555.'
    ],
    stats: [['185 т','Взлётная масса'],['7 чел.','Экипаж'],['830 км/ч','Макс. скорость'],['10 500 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и габариты', 'Макс. взлётная 185,0 т (длина 49,13 м, размах крыла 50,04 м, экипаж 7 человек)'],
      ['Боевая нагрузка и ракеты', 'До 20 800 кг: крылатые ракеты Х-101, Х-102, Х-555 (дальность до 5500 км) + кормовая пушка ГШ-23'],
      ['Силовая установка и полёт', '4 × ТВД НК-12МП (4 × 15 000 э.л.с.), скорость 830 км/ч, потолок 10 500 м, дальность 10 500 км']
    ]
  },
  { id: 'tu22', cat: 'air', tag: 'ВКС • 3D', name: 'Ту-22М3', model: CDN_ROOT + 'tupolev_tu-22m3_strategic_bomber.glb', hero: CDN_ROOT + 'img/tu-22m-3.jpg',
    short: 'Дальний сверхзвуковой ракетоносец-бомбардировщик с крылом изменяемой стреловидности для поражения морских и наземных целей.',
    fullDesc: [
      'Ту-22М3 — дальний сверхзвуковой ракетоносец-бомбардировщик с крылом изменяемой в полёте стреловидности (от 20° до 65°).',
      'Несёт тяжёлые сверхзвуковые противокорабельные ракеты Х-22 / Х-32 и до 24 тонн авиабомб.'
    ],
    stats: [['124 т','Взлётная масса'],['4 чел.','Экипаж'],['2300 км/ч','Макс. скорость'],['6800 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и габариты', 'Макс. взлётная 124,0 т (длина 42,46 м, размах крыла 23,3–34,28 м, экипаж 4 человека)'],
      ['Боевая нагрузка и ракеты', 'До 24 000 кг: ракеты Х-22Н / Х-32 (до 3 шт.), Х-15 (до 10 шт.), авиабомбы ФАБ-250/500/1500/3000'],
      ['Силовая установка и полёт', '2 × ТРДДФ НК-25 (2 × 25 000 кгс), скорость 2300 км/ч, потолок 13 300 м, дальность 6800 км']
    ]
  },
  { id: 'su35', cat: 'air', tag: 'ВКС • 3D', name: 'Су-35С', model: CDN_ROOT + 'sukhoi_su-35_fighter_jet.glb', hero: CDN_ROOT + 'img/ucak_sukhoi-su-35.webp',
    short: 'Сверхманёвренный многофункциональный истребитель поколения 4++ с двигателями с управляемым вектором тяги и РЛС «Ирбис».',
    fullDesc: [
      'Су-35С — многофункциональный сверхманёвренный истребитель поколения 4++ с двигателями АЛ-41Ф1С с всеракурсным управляемым вектором тяги.',
      'Бортовая РЛС Н035 «Ирбис» обнаруживает воздушные цели на дальности до 400 км и сопровождает до 30 целей одновременно.'
    ],
    stats: [['34,5 т','Взлётная масса'],['1 чел.','Экипаж'],['2500 км/ч','Макс. скорость'],['3600 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и габариты', 'Макс. взлётная 34,5 т (размах крыла 14,75 м, 1 пилот)'],
      ['Вооружение и БК', '30-мм пушка ГШ-30-1 (150 снарядов) + 12 точек подвески (до 8000 кг: Р-37М, Р-77-1, Р-73, Х-35У, Х-31ПД)'],
      ['Силовая установка и РЛС', '2 × АЛ-41Ф1С с УВТ (2 × 14 500 кгс), РЛС Н035 «Ирбис» (до 400 км), скорость 2500 км/ч']
    ]
  },
  { id: 'mig35', cat: 'air', tag: 'ВКС • 3D', name: 'МиГ-35 (9.61)', model: CDN_ROOT + 'mig-35_9.61-compressed.glb', hero: CDN_ROOT + 'img/MiG-35-712-blue.jpg',
    short: 'Новейший многофункциональный лёгкий истребитель поколения 4++ с бортовой РЛС с активной фазированной решёткой «Жук-А».',
    fullDesc: [
      'МиГ-35 (изделие 9.61) — многофункциональный фронтовой истребитель поколения 4++ с бортовой РЛС с активной фазированной антенной решёткой «Жук-А».',
      'Способен применять широкий спектр управляемых ракет «воздух-воздух» и высокоточного оружия «воздух-поверхность» на 9 узлах подвески.'
    ],
    stats: [['24,5 т','Взлётная масса'],['1–2 чел.','Экипаж'],['2400 км/ч','Макс. скорость'],['3000 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и габариты', 'Макс. взлётная 24,5 т (длина 17,32 м, размах крыла 11,99 м, экипаж 1–2 чел.)'],
      ['Вооружение и БРЭО', '30-мм пушка ГШ-30-1 (150 сн.) + 9 точек подвески (6500 кг), РЛС «Жук-А» с АФАР + ОЛС-УЭМ'],
      ['Силовая установка и полёт', '2 × ТРДДФ РД-33МК (2 × 9000 кгс), скорость до 2400 км/ч, потолок 16 000 м']
    ]
  },
  { id: 'su25', cat: 'air', tag: 'ВКС • 3D', name: 'Су-25 «Грач»', model: CDN_ROOT + 'su-25.glb', hero: CDN_ROOT + 'img/Su25_1000.jpg',
    short: 'Бронированный дозвуковой штурмовик для непосредственной авиационной поддержки сухопутных войск над полем боя.',
    fullDesc: [
      'Су-25 «Грач» — высокозащищённый штурмовик с титановой бронекапсулой пилота толщиной до 24 мм и протектированными топливными баками.',
      'Несёт до 4400 кг боевой нагрузки на 10 пилонах и двуствольную 30-мм пушку ГШ-30-2.'
    ],
    stats: [['17,6 т','Взлётная масса'],['1 чел.','Экипаж'],['950 км/ч','Макс. скорость'],['1950 км','Перегоночная дальность']],
    specs: [
      ['Взлётная масса и броня', 'Макс. взлётная 17,6 т; сварная титановая бронекапсула пилота АБВТ-20 (10–24 мм) + лобовое бронестекло 55 мм'],
      ['Вооружение и БК', '30-мм двуствольная пушка ГШ-30-2 (250 снарядов) + 10 пилонов (до 4400 кг: Х-25МЛ, Х-29Л, НАР С-8/С-13, ФАБ-500)'],
      ['Силовая установка и полёт', '2 × ТРД Р-195 (2 × 4500 кгс), скорость до 950 км/ч, потолок 7000 м']
    ]
  },
  { id: 'il76', cat: 'air', tag: 'ВКС • 3D', name: 'Ил-76МД', model: CDN_ROOT + 'il-76.glb', hero: CDN_ROOT + 'img/il-76md-90a.jpg',
    short: 'Тяжёлый военно-транспортный самолёт для переброски и парашютного десантирования бронетехники, грузов и личного состава.',
    fullDesc: [
      'Ил-76МД — тяжёлый военно-транспортный самолёт с 20-колёсным шасси повышенной проходимости для работы с грунтовых аэродромов.',
      'Способен десантировать парашютным способом до 126 десантников или 3 единицы бронетехники (БМД-4М) на платформах.'
    ],
    stats: [['190 т','Взлётная масса'],['50 т','Грузоподъёмность'],['800 км/ч','Крейсерская скорость'],['4400 км','Дальность с грузом']],
    specs: [
      ['Взлётная масса и груз', 'Макс. взлётная 190,0 т (груз до 50,0 т, 126 парашютистов или 3 ед. БМД на платформах)'],
      ['Силовая установка и шасси', '4 × ТРДД Д-30КП-2 (4 × 12 000 кгс), 20-колёсное шасси, кормовая установка 9А-503 (2 × ГШ-23Л)'],
      ['Лётные характеристики', 'Крейсерская скорость 800 км/ч, потолок 12 000 м, дальность с максимальной нагрузкой 4400 км']
    ]
  },

  // --- АВИАЦИЯ ВКС (ВЕРТОЛЁТЫ) ---
  { id: 'ka52', cat: 'air', tag: 'ВКС • 3D', name: 'Ка-52 «Аллигатор»', model: CDN_ROOT + 'pbr_kamov_ka-52-compressed.glb', hero: CDN_ROOT + 'img/18283.jpg',
    short: 'Разведывательно-ударный вертолёт соосной схемы с бронированной кабиной, катапультными креслами и комплексом «Вихрь-1».',
    fullDesc: [
      'Ка-52 «Аллигатор» — всепогодный разведывательно-ударный вертолёт соосной схемы несущих винтов, обеспечивающей высокую маневренность и отсутствие рулевого винта.',
      'Экипаж из двух пилотов размещён рядом в бронированной кабине с реактивно-катапультной системой спасения К-37-800М.'
    ],
    stats: [['10,8 т','Взлётная масса'],['2 чел.','Экипаж рядом'],['300 км/ч','Макс. скорость'],['до 10 км','Дальность ПТУР «Вихрь»']],
    specs: [
      ['Взлётная масса и защита', 'Макс. взлётная 10,8 т; бронированная кабина (защита от 23-мм снарядов) + катапультные кресла К-37-800М'],
      ['Вооружение и БК', 'Подвижная 30-мм пушка 2А42 (460 снарядов) + 6 пилонов: до 12 ПТУР «Вихрь-1» / «Атака», блоки НАР С-8, «Игла-В»'],
      ['Силовая установка и полёт', '2 × турбовальных двигателя ВК-2500 (2 × 2400 л.с.), РЛС «Арбалет-52», скорость 300 км/ч, дальность 460 км']
    ]
  },
  { id: 'mi28nm', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-28НМ «Ночной охотник»', model: CDN_ROOT + 'mi-28nm_lmur__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/mi_28nm.jpg',
    short: 'Модернизированный ударный вертолёт с надвтулочной РЛС, дублированным управлением и ракетами ЛМУР (Изделие 305).',
    fullDesc: [
      'Ми-28НМ — новейшая модификация ударного вертолёта «Ночной охотник» с надвтулочной радиолокационной станцией Н025 кругового обзора и дублированным управлением.',
      'Способен применять новейшие ракеты ЛМУР («Изделие 305») с тепловизионной ГСН, поражающие цели на дальности до 14,5 км.'
    ],
    stats: [['12,1 т','Взлётная масса'],['2 чел.','Экипаж тандемом'],['300 км/ч','Макс. скорость'],['14,5 км','Дальность ракет ЛМУР']],
    specs: [
      ['Взлётная масса и броня', 'Макс. взлётная 12,1 т; цельнобронированная кабина (керамическая и титановая броня, бронестёкла до 42 мм)'],
      ['Вооружение и БК', '30-мм пушка 2А42 (250 сн.) + 4 пилона: ракеты ЛМУР («Изделие 305», 14,5 км), до 16 ПТУР «Атака-ВН» / «Хризантема-ВМ»'],
      ['Силовая установка и БРЭО', '2 × двигателя ВК-2500П (2 × 2500 л.с.), надвтулочная РЛС Н025, БКО «Витебск», скорость 300 км/ч']
    ]
  },
  { id: 'mi35m', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-35М', model: CDN_ROOT + 'mi-35m_hind_desant__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('Mi-35M_(1).jpg'),
    short: 'Глубоко модернизированный транспортно-боевой вертолёт с неубирающимся шасси, Х-образным рулевым винтом и тепловизором.',
    fullDesc: [
      'Ми-35М — глубокая модернизация вертолёта Ми-24В с высотными двигателями ВК-2500, композитными лопастями и Х-образным рулевым винтом.',
      'Круглосуточная прицельная станция ОПС-24Н позволяет применять ПТУР «Атака-В» ночью, сохраняя десантный отсек на 8 бойцов.'
    ],
    stats: [['11,5 т','Взлётная масса'],['2+8 чел.','Экипаж / Десант'],['310 км/ч','Макс. скорость'],['460 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и вместимость', 'Макс. взлётная 11,5 т (экипаж 2 человека + до 8 десантников или 1500 кг груза)'],
      ['Вооружение и БК', 'Двуствольная 23-мм пушка ГШ-23Л (450 сн.) + 4 пилона: до 8 ПТУР «Атака-В», блоки НАР С-8/С-13'],
      ['Силовая установка и БРЭО', '2 × ТВаД ВК-2500 (2 × 2200 л.с.), прицельная станция ОПС-24Н с тепловизором, скорость 310 км/ч']
    ]
  },
  { id: 'mi24', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-24П / В', model: CDN_ROOT + 'mi24.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('Mil_Mi-24D_(centered).jpg'),
    short: 'Транспортно-боевой вертолёт («Крокодил») с бронированной кабиной экипажа, крылом с подвесками вооружения и десантным отсеком.',
    fullDesc: [
      'Ми-24 — легендарный транспортно-боевой вертолёт, сочетающий огневую мощь ударного вертолёта с перевозкой до 8 десантников.',
      'Экипаж размещён по тандемной схеме в отдельных бронированных кабинах.'
    ],
    stats: [['11,5 т','Взлётная масса'],['2+8 чел.','Экипаж / Десант'],['335 км/ч','Макс. скорость'],['450 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и вместимость', 'Макс. взлётная 11,5 т (экипаж 2 человека + до 8 десантников или 1500 кг груза)'],
      ['Вооружение и БК', '30-мм пушка ГШ-30К (250 сн.) или 12,7-мм ЯкБ-12,7 + 6 пилонов: ПТУР «Штурм» / «Атака», блоки С-8/С-13'],
      ['Силовая установка и полёт', '2 × ТВ3-117ВМА (2 × 2200 л.с.), скорость 335 км/ч, потолок 4950 м, дальность 450 км']
    ]
  },
  { id: 'mi8', cat: 'air', tag: 'ВКС • 3D', name: 'Ми-8АМТШ «Терминатор»', model: CDN_ROOT + 'mi-8amtsh_transport__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/3.Mi-8AMTSH-Terminator-v-polete.jpg',
    short: 'Военно-транспортный штурмовой вертолёт с усиленным комплексом управляемого и неуправляемого вооружения и бронезащитой.',
    fullDesc: [
      'Ми-8АМТШ «Терминатор» — военно-транспортный штурмовой вертолёт с комплексом управляемого ракетного вооружения и навесной броней.',
      'Десантный отсек вмещает до 26 десантников с вооружением.'
    ],
    stats: [['13 т','Взлётная масса'],['3+26 чел.','Экипаж / Десант'],['250 км/ч','Макс. скорость'],['610 км','Дальность полёта']],
    specs: [
      ['Взлётная масса и вместимость', 'Макс. взлётная 13,0 т (до 26 десантников с вооружением или до 4000 кг груза)'],
      ['Вооружение и защита', '6 держателей: до 8 ПТУР «Атака» / «Штурм», 4 блока С-8, УПК-23-250 + металлокерамическая броня'],
      ['Силовая установка и полёт', '2 × ВК-2500 (2 × 2400 л.с.), макс. скорость 250 км/ч, потолок 6000 м, дальность 610 км']
    ]
  }
  ,
  // --- ПРОТИВОВОЗДУШНАЯ ОБОРОНА (ПВО) ---
  { id: 's400pu', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 «Триумф» (ПУ 5П85СМ2)', model: CDN_ROOT + encodeURIComponent('s-400_triumf_sam_system (1).glb'), hero: CDN_ROOT + 'img/' + encodeURIComponent('С-400_«Триумф».JPG'),
    short: 'Самоходная пусковая установка зенитной ракетной системы большой и средней дальности для поражения всех типов аэродинамических и баллистических целей.',
    fullDesc: [
      'Самоходная пусковая установка 5П85СМ2 входит в состав зенитной ракетной системы С-400 «Триумф» и предназначена для транспортировки, хранения и вертикального холодного старта четырёх зенитных управляемых ракет в герметичных транспортно-пусковых контейнерах.',
      'Установка способна применять всю номенклатуру ракет системы — от высокоманёвренных ЗУР средней дальности 9М96Е2 до сверхдальних ракет 40Н6Е, поражающих самолёты ДРЛО и стратегические бомбардировщики на дистанции до 400 км.'
    ],
    stats: [['до 400 км','Дальность поражения'],['до 30 км','Высота цели'],['4 ТПК','Ракеты на ПУ'],['60 км/ч','Скорость марша']],
    specs: [
      ['Боекомплект на одной ПУ', '4 зенитные управляемые ракеты в герметичных ТПК (холодный вертикальный старт пороховой катапультой)'],
      ['Типы применяемых ракет', 'Сверхдальняя 40Н6Е (до 400 км), дальняя 48Н6Е3 (до 250 км), активные маневренные ЗУР 9М96Е2 (до 120 км)'],
      ['Базовое шасси и развёртывание', 'Полноприводный седельный тягач БАЗ-64022 (6×6, 470 л.с.) + полуприцеп 5П85СМ2; время развёртывания 5 минут']
    ]
  },
  { id: 's400radar', cat: 'ad', tag: 'ПВО • 3D', name: 'С-400 • РЛС подсветки 92Н6Е', model: CDN_ROOT + 's-400_92n6_radar__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/92N6A_radar_for_S-400.jpg',
    short: 'Многофункциональная радиолокационная станция подсветки и наведения ракет зенитной ракетной системы С-400 «Триумф».',
    fullDesc: [
      'Многофункциональная радиолокационная станция 92Н6Е обеспечивает автоматическое обнаружение, сопровождение до 100 целей и наведение ракет в сложной помеховой обстановке.',
      'Антенный пост с фазированной антенной решёткой размещён на шасси повышенной проходимости МЗКТ-7930 (8×8).'
    ],
    stats: [['до 400 км','Дальность обнаружения'],['до 100','Сопровождаемых целей'],['МЗКТ-7930','Колёсное шасси'],['5 мин','Время развёртывания']],
    specs: [
      ['Тип антенного поста', 'Многофункциональная фазированная антенная решётка (ФАР) с электронным сканированием луча'],
      ['Сопровождение и наведение', 'Сопровождение до 100 трасс и одновременное наведение до 12 ЗУР по 6 целям одной РЛС'],
      ['Базовое шасси', 'Четырёхосное шасси высокой проходимости МЗКТ-7930 (8×8, дизель 500 л.с.)']
    ]
  },
  { id: 's300v', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРС С-300В / «Антей-2500»', model: CDN_ROOT + 's-300v_antey_telar__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/S-400_Triumf.jpg',
    short: 'Гусеничная войсковая зенитная ракетная система противоракетной и противосамолетной обороны с ракетами 9М82М и 9М83М.',
    fullDesc: [
      'ЗРС С-300В («Антей-2500») — первая в мире мобильная универсальная система противоракетной и противосамолетной обороны на бронированном гусеничном шасси.',
      'Способна перехватывать оперативно-тактические и баллистические ракеты средней дальности (со скоростью до 4500 м/с), а также все типы аэродинамических целей на дистанции до 250 км.'
    ],
    stats: [['до 250 км','Дальность поражения'],['до 30 км','Высота поражения'],['4500 м/с','Макс. скорость цели'],['50 км/ч','Скорость по шоссе']],
    specs: [
      ['Боекомплект на ПУ', '4 зенитные управляемые ракеты 9М83М или 2 тяжёлые противоракеты 9М82М в герметичных ТПК'],
      ['Параметры поражаемых целей', 'Баллистические ракеты (скорость до 4500 м/с) и самолёты на дальности до 250 км и высоте до 30 км'],
      ['Базовое шасси и ход', 'Бронированное гусеничное шасси «Объект 830» (дизель В-84 мощностью 840 л.с.), скорость 50 км/ч']
    ]
  },
  { id: 's350', cat: 'ad', tag: 'ПВО • 3D', name: 'С-350 «Витязь» (ПУ 50П6А)', model: CDN_ROOT + 's-350_vityaz_tel__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/S-350E_Vityaz_-_MAKS2013firstpix01.jpg',
    short: 'Новейший зенитный ракетный комплекс средней дальности с увеличенным боекомплектом из 12 ракет вертикального старта на одной установке.',
    fullDesc: [
      'Зенитный ракетный комплекс С-350 «Витязь» несет на каждой пусковой установке 50П6А сразу 12 ракет вертикального старта 9М96Е2 с активными радиолокационными ГСН.',
      'Полностью автоматизированный цифровой цикл боевой работы позволяет отражать массированные удары крылатых ракет и баллистических целей.'
    ],
    stats: [['до 120 км','Дальность поражения'],['12 ЗУР','Ракет на ПУ'],['до 30 км','Высота поражения'],['60 км/ч','Скорость марша']],
    specs: [
      ['Боекомплект на одной ПУ', '12 зенитных управляемых ракет холодного вертикального старта в герметичных ТПК'],
      ['Типы применяемых ракет', 'Маневренные ЗУР 9М96Е2 с активной РГСН (до 120 км) и ракеты сверхмалой дальности 9М100 (до 15 км)'],
      ['Базовое шасси и ход', 'Четырёхосное полноприводное шасси БАЗ-69092 (8×8, 450 л.с.), скорость по шоссе 60 км/ч']
    ]
  },
  { id: 'bukm3', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРК «Бук-М3» (СОУ 9А317М)', model: CDN_ROOT + 'buk-m3_sam_telar__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/5806156_original.jpg',
    short: 'Войсковой зенитный ракетный комплекс средней дальности с 6 ракетами в герметичных транспортно-пусковых контейнерах.',
    fullDesc: [
      'Самоходная огневая установка 9А317М комплекса «Бук-М3» несет 6 зенитных управляемых ракет 9М317М с активными головками самонаведения.',
      'Одна установка способна одновременно обстреливать до 6 воздушных целей на дальности до 70 км с вероятностью поражения 0,999.'
    ],
    stats: [['до 70 км','Дальность поражения'],['до 35 км','Высота поражения'],['6 ТПК','Ракет на СОУ'],['70 км/ч','Скорость по шоссе']],
    specs: [
      ['Боекомплект на СОУ', '6 зенитных управляемых ракет 9М317М в герметичных ТПК (на ПЗУ — 12 ракет)'],
      ['Зона поражения', 'По дальности 2,5–70 км, по высоте 15 м – 35 км, скорость целей до 3000 м/с'],
      ['Базовое шасси и ход', 'Бронированное гусеничное шасси ГМ-5969 (840 л.с.), скорость по шоссе 70 км/ч']
    ]
  },
  { id: 'torm2', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРК 9К332 «Тор-М2»', model: CDN_ROOT + 'tor-m2_sam__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/7826175_original.jpg',
    short: 'Всепогодный тактический зенитный ракетный комплекс малой дальности с 16 ракетами вертикального старта и стрельбой на ходу.',
    fullDesc: [
      'ЗРК 9К332 «Тор-М2» предназначен для прикрытия мотострелковых и танковых дивизий на марше и в бою от высокоточных ракет, планирующих авиабомб, вертолётов и БПЛА.',
      'Боевая машина 9А331М несет увеличенный боекомплект из 16 зенитных ракет 9М338К вертикального старта и способна обнаруживать и поражать до 4 целей одновременно прямо во время движения без остановки.'
    ],
    stats: [['16 ЗУР','Ракет в БМ'],['до 16 км','Дальность поражения'],['до 10 км','Высота цели'],['4 цели','Одновременный обстрел']],
    specs: [
      ['Боекомплект в боевой машине', '16 зенитных управляемых ракет 9М338К вертикального холодного старта с газодинамическим склонением'],
      ['Зона поражения и цели', 'Дальность 1–16 км, высота 10 м – 10 км; одновременный обстрел до 4 целей (включая малоразмерные БПЛА и ПРР)'],
      ['Базовое шасси и ход', 'Гусеничное шасси ГМ-5955 (дизель 840 л.с.), скорость до 65 км/ч, ведение огня в движении']
    ]
  },
  { id: 'pantsir', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗРПК «Панцирь-С1»', model: CDN_ROOT + 'russian_pantsir-s1-compressed.glb', hero: CDN_ROOT + 'img/field_image_1525965383_96k6_pantsir-s1_-_engineering_technologies_2012_1.jpg',
    short: 'Самоходный зенитный ракетно-пушечный комплекс ближнего действия с 12 ракетами 57Э6-Е и двумя 30-мм автоматами 2А38М.',
    fullDesc: [
      'ЗРПК «Панцирь-С1» объединяет на одном шасси 12 сверхзвуковых зенитных ракет и два двуствольных 30-мм зенитных автомата, создавая эшелонированную защиту от крылатых ракет, авиабомб и БПЛА.',
      'Комбинированная радиолокационно-оптическая система управления обеспечивает время реакции всего 4–6 секунд.'
    ],
    stats: [['до 20 км','Дальность ЗУР'],['до 15 км','Высота цели'],['12 ЗУР','Боекомплект ракет'],['5000 выстр/м','Темп пушек']],
    specs: [
      ['Ракетное вооружение и БК', '12 сверхзвуковых ЗУР 57Э6-Е в герметичных ТПК (дальность 1,2–20 км, высота 15 м – 15 км)'],
      ['Пушечное вооружение и БК', '2 × 30-мм двуствольных автомата 2А38М (1400 снарядов, суммарный темп 5000 выстр./мин)'],
      ['Базовое шасси и реакция', 'Полноприводный грузовой автомобиль КамАЗ-6560 (8×8, 400 л.с.), время реакции 4–6 сек']
    ]
  },
  { id: 'tunguska', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗПРК 2К22 «Тунгуска»', model: CDN_ROOT + 'zprk_2k22_tunguska-compressed.glb', hero: CDN_ROOT + 'img/8908119_original.jpg',
    short: 'Гусеничный зенитный пушечно-ракетный комплекс ближнего рубежа с 8 ракетами 9М311 и двумя 30-мм двуствольными автоматами 2А38.',
    fullDesc: [
      'ЗПРК 2К22 «Тунгуска» создан для непосредственного прикрытия танковых и мотострелковых полков от ударов боевых вертолётов и штурмовиков на малых высотах.',
      'Сочетание 8 зенитных ракет 9М311 и двух двуствольных 30-мм зенитных автоматов 2А38 позволяет вести эффективный огонь как по воздушным, так и по наземным бронированным целям.'
    ],
    stats: [['до 10 км','Дальность ЗУР'],['8 ЗУР','Боекомплект ракет'],['2 × 30 мм','Автоматы 2А38'],['5000 выстр/м','Темп стрельбы']],
    specs: [
      ['Ракетное вооружение и БК', '8 зенитных управляемых ракет 9М311 / 9М311-М1 (дальность поражения 2,5–10 км, высота 15 м – 3,5 км)'],
      ['Пушечное вооружение и БК', '2 × 30-мм двуствольных автомата 2А38 (боекомплект 1904 снаряда, дальность огня 0,2–4,0 км)'],
      ['Базовое шасси и РЛС', 'Гусеничное шасси ГМ-352 (780 л.с.), РЛС обнаружения и сопровождения цели + оптический прицел']
    ]
  },
  { id: 'derivatsiya', cat: 'ad', tag: 'ПВО • 3D', name: 'ЗАК 2С38 «Деривация-ПВО»', model: CDN_ROOT + '2s38_derivatsiya-pvo__russian_army_warno.glb', hero: CDN_ROOT + 'img/' + encodeURIComponent('square_1280_c6e1ed2cbc9ad3c9423b03865b22e950.jpg'),
    short: 'Новейший самоходный зенитный артиллерийский комплекс с необитаемым боевым модулем 57-мм автоматической пушки высокой баллистики.',
    fullDesc: [
      '2С38 «Деривация-ПВО» — перспективный самоходный зенитный артиллерийский комплекс на шасси БМП-3, вооружённый 57-мм автоматической пушкой высокой баллистики в необитаемом боевом модуле.',
      'Оптико-электронная система обнаружения и сопровождения работает полностью пассивно (не демаскируя машину радиоизлучением) и позволяет уничтожать БПЛА, крылатые ракеты, вертолёты и легкобронированную технику на дальности до 6 км.'
    ],
    stats: [['57 мм','Автопушка модуля'],['120 выстр/м','Темп стрельбы'],['до 6 км','Дальность по воздуху'],['70 км/ч','Скорость по шоссе']],
    specs: [
      ['Боевая масса и экипаж', '21,5 т (экипаж 3 человека в изолированном отделении управления в носу шасси БМП-3)'],
      ['Основное вооружение и БК', '57-мм автоматическая пушка высокой баллистики (боекомплект 148 выстрелов) + спаренный 7,62-мм пулемёт ПКТМ'],
      ['Типы применяемых снарядов', 'Многофункциональные снаряды с дистанционным управляемым подрывом, бронебойные и управляемые артиллерийские снаряды'],
      ['Силовая установка и ход', 'Дизель УТД-29 (500 л.с.), скорость по шоссе 70 км/ч, преодоление водных преград на плаву']
    ]
  },

  // --- БПЛА ---
  { id: 'geran2', cat: 'uav', tag: 'БПЛА • 3D', name: 'БПЛА «Герань-2»', model: CDN_ROOT + 'geranium-2.glb', hero: CDN_ROOT + 'img/11.png',
    short: 'Ударный беспилотный летательный аппарат дальнего действия (барражирующий боеприпас) с треугольным крылом и осколочно-фугасной БЧ.',
    fullDesc: [
      '«Герань-2» — ударный беспилотный летательный аппарат-камикадзе, выполненный по аэродинамической схеме «летающее крыло» с широким применением композитных материалов.',
      'Оснащён помехозащищённой спутниковой навигационной системой «Комета-М» и поршневым двигателем с толкающим винтом, позволяющим поражать объекты на дальности до 2000 км.'
    ],
    stats: [['200 кг','Взлётная масса'],['50 кг','Боевая часть'],['180 км/ч','Скорость полёта'],['до 2000 км','Дальность']],
    specs: [
      ['Взлётная масса и габариты', 'Около 200 кг (длина 3,5 м, размах треугольного крыла 2,5 м)'],
      ['Боевая часть', 'Осколочно-фугасная или термобарическая БЧ массой 50 кг'],
      ['Силовая установка и дальность', 'Поршневой двигатель 50 л.с., скорость 180 км/ч, дальность до 2000 км, высота до 4000 м']
    ]
  },
  { id: 'zala421', cat: 'uav', tag: 'БПЛА • 3D', name: 'ZALA 421-16Е2', model: CDN_ROOT + 'zala_421_16e2.glb', hero: CDN_ROOT + 'img/zala_2020_05_20-_2_.webp',
    short: 'Беспилотный разведывательный комплекс среднего радиуса действия с электрической силовой установкой и стабилизированным тепловизором.',
    fullDesc: [
      'ZALA 421-16Е2 — бесшумный разведывательный беспилотный летательный аппарат схемы «летающее крыло» для круглосуточного воздушного наблюдения и корректировки огня.',
      'Малошумный электродвигатель делает аппарат незаметным на рабочих высотах, а запуск осуществляется с пневматической катапульты за 3 минуты.'
    ],
    stats: [['7,5 кг','Взлётная масса'],['4 часа','Время в воздухе'],['до 50 км','Радиус связи'],['3600 м','Макс. высота']],
    specs: [
      ['Взлётная масса и габариты', '7,5 кг (размах крыла 2,8 м, целевая нагрузка до 1,5 кг)'],
      ['Целевая нагрузка', 'Гиростабилизированная ОЭС с HD-камерой 60× зума и тепловизором'],
      ['Лётные характеристики', 'Электродвигатель, крейсерская скорость 65–110 км/ч, полёт до 4 часов, радиус связи до 50 км']
    ]
  },

  // --- СТРЕЛКОВОЕ ВООРУЖЕНИЕ ---
  { id: 'ak103', cat: 'small', tag: 'АВТ • 3D', name: 'Автомат Калашникова АК-103', model: CDN_ROOT + encodeURIComponent('ak_103 (1).glb'), hero: CDN_ROOT + 'img/17_bd501ea3.jpg',
    short: 'Модернизированный 7,62-мм автомат Калашникова со складным полиамидным прикладом, эффективным дульным тормозом и планкой «ласточкин хвост».',
    fullDesc: [
      'АК-103 — современная модификация автомата Калашникова под мощный промежуточный патрон 7,62×39 мм, сочетающая безотказность и пробивное действие классического АКМ с эргономикой и материалами «сотой серии».',
      'Цевьё, ствольная накладка, пистолетная рукоятка и складной влево приклад выполнены из ударопрочного стеклонаполненного полиамида, а на левой стенке ствольной коробки установлена планка для крепления ночных, оптических и коллиматорных прицелов.'
    ],
    stats: [['7,62×39','Калибр патрона'],['3,6 кг','Масса без патронов'],['600 выстр/м','Темп стрельбы'],['1000 м','Прицельная дальность']],
    specs: [
      ['Калибр и применяемый патрон', '7,62×39 мм (патроны обр. 1943 г. с обыкновенной, трассирующей и бронебойно-зажигательной пулей)'],
      ['Масса и габариты', 'Масса без патронов 3,6 кг, длина 943 мм (со сложенным прикладом 705 мм), длина ствола 415 мм'],
      ['Скорострельность и магазин', 'Темп стрельбы 600 выстр./мин, боевая скорострельность 40–100 выстр./мин, магазин на 30 патронов'],
      ['Баллистика и прицел', 'Начальная скорость пули 715 м/с, прицельная дальность 1000 м, боковая планка для оптики и ГП-25/ГП-34']
    ]
  },
  { id: 'orsis', cat: 'small', tag: 'СНАЙП • 3D', name: 'ORSIS T-5000M «Точность»', model: CDN_ROOT + encodeURIComponent('orsis_t-5000m (1).glb'), hero: CDN_ROOT + 'img/T5000_2.png',
    short: 'Высокоточная магазинная снайперская винтовка с продольно-скользящим затвором калибра .338 Lapua Magnum для поражения целей на дистанции до 1650 м.',
    fullDesc: [
      'ORSIS T-5000M — российская высокоточная снайперская винтовка со стволом из нержавеющей стали с долами и эффективным дульным тормозом-компенсатором.',
      'Складной скелетный приклад из авиационного алюминия обеспечивает стабильную вкладку и кучность стрельбы менее 0,5 угловой минуты (MOA).'
    ],
    stats: [['8,6 мм','.338 Lapua Mag'],['6,5 кг','Масса без прицела'],['1650 м','Прицельная дальность'],['< 0,5 MOA','Кучность боя']],
    specs: [
      ['Калибр и применяемый патрон', '8,6×70 мм (.338 Lapua Magnum) или 7,62×51 мм (.308 Winchester)'],
      ['Масса и габариты', 'Масса 6,5 кг, общая длина 1270 мм (со сложенным прикладом 1020 мм), магазин 5 патронов'],
      ['Точность и дальность', 'Техническая кучность менее 0,5 MOA, прицельная дальность до 1650 м']
    ]
  },
  { id: 'rpg26', cat: 'small', tag: 'ПТРК • 3D', name: 'РПГ-26 «Аглень»', model: CDN_ROOT + '-26rpg-26rpg.glb', hero: CDN_ROOT + 'img/gr-1.jpg',
    short: 'Одноразовая реактивная противотанковая граната калибра 72,5 мм для борьбы с танками, БМП и укреплёнными огневыми точками.',
    fullDesc: [
      'РПГ-26 «Аглень» — лёгкий одноразовый реактивный противотанковый гранатомёт с моноблочным пусковым устройством из стеклопластика.',
      'Кумулятивная граната ПГ-26 пробивает до 440 мм гомогенной броневой стали на прицельной дальности до 250 м.'
    ],
    stats: [['72,5 мм','Калибр гранаты'],['2,9 кг','Боевая масса'],['440 мм','Бронепробитие'],['250 м','Прицельная дальность']],
    specs: [
      ['Калибр и тип боеприпаса', '72,5 мм, реактивная кумулятивная граната ПГ-26 в одноразовом контейнере'],
      ['Масса и бронепробиваемость', 'Масса 2,9 кг, длина 770 мм, пробитие до 440 мм брони или 1000 мм железобетона'],
      ['Баллистика и дальность', 'Начальная скорость 144 м/с, прицельная дальность 250 м']
    ]
  },
  { id: 'kornet', cat: 'small', tag: 'ПТРК • 3D', name: 'ПТРК 9К135 «Корнет»', model: CDN_ROOT + 'kornet_atgm_launcher__russian_army_warno_mod.glb', hero: CDN_ROOT + 'img/9M133_Kornet.jpg',
    short: 'Переносной противотанковый ракетный комплекс с лазерно-лучевым наведением и тандемной кумулятивной БЧ бронепробитием до 1300 мм.',
    fullDesc: [
      'ПТРК 9К135 «Корнет» предназначен для поражения современных танков с динамической защитой, укреплённых сооружений и низколетящих воздушных целей.',
      'Наведение по лазерному лучу и тепловизионный прицел 1ПН79-1 позволяют вести стрельбу на дальность до 5500 метров днём и ночью.'
    ],
    stats: [['152 мм','Калибр ракеты'],['до 1300 мм','Бронепробитие за ДЗ'],['до 5500 м','Дальность пуска'],['29 кг','Масса ракеты в ТПК']],
    specs: [
      ['Пусковая установка и масса', 'ПУ 9П163-1 на треноге (26 кг) + тепловизионный прицел 1ПН79-1 (11 кг) + ракета в ТПК (29 кг)'],
      ['Типы применяемых ракет', '9М133 с тандемной кумулятивной БЧ (пробитие 1200–1300 мм за ДЗ) и 9М133Ф с термобарической БЧ'],
      ['Наведение и дальность', 'Лазерно-лучевое наведение, дальность поражения от 100 до 5500 м']
    ]
  },

  // --- ВОЕННО-МОРСКОЙ ФЛОТ (ВМФ) ---
  { id: 'petr', cat: 'navy', tag: 'ВМФ • 3D', name: 'ТАРКР «Пётр Великий» (Пр. 1144.2)', model: CDN_ROOT + 'e2b65a29635b4a8c8054f8b917886fa3-compressed.glb', hero: CDN_ROOT + 'img/veliky.jpg',
    short: 'Тяжёлый атомный ракетный крейсер — флагман Северного флота с ядерной энергетической установкой и 20 противокорабельными ракетами «Гранит».',
    fullDesc: [
      'Тяжёлый атомный ракетный крейсер «Пётр Великий» (проект 1144.2 «Орлан») — крупнейший в мире неавианосный ударный боевой корабль, оснащённый комбинированной атомной энергетической установкой. Корабль предназначен для поражения крупных надводных целей, в первую очередь авианосных ударных групп противника, а также обеспечения комплексной противовоздушной и противолодочной обороны корабельных соединений.',
      'Энергетическая установка крейсера включает два водо-водяных ядерных реактора КН-3 тепловой мощностью по 300 МВт каждый и два резервных автоматизированных паровых котла, работающих на две главные турбозубчатые агрегаты суммарной мощностью 140 000 л.с. Это обеспечивает кораблю практически неограниченную дальность плавания и скорость полного хода свыше 31 узла.',
      'Главный ударный калибр крейсера составляют 20 подпалубных пусковых установок СМ-233, расположенных под углом 60° в носовой части палубы и заряженных тяжёлыми сверхзвуковыми противокорабельными крылатыми ракетами П-700 «Гранит» (дальностью до 625 км). При залповой стрельбе ракеты самостоятельно распределяют цели, обмениваясь данными по защищённому радиоканалу.',
      'Многоэшелонированная система ПВО корабля не имеет аналогов по плотности огня: дальний рубеж прикрывает морской зенитный ракетный комплекс С-300Ф / С-300ФМ «Форт-М» (96 ракет в подпалубных барабанных установках), средний рубеж — два ЗРК «Кинжал» (128 ракет), а ближний рубеж самообороны — шесть боевых модулей зенитных ракетно-артиллерийских комплексов «Кортик».',
      'Артиллерийское и противолодочное вооружение включает спаренную универсальную 130-мм башенную установку АК-130 в корме, противолодочный ракетный комплекс РПК-6М «Водопад», реактивные бомбомётные установки «Удав-1» и подпалубный ангар со взлётно-посадочной площадкой для двух противолодочных вертолётов Ка-27.'
    ],
    stats: [['25 860 т','Водоизмещение'],['250,1 м','Длина корпуса'],['32 узла','Макс. скорость'],['20 ПКР','Комплекс «Гранит»']],
    specs: [
      ['Водоизмещение и главные размерения', 'Полное 25 860 т, стандартное 23 750 т (наибольшая длина 250,1 м, ширина 28,5 м, осадка 10,3 м)'],
      ['Экипаж и автономность плавания', '744 человека (включая 102 офицера и 18 человек лётного состава); автономность по запасам провизии 60 суток'],
      ['Главная энергетическая установка', '2 ядерных реактора КН-3 (2 × 300 МВт) + 2 резервных котла КВГ-2 + 2 ГТЗА (общая мощность 140 000 л.с.)'],
      ['Ходовые характеристики', 'Скорость полного хода 32 узла, экономическая скорость 18 узлов, дальность плавания на ЯЭУ не ограничена'],
      ['Ударное противокорабельное вооружение', '20 подпалубных ПУ СМ-233 со сверхзвуковыми ПКР П-700 «Гранит» (масса БЧ 750 кг, дальность до 625 км)'],
      ['ЗРК дальнего действия', 'Морской ЗРК С-300Ф «Форт» и С-300ФМ «Форт-М» (12 пусковых установок, общий боекомплект 96 зенитных ракет)'],
      ['ЗРК средней и ближней зоны', '2 × ЗРК «Кинжал» (16 барабанов, 128 ракет 9М330) + 6 × ЗРАК «Кортик» (192 ракеты и 12 30-мм автоматов)'],
      ['Артиллерийское вооружение', '1 × спаренная 130-мм автоматическая корабельная артустановка АК-130 (боекомплект 840 выстрелов, темп до 90 выстр./мин)'],
      ['Противолодочное вооружение', '2 × 5-трубных 533-мм торпедных аппарата (ПЛРК «Водопад-НК»), 1 × РБУ-12000 «Удав-1» и 2 × РБУ-1000 «Смерч-3»'],
      ['Авиационное вооружение', 'Кормовая взлётно-посадочная площадка, подпалубный ангар и подъёмник для 2 противолодочных вертолётов Ка-27ПЛ']
    ]
  },
  { id: 'shtorm', cat: 'navy', tag: 'ВМФ • 3D', name: 'Авианосец проекта 23000Э «Шторм»', model: CDN_ROOT + 'project_23000e_shtorm_aircraft_carrier.glb', hero: CDN_ROOT + 'img/wr-960.webp',
    short: 'Перспективный многоцелевой тяжёлый авианосец океанской зоны с трамплинно-катапультной взлётной палубой и авиакрылом до 90 летательных аппаратов.',
    fullDesc: [
      'Проект 23000Э «Шторм» — перспективный многоцелевой тяжёлый авианосец океанской зоны, разработанный Крыловским государственным научным центром и Невским проектно-конструкторским бюро. Корабль предназначен для завоевания господства в воздухе и на море в удалённых районах Мирового океана, нанесения ударов по морским и наземным целям и обеспечения ПВО корабельных группировок.',
      'Корпус корабля имеет специальные обводы с пониженным гидродинамическим сопротивлением (что уменьшает затраты мощности на ход на 20%) и ледовый класс, позволяющий действовать в арктических широтах. В качестве силовой установки предусмотрена перспективная атомная энергетическая установка на базе реакторов РИТМ-200.',
      'Полётная палуба площадью около 14 000 квадратных метров выполнена по комбинированной трамплинно-катапультной схеме: для одновременного выпуска самолётов предусмотрены два носовых взлётных трамплина и две электромагнитные катапульты на угловой палубе, а посадка обеспечивается четырьмя аэрофинишёрами.',
      'Характерной архитектурной особенностью авианосца являются две компактные надстройки-«острова» по правому борту. Носовой остров отвечает за судовождение и управление кораблём, а кормовой — за управление полётами авиагруппы, что снижает аэродинамические завихрения над палубой и радиолокационную заметность.',
      'Авиагруппа проекта 23000Э насчитывает от 80 до 90 летательных аппаратов, размещаемых в просторном подпалубном ангаре и подаваемых на палубу двумя бортовыми самолётоподъёмниками грузоподъёмностью до 40 тонн.'
    ],
    stats: [['100 000 т','Водоизмещение'],['330 м','Длина палубы'],['до 90 ЛА','Авиагруппа'],['30 узлов','Макс. скорость']],
    specs: [
      ['Водоизмещение и главные размерения', 'Полное 95 000–100 000 т (длина по полётной палубе 330 м, ширина 78 м, ширина по ватерлинии 40 м, осадка 11 м)'],
      ['Экипаж и автономность', 'Численность экипажа и авиагруппы около 4000–5000 человек; автономность плавания до 120 суток'],
      ['Энергетическая установка', 'Перспективная атомная энергетическая установка (на базе реакторов РИТМ-200) или комбинированная ГЭУ мощностью свыше 200 000 л.с.'],
      ['Ходовые качества и мореходность', 'Скорость полного хода 30 узлов, экономическая 20 узлов, использование авиации при волнении моря до 6–7 баллов'],
      ['Взлётно-посадочный комплекс', '4 стартовые позиции (2 носовых взлётных трамплина + 2 электромагнитные катапульты) и 4 аэрофинишёра'],
      ['Состав палубной авиагруппы', '80–90 летательных аппаратов: палубные истребители Су-57К и МиГ-29К/КУБ, самолёты ДРЛОиУ, вертолёты Ка-27 и Ка-52К'],
      ['Авиационно-технические средства', 'Подпалубный ангар с противопожарными шторами, 2 бортовых самолётоподъёмника и 4 подъёмника авиабоеприпасов'],
      ['Зенитное и противоторпедное вооружение', '4 боевых модуля морских зенитных ракетно-артиллерийских комплексов (ЗРАК) + система противоторпедной защиты «Пакет-НК»']
    ]
  }
];
let currentItem = items[0];

window.handleImgFallback = function(imgEl) {
  const step = Number(imgEl.dataset.fallbackStep || '0');
  const rawName = decodeURIComponent((imgEl.src.split('/img/')[1] || '').split('?')[0]);
  if (!rawName) return;

  if (step === 0) {
    imgEl.dataset.fallbackStep = '1';
    imgEl.src = './img/' + rawName;
  } else if (step === 1 && rawName.endsWith('.jpg')) {
    imgEl.dataset.fallbackStep = '2';
    imgEl.src = CDN_ROOT + 'img/' + rawName.replace(/\.jpg$/i, '.png');
  } else if (step === 2 && rawName.endsWith('.png')) {
    imgEl.dataset.fallbackStep = '3';
    imgEl.src = CDN_ROOT + 'img/' + rawName.replace(/\.png$/i, '.webp');
  } else if (step === 3 && rawName.endsWith('.webp')) {
    imgEl.dataset.fallbackStep = '4';
    imgEl.src = './img/' + rawName.replace(/\.webp$/i, '.png');
  }
};

function renderStructureView() {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  const bc = document.getElementById('home-bc');
  if (bc) bc.innerText = 'Структура Вооружённых Сил Российской Федерации';

  const box = document.getElementById('catalog-container');
  if (!box) return;

  const blocks = [
    {
      badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 01',
      title: 'Сухопутные войска (СВ)',
      desc: 'Самый многочисленный и разнообразный по вооружению и способам боевых действий вид Вооружённых Сил РФ, предназначенный для отражения агрессии противника на континентальных театрах военных действий, удержания занимаемых территорий и проведения наступательных операций.',
      list: [
        '<b>Мотострелковые и танковые войска:</b> главная ударная сила и основа общевойсковых соединений (ОБТ Т-80БВМ, Т-90М, Т-72Б3М, БМП-3, БТР-82АТ, БМПТ «Терминатор»).',
        '<b>Ракетные войска и артиллерия (РВиА):</b> основное средство огневого поражения противника (ОТРК «Искандер-М», САУ «Коалиция-СВ», ТОС-1А «Солнцепёк», РСЗО «Ураган»).',
        '<b>Войска ПВО Сухопутных войск:</b> прикрытие группировок войск от ударов с воздуха на марше и в бою (ЗРК «Бук-М3», «Тор-М2», «Тунгуска», «Деривация-ПВО»).',
        '<b>Специальные войска СВ:</b> разведытельные, инженерные войска (УР-77 «Метеорит»), войска РХБ защиты и войска связи.'
      ],
      btnText: 'Перейти к технике Сухопутных войск →',
      cat: 'land'
    },
    {
      badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 02',
      title: 'Воздушно-космические силы (ВКС)',
      desc: 'Вид Вооружённых Сил РФ, объединяющий авиацию, силы противовоздушной и противоракетной обороны, а также космические силы для защиты воздушных и космических рубежей страны и нанесения высокоточных ударов.',
      list: [
        '<b>Военно-воздушные силы (ВВС):</b> дальняя стратегическая авиация (Ту-95МС, Ту-22М3), оперативно-тактическая авиация (Су-35С, МиГ-35, Су-25), военно-транспортная (Ил-76МД) и армейская авиация (Ка-52, Ми-28НМ, Ми-35М, Ми-8АМТШ).',
        '<b>Войска ПВО-ПРО:</b> зенитные ракетные и радиотехнические войска, обеспечивающие прикрытие важнейших государственных и военных объектов (ЗРС С-400 «Триумф», С-350 «Витязь», ЗРПК «Панцирь-С1»).',
        '<b>Космические войска:</b> орбитальная группировка спутников разведки, связи, навигации ГЛОНАСС и система предупреждения о ракетном нападении.'
      ],
      btnText: 'Перейти к авиации ВКС →',
      cat: 'air'
    },
    {
      badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 03',
      title: 'Военно-Морской Флот (ВМФ)',
      desc: 'Вид Вооружённых Сил РФ, предназначенный для обеспечения безопасности и защиты интересов России в Мировом океане, нанесения ударов по морским и континентальным объектам противника и поддержания морских ядерных сил.',
      list: [
        '<b>Надводные силы:</b> тяжёлые атомные ракетные крейсеры («Пётр Великий»), авианесущие корабли («Шторм»), фрегаты, корветы и десантные корабли.',
        '<b>Подводные силы:</b> атомные ракетные подводные крейсеры стратегического назначения (РПКСН) и многоцелевые атомные и дизель-электрические подводные лодки.',
        '<b>Морская авиация и береговые войска:</b> палубная и противолодочная авиация, морская пехота (БМП-3Ф) и береговые ракетно-артиллерийские войска (комплекс А-222 «Берег»).'
      ],
      btnText: 'Перейти к кораблям ВМФ →',
      cat: 'navy'
    },
    {
      badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 04',
      title: 'Ракетные войска стратегического назначения (РВСН)',
      desc: 'Отдельный род войск Вооружённых Сил РФ и главный сухопутный компонент стратегических ядерных сил России, находящийся в постоянной боевой готовности для ядерного сдерживания и гарантированного ответного удара.',
      list: [
        '<b>Стационарная группировка:</b> тяжёлые межконтинентальные баллистические ракеты шахтного базирования с разделяющимися головными частями и гиперзвуковыми блоками «Авангард».',
        '<b>Мобильная группировка:</b> автономные пусковые установки подвижных грунтовых ракетных комплексов («Ярс»), способные скрытно менять позиции на маршрутах боевого патрулирования.'
      ],
      btnText: 'Открыть системы ПВО и ПРО →',
      cat: 'ad'
    },
    {
      badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 05',
      title: 'Воздушно-десантные войска (ВДВ)',
      desc: 'Высокомобильный отдельный род войск — резерв Верховного Главнокомандования, предназначенный для охвата противника по воздуху, десантирования в его тыл, захвата и удержания стратегических рубежей.',
      list: [
        '<b>Парашютно-десантные и десантно-штурмовые соединения:</b> оснащены авиадесантируемой бронетехникой (БТР-МДМ «Ракушка», 2С25М «Спрут-СДМ1», бронеавтомобили семейства «Тайфун-ВДВ»).',
        '<b>Аэромобильные подразделения:</b> действуют во взаимодействии с военно-транспортной авиацией (Ил-76МД) и армейскими вертолётами (Ми-8АМТШ).'
      ],
      btnText: 'Смотреть технику ВДВ в каталоге →',
      cat: 'land'
    },
    {
      badge: 'БЕСПИЛОТНЫЕ СИСТЕМЫ, СПЕЦИАЛЬНЫЕ ВОЙСКА И МТО • 06',
      title: 'Беспилотная авиация, специальные войска и МТО',
      desc: 'Подразделения, обеспечивающие современную разведку, высокоточные удары дронами, радиоэлектронное подавление, а также бесперебойную транспортную логистику и снабжение войск.',
      list: [
        '<b>Подразделения БПЛА:</b> разведывательные комплексы (ZALA 421-16Е2) и ударные барражирующие боеприпасы дальнего действия («Герань-2»).',
        '<b>Материально-техническое обеспечение (МТО):</b> автомобильные войска (КамАЗ-5350 «Мустанг», Урал-4320, автопоезда-тяжеловозы ЧМЗАП-9990), железнодорожные, дорожные и трубопроводные войска.',
        '<b>Войска РЭБ и информационного противоборства:</b> подавление систем связи, РЛС и спутниковой навигации противника.'
      ],
      btnText: 'Перейти в раздел БПЛА →',
      cat: 'uav'
    }
  ];

  box.innerHTML = `
    <div style="grid-column: 1 / -1;">
      <div style="margin-bottom: 20px;">
        <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
      </div>
      <h2 class="section-title" style="margin-bottom: 25px;">Структура Вооружённых Сил Российской Федерации</h2>
      ${blocks.map(b => `
        <div class="struct-card">
          <div class="struct-badge">${b.badge}</div>
          <h3>${b.title}</h3>
          <p>${b.desc}</p>
          <ul class="struct-list">${b.list.map(li => `<li>${li}</li>`).join('')}</ul>
          <button class="btn-go" style="width:auto; padding: 10px 20px;" onclick="showHome('${b.cat}')">${b.btnText}</button>
        </div>
      `).join('')}
    </div>
  `;

  const cards = document.querySelectorAll('.struct-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach((card, index) => {
    if (index === 0) setTimeout(() => card.classList.add('is-visible'), 60);
    else observer.observe(card);
  });

  window.scrollTo(0, 0);
}

function renderHomeView(filter = 'all') {
  document.getElementById('home-page').style.display = 'block';
  document.getElementById('tank-page').style.display = 'none';
  const bc = document.getElementById('home-bc');
  const names = {
    all: 'Главная витрина • РособоронЧПТК',
    land: `Сухопутные войска (${items.filter(x => x.cat === 'land').length} образцов)`,
    air: `Воздушно-космические силы (${items.filter(x => x.cat === 'air').length} образцов)`,
    navy: `Военно-морской флот (${items.filter(x => x.cat === 'navy').length} образца)`,
    ad: `Противовоздушная оборона (${items.filter(x => x.cat === 'ad').length} образцов)`,
    uav: `Беспилотные летательные аппараты (${items.filter(x => x.cat === 'uav').length} образца)`,
    small: `Стрелковое и переносное вооружение (${items.filter(x => x.cat === 'small').length} образца)`
  };
  if (bc) bc.innerText = names[filter] || names.all;
  const box = document.getElementById('catalog-container');
  if (!box) return;

  if (filter === 'all') {
    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="display:flex; align-items:center; gap:20px; margin-bottom:15px;">
          <h2 style="margin:0; font-size:32px; font-weight:800; color:#ffffff;">Наша продукция (${items.length} образцов)</h2>
          <a onclick="showHome('land')" style="color:#0095ff; font-size:12px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase; cursor:pointer; text-decoration:none;">ВСЕ РАЗДЕЛЫ ↗</a>
        </div>

        <div class="roe-prod-grid">
          <div class="roe-prod-card roe-land" onclick="showHome('land')">
            <svg class="clean-icon" viewBox="0 0 100 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="10" y="40" width="66" height="11" rx="5.5"/>
              <circle cx="17" cy="45.5" r="2.8"/><circle cx="27.5" cy="45.5" r="2.8"/><circle cx="38" cy="45.5" r="2.8"/>
              <circle cx="48.5" cy="45.5" r="2.8"/><circle cx="59" cy="45.5" r="2.8"/><circle cx="69" cy="45.5" r="2.8"/>
              <path d="M12 40L19 33H66L74 40"/><line x1="15" y1="37" x2="70" y2="37"/><rect x="6" y="31" width="6" height="6" rx="1"/>
              <path d="M22 33L25 25H53L62 30L58 33"/><path d="M53 25L62 30L56 32"/>
              <rect x="44" y="21" width="5" height="4"/><path d="M31 25V21H37"/><line x1="35" y1="21" x2="43" y2="19"/>
              <line x1="60" y1="28.5" x2="94" y2="27.2"/><rect x="74" y="26.5" width="7" height="3.2" rx="0.8"/>
            </svg>
            <div class="roe-prod-title">Сухопутные<br>войска</div>
          </div>

          <div class="roe-prod-card roe-air" onclick="showHome('air')">
            <svg class="clean-icon" viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M84 32L65 28L55 26L36 8L31 10L41 26L23 27L16 17L11 18L16 29L12 32L16 35L11 46L16 47L23 37L41 38L31 54L36 56L55 38L65 36L84 32Z"/>
              <path d="M56 30.5L68 32L56 33.5"/><line x1="23" y1="27" x2="23" y2="37"/><line x1="16" y1="29" x2="16" y2="35"/>
            </svg>
            <div class="roe-prod-title">Воздушно-<br>космические<br>силы</div>
          </div>

          <div class="roe-prod-card roe-navy" onclick="showHome('navy')">
            <svg class="clean-icon" viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 38H73L66 45.5H14.5L7 38Z"/><path d="M15.5 38V33.5H21.5V38"/><line x1="15.5" y1="35" x2="9.5" y2="33"/>
              <path d="M24 38V29.5H31L34.5 21.5H41.5L45 29.5H54V34H67V38"/>
              <path d="M36 21.5L38 11.5L40 21.5"/><line x1="34.5" y1="15.5" x2="41.5" y2="15.5"/><path d="M47 29.5V24.5H51V29.5"/>
            </svg>
            <div class="roe-prod-title">Военно-<br>морской флот</div>
          </div>

          <div class="roe-prod-card roe-ad" onclick="showHome('ad')">
            <svg class="clean-icon" viewBox="0 0 80 60" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="13" y="9" width="4.8" height="34"/><rect x="17.8" y="9" width="4.8" height="34"/>
              <path d="M22.6 41.5H28M34 41.5H37M43 41.5H52M58 41.5H61M67 41.5H70.5V34L65 29.5H53L50 35H22.6V41.5Z"/>
              <circle cx="31" cy="42" r="3.2" fill="#081324" stroke="currentColor"/><circle cx="40" cy="42" r="3.2" fill="#081324" stroke="currentColor"/>
              <circle cx="55" cy="42" r="3.2" fill="#081324" stroke="currentColor"/><circle cx="64" cy="42" r="3.2" fill="#081324" stroke="currentColor"/>
              <path d="M55 29.5V35H66.5"/>
            </svg>
            <div class="roe-prod-title">Противовоздушная<br>оборона</div>
          </div>

          <div class="roe-prod-card roe-uav" onclick="showHome('uav')">
            <svg class="clean-icon" viewBox="0 0 96 64" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M84 32L24 10L34 32L24 54L84 32Z"/>
              <path d="M42 25L68 32L42 39"/>
              <line x1="20" y1="24" x2="20" y2="40"/>
              <line x1="20" y1="32" x2="34" y2="32"/>
            </svg>
            <div class="roe-prod-title">Беспилотные<br>летательные аппараты</div>
          </div>

          <div class="roe-prod-card roe-small" onclick="showHome('small')">
            <svg class="clean-icon" viewBox="0 0 112 60" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 31L26 28V35L8 39V31Z"/>
              <rect x="26" y="27" width="32" height="7" rx="1"/>
              <path d="M35 34L32 44H37L40 34"/>
              <path d="M45 34C46 39 48 44 52 47L56 45C53 41 51 37 50 34"/>
              <rect x="58" y="28" width="18" height="5"/>
              <line x1="60" y1="25.5" x2="75" y2="25.5"/>
              <line x1="76" y1="30.5" x2="98" y2="30.5"/>
              <path d="M85 25V30.5"/>
              <rect x="98" y="29" width="6" height="3"/>
              <rect x="33" y="22.5" width="14" height="3.5" rx="0.8"/>
            </svg>
            <div class="roe-prod-title">Стрелковое<br>вооружение</div>
          </div>

          <div class="roe-prod-card roe-struct" onclick="showStructurePage()">
            <svg class="clean-icon" viewBox="0 0 80 68" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M29 19C29 12.5 33.8 8 40 8C46.2 8 51 12.5 51 19H29Z"/>
              <path d="M27 19H53"/>
              <path d="M32 19V24.5C32 28.8 35.5 32 40 32C44.5 32 48 28.8 48 24.5V19"/>
              <path d="M18 58V45C18 39.5 23.5 35.5 31 35.5H49C56.5 35.5 62 39.5 62 45V58"/>
              <path d="M34 35.5L40 42L46 35.5"/>
              <line x1="25" y1="43" x2="25" y2="58"/>
              <line x1="55" y1="43" x2="55" y2="58"/>
              <line x1="26" y1="53" x2="56" y2="39"/>
              <line x1="52" y1="41" x2="64" y2="35"/>
            </svg>
            <div class="roe-prod-title">Структура<br>Вооружённых Сил РФ</div>
          </div>
        </div>

        <h2 class="section-title">Комплексные решения РособоронЧПТК</h2>
        <div class="features-grid">
          <div class="feature-box">
            <div class="feature-num">01 • ПОСТАВКИ ВВТ</div>
            <h3>Современные образцы</h3>
            <p>Снабжаем подразделения новейшей техникой: основными боевыми танками, системами управления огнём, авиацией и средствами ПВО.</p>
          </div>
          <div class="feature-box">
            <div class="feature-num">02 • МОДЕРНИЗАЦИЯ</div>
            <h3>Повышение боевой эффективности</h3>
            <p>Установка тепловизионных прицелов «Сосна-У», динамической защиты 3-го поколения «Реликт» и противодроновых комплексов.</p>
          </div>
          <div class="feature-box">
            <div class="feature-num">03 • СЕРВИС И ОБУЧЕНИЕ</div>
            <h3>Подготовка экипажей</h3>
            <p>Интерактивные 3D-тренажёры, техническая документация и полное сервисное обслуживание боевых машин.</p>
          </div>
        </div>

        <h2 class="section-title">Передовые образцы вооружения</h2>
        <div class="features-grid">
          <div class="feature-box" style="cursor:pointer;" onclick="openTank('t14')">
            <div class="feature-num">СУХОПУТНЫЕ ВОЙСКА • НОВОЕ ПОКОЛЕНИЕ</div>
            <h3>Т-14 «Армата»</h3>
            <p>Основной боевой танк с необитаемой башней, изолированной бронекапсулой экипажа и комплексом активной защиты «Афганит».</p>
          </div>
          <div class="feature-box" style="cursor:pointer;" onclick="openTank('su35')">
            <div class="feature-num">ВОЗДУШНО-КОСМИЧЕСКИЕ СИЛЫ • ПОКОЛЕНИЕ 4++</div>
            <h3>Истребитель Су-35С</h3>
            <p>Сверхманёвренный многофункциональный истребитель с управляемым вектором тяги и РЛС «Ирбис» дальностью до 400 км.</p>
          </div>
          <div class="feature-box" style="cursor:pointer;" onclick="openTank('s400pu')">
            <div class="feature-num">ПРОТИВОВОЗДУШНАЯ ОБОРОНА • ДАЛЬНИЙ РУБЕЖ</div>
            <h3>ЗРС С-400 «Триумф»</h3>
            <p>Зенитная ракетная система большой дальности для поражения всех современных средств воздушно-космического нападения.</p>
          </div>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
    return;
  }

  const list = items.filter(x => x.cat === filter);
  box.innerHTML = `<div style="grid-column: 1 / -1; margin-bottom: 10px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>` +
    list.map(d => `
      <div class="tank-card" onclick="openTank('${d.id}')">
        <div class="tank-card-img">
          <span class="tank-card-tag">${d.tag}</span>
          <img src="${d.hero}" alt="${d.name}" onerror="handleImgFallback(this)">
        </div>
        <div class="tank-card-body"><div><h2>${d.name}</h2><p>${d.short}</p></div><div class="btn-go">Перейти к образцу и 3D →</div></div>
      </div>
    `).join('');
  window.scrollTo(0, 0);
}

function renderTankView(id) {
  const d = items.find(x => x.id === id) || items[0];
  currentItem = d;
  document.getElementById('home-page').style.display = 'none';
  document.getElementById('tank-page').style.display = 'block';
  document.getElementById('bc-name').innerText = d.name;
  document.getElementById('t-title').innerText = d.name;
  document.getElementById('t-short').innerText = d.short;

  const catLabels = { land: 'Сухопутные войска', air: 'Авиация ВКС', navy: 'Военно-морской флот', ad: 'Противовоздушная оборона', uav: 'БПЛА', small: 'Стрелковое вооружение' };
  const heroLeft = document.querySelector('.hero-left');
  if (heroLeft) {
    let backBtn = document.getElementById('quick-back-btn');
    if (!backBtn) {
      heroLeft.insertAdjacentHTML('afterbegin', '<div style="margin-bottom:14px;"><button id="quick-back-btn" class="ui-btn"></button></div>');
      backBtn = document.getElementById('quick-back-btn');
    }
    backBtn.innerText = `← Назад в раздел «${catLabels[d.cat] || 'Каталог'}»`;
    backBtn.onclick = () => showHome(d.cat);
  }

  const heroRight = document.querySelector('.hero-right');
  if (heroRight) {
    heroRight.innerHTML = `<img id="t-hero-img" src="${d.hero}" alt="${d.name}" style="width:100%; max-height:390px; object-fit:contain; filter:drop-shadow(0 20px 30px rgba(0,0,0,0.85));" onerror="handleImgFallback(this)">`;
  }
  document.getElementById('t-stats').innerHTML = d.stats.map(s => `<div class="stat-card"><div class="stat-val">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`).join('');

  const sb = document.querySelector('.slider-box');
  if (sb && sb.previousElementSibling) sb.previousElementSibling.style.display = 'none';

  const descParas = [...(d.fullDesc || [d.short])];
  if (descParas.length < 3 && d.specs) {
    descParas.push(`Основные тактико-технические показатели ${d.name}: ${d.specs.slice(0, 4).map(s => `${s[0]} — ${s[1]}`).join('; ')}. Конструкция комплекса адаптирована для длительной эксплуатации и высокой живучести.`);
  }
  document.getElementById('t-desc').innerHTML = descParas.map(p => `<p class="desc-text">${p}</p>`).join('');
  document.getElementById('t-table').innerHTML = d.specs.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
  window.scrollTo(0, 0);
}

window.showHome = function(filter = 'all', skipHistory = false) {
  renderHomeView(filter);
  if (!skipHistory) {
    history.pushState({ view: 'home', filter }, '', filter === 'all' ? '#home' : `#cat-${filter}`);
  }
};

window.openTank = function(id, skipHistory = false) {
  renderTankView(id);
  if (!skipHistory) {
    history.pushState({ view: 'tank', id }, '', `#item-${id}`);
  }
};

window.showStructurePage = function(skipHistory = false) {
  renderStructureView();
  if (!skipHistory) {
    history.pushState({ view: 'structure' }, '', '#structure');
  }
};

window.addEventListener('popstate', (e) => {
  const modalEl = document.getElementById('viewer-modal');
  if (modalEl && modalEl.style.display === 'block') {
    modalEl.style.display = 'none';
    document.getElementById('mv-container').innerHTML = '';
    return;
  }
  const st = e.state;
  if (!st || st.view === 'home') renderHomeView(st ? st.filter : 'all');
  else if (st.view === 'tank') renderTankView(st.id);
  else if (st.view === 'structure') renderStructureView();
});

function buildInitialHotspots(d) {
  if (d.id === 't80') {
    return `
      <button class="hotspot" slot="hotspot-turret" data-position="0m 1.75m 0.2m" data-normal="0m 1m 0m"><div class="card"><span class="title">Башня и прицел «Сосна-У»</span><ul><li><b>Броня:</b> Литая сталь + корундовые ячейки</li><li><b>Прицел:</b> «Сосна-У» (тепловизор, АСЦ до 5000 м)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-gun" data-position="0m 1.45m 2.6m" data-normal="0m 1m 0m"><div class="card"><span class="title">125-мм пушка 2А46М-4</span><ul><li><b>Боекомплект:</b> 45 выстрелов (28 в МЗ)</li><li><b>Снаряды:</b> БОПС «Свинец-1/2», ПТУР «Инвар»</li></ul></div></button>
      <button class="hotspot" slot="hotspot-hull" data-position="0m 1.1m -1.8m" data-normal="0m 1m 0m"><div class="card"><span class="title">Корпус, борта и ГТД-1250</span><ul><li><b>Лоб / Борт:</b> 5-слойная ВЛД / 80-мм борт + экраны</li><li><b>Двигатель:</b> ГТД-1250 (1250 л.с.)</li></ul></div></button>
      <button class="hotspot" slot="hotspot-era" data-position="1.35m 0.95m 0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Встроенная ДЗ «Реликт»</span><ul><li><b>Элементы:</b> 4С23 и 4С24</li><li><b>Защита:</b> Снижает пробитие БОПС до 50%</li></ul></div></button>
      <button class="hotspot" slot="hotspot-tracks" data-position="1.4m 0.45m -0.5m" data-normal="1m 0m 0m"><div class="card"><span class="title">Ходовая часть с РМШ</span><ul><li><b>Трансмиссия:</b> 4 вперёд / 1 назад</li></ul></div></button>
      <button class="hotspot" slot="hotspot-mg" data-position="-0.45m 2.25m -0.15m" data-normal="0m 1m 0m"><div class="card"><span class="title">12,7-мм пулемёт НСВТ «Утёс»</span><ul><li><b>Скорострельность:</b> 700–800 выстр./мин</li></ul></div></button>
      <button class="hotspot" slot="hotspot-slat" data-position="0m 1.15m -3.3m" data-normal="0m 0m -1m"><div class="card"><span class="title">Решётчатые экраны</span><ul><li><b>Назначение:</b> Защита кормы и МТО от РПГ и ПТУР</li></ul></div></button>
    `;
  }
  const limit = d.cat === 'navy' ? 8 : 6;
  const cards = (d.specs || []).slice(0, limit);
  return cards.map((c, i) => `<button class="hotspot" slot="hotspot-${i + 1}" data-position="0m 1m 0m" data-normal="0m 1m 0m"><div class="card"><span class="title">${c[0]}</span><ul><li>${c[1]}</li></ul></div></button>`).join('');
}

const modal = document.getElementById('viewer-modal');
const mvBox = document.getElementById('mv-container');

window.launch3DViewer = function(customSrc) {
  const modelSrc = customSrc || currentItem.model;
  if (!modelSrc) return;
  modal.style.display = 'block';
  const isGreenPaint = currentItem.id === 'bmp3f' || currentItem.id === 'sprut' || currentItem.id === 'chmzap';
  const exp = isGreenPaint ? '0.78' : '1.15';

  mvBox.innerHTML = `
    <div id="custom-loader" style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);width:320px;text-align:center;background:rgba(6,10,16,0.95);padding:22px;border:1px solid #00b4ff;z-index:200;">
      <div id="prog-text" style="color:#00b4ff;font-size:13px;font-weight:bold;margin-bottom:12px;">Загрузка 3D-модели: 0%</div>
      <div style="width:100%;height:6px;background:#112a47;"><div id="update-bar" style="width:5%;height:100%;background:#00b4ff;"></div></div>
    </div>
    <model-viewer id="mv-full" src="${modelSrc}" camera-controls interaction-prompt="none" shadow-intensity="0.6" exposure="${exp}" style="width:100%;height:100%;background:radial-gradient(circle,#0f233d 0%,#050910 100%);">${buildInitialHotspots(currentItem)}</model-viewer>
  `;

  const mvEl = document.getElementById('mv-full');
  mvEl.addEventListener('error', () => {
    if (mvEl.src.includes('jsdelivr')) {
      const filePart = decodeURIComponent(mvEl.src.split('@main/')[1] || '');
      if (filePart) mvEl.src = './' + filePart;
    }
  });
  mvEl.addEventListener('progress', (e) => {
    const p = Math.round(e.detail.totalProgress * 100);
    const bar = document.getElementById('update-bar');
    const txt = document.getElementById('prog-text');
    if (bar) bar.style.width = p + '%';
    if (txt) txt.innerText = p < 55 ? `Загрузка файла 3D: ${p}%` : 'Построение 3D-сцены и текстур...';
  });
  mvEl.addEventListener('load', () => {
    const loader = document.getElementById('custom-loader');
    if (loader) loader.style.display = 'none';
    if (isGreenPaint && mvEl.model && mvEl.model.materials) {
      mvEl.model.materials.forEach(m => {
        if (m.pbrMetallicRoughness) {
          m.pbrMetallicRoughness.setBaseColorFactor([0.08, 0.13, 0.07, 1.0]);
          m.pbrMetallicRoughness.setMetallicFactor(0.18);
          m.pbrMetallicRoughness.setRoughnessFactor(0.82);
        }
      });
    }
    if (currentItem.id === 't80') return;
    const s = mvEl.getDimensions(), c = mvEl.getBoundingBoxCenter(), xLong = s.x > s.z;
    const baseOff = currentItem.cat === 'navy'
      ? (xLong
          ? [[0.46,0.14,0],[0.30,0.16,0.22],[0.15,0.28,0],[0.0,0.45,0],[-0.15,0.28,-0.22],[-0.30,0.18,0],[-0.45,0.14,0.18],[0.05,0.12,-0.32]]
          : [[0,0.14,0.46],[0.22,0.16,0.30],[0,0.28,0.15],[0,0.45,0],[-0.22,0.28,-0.15],[0,0.18,-0.30],[0.18,0.14,-0.45],[-0.32,0.12,0.05]])
      : (xLong
          ? [[0.44,0.12,0],[0.05,0.12,0.38],[0.05,0.12,-0.38],[0,0.34,0],[-0.44,0.32,0],[0.12,-0.24,0]]
          : [[0,0.12,0.44],[0.38,0.12,0.05],[-0.38,0.12,0.05],[0,0.34,0],[0,0.32,-0.44],[0,-0.24,0.12]]);
    mvEl.querySelectorAll('.hotspot').forEach((sp, i) => {
      const o = baseOff[i % baseOff.length];
      const pos = `${(c.x + s.x * o[0]).toFixed(2)}m ${(c.y + s.y * o[1]).toFixed(2)}m ${(c.z + s.z * o[2]).toFixed(2)}m`;
      sp.setAttribute('data-position', pos);
      if (mvEl.updateHotspot) mvEl.updateHotspot({ name: sp.getAttribute('slot'), position: pos });
    });
  });
};

document.getElementById('open-3d').onclick = function() { window.launch3DViewer(); };
document.getElementById('close-3d').onclick = function() { modal.style.display = 'none'; mvBox.innerHTML = ''; };

history.replaceState({ view: 'home', filter: 'all' }, '', '#home');
renderHomeView('all');
(function upgradePvoAndStructure() {
  if (typeof items !== 'undefined') {
    const pvoFixes = {
      derivatsiya: CDN_ROOT + 'img/00080938.jpg',
      s300v: CDN_ROOT + 'img/s300v.jpg',
      tunguska: CDN_ROOT + 'img/zprk-m1-tungusk.jpg',
      torm2: CDN_ROOT + 'img/VDay_Parade_Rehearsal_Moscow04.jpg'
    };
    Object.entries(pvoFixes).forEach(([id, src]) => {
      const obj = items.find(x => x.id === id);
      if (obj) obj.hero = src;
    });
  }

  const sideAnimCss = document.createElement('style');
  sideAnimCss.textContent = `
    .struct-side-wrapper { overflow-x: hidden; padding: 6px 4px; }
    .struct-card {
      opacity: 0 !important;
      transition: opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s, box-shadow 0.3s !important;
    }
    .struct-card.from-left { transform: translateX(-85px) !important; }
    .struct-card.from-right { transform: translateX(85px) !important; }
    .struct-card.is-visible {
      opacity: 1 !important;
      transform: translateX(0) !important;
    }
    .struct-subgrid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 12px;
      margin: 14px 0 18px;
    }
    .struct-subbox {
      background: rgba(0, 180, 255, 0.06);
      border: 1px solid rgba(0, 180, 255, 0.25);
      border-left: 3px solid #00b4ff;
      padding: 12px 14px;
      font-size: 13.5px;
      line-height: 1.55;
      color: #c8def5;
    }
    .struct-subbox b {
      display: block;
      color: #ffffff;
      font-size: 14px;
      margin-bottom: 4px;
    }
  `;
  document.head.appendChild(sideAnimCss);

  window.showStructurePage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Структура Вооружённых Сил Российской Федерации';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    const blocks = [
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 01',
        title: 'Сухопутные войска (СВ)',
        desc: 'Самый многочисленный и разнообразный по вооружению вид Вооружённых Сил РФ, предназначенный для ведения боевых действий преимущественно на суше, отражения агрессии противника на континентальных театрах военных действий и удержания занимаемых районов.',
        subs: [
          ['Мотострелковые войска', 'Самый многочисленный род войск, составляющий основу общевойсковых соединений. Оснащён БМП-3, БТР-82АТ, бронеавтомобилями «Тайфун-К» и современным стрелковым оружием (АК-103, СВД, ПТРК «Корнет»).'],
          ['Танковые войска', 'Главная ударная сила Сухопутных войск, обладающая высокой подвижностью, бронезащитой и огневой мощью (ОБТ Т-14 «Армата», Т-90М «Прорыв», Т-80БВМ, Т-72Б3М, БМПТ «Терминатор»).'],
          ['Ракетные войска и артиллерия (РВиА)', 'Основное средство огневого и ядерного поражения противника на тактическую и оперативную глубину (ОТРК «Искандер-М», САУ «Коалиция-СВ», «Хоста», ТОС-1А «Солнцепёк», РСЗО «Ураган»).'],
          ['Войска ПВО Сухопутных войск', 'Прикрывают войска и объекты от ударов с воздуха на марше и во всех видах боя (ЗРК «Бук-М3», «Тор-М2», ЗПРК «Тунгуска», ЗАК «Деривация-ПВО»).'],
          ['Разведывательные войска и спецназ', 'Добывают сведения о противнике в тактической и оперативной глубине (БРДМ-2, разведывательные БПЛА ZALA, комплексы радиоразведки).'],
          ['Инженерные войска, РХБЗ и связь', 'Инженерное обеспечение боя и разминирование (УР-77 «Метеорит»), радиационная, химическая и биологическая защита, а также развёртывание защищённых систем управления и связи.']
        ],
        btnText: 'Перейти к технике Сухопутных войск →',
        cat: 'land'
      },
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 02',
        title: 'Воздушно-космические силы (ВКС)',
        desc: 'Вид Вооружённых Сил РФ, созданный для защиты государственных интересов в воздушно-космической сфере, завоевания господства в воздухе, прикрытия важнейших объектов страны и нанесения высокоточных ударов по объектам противника.',
        subs: [
          ['Дальняя и военно-транспортная авиация', 'Стратегические ракетоносцы-бомбардировщики (Ту-95МС, Ту-22М3) для поражения целей на межконтинентальной дальности и тяжёлые транспортные самолёты (Ил-76МД) для переброски войск и техники.'],
          ['Оперативно-тактическая авиация', 'Многофункциональные сверхманёвренные истребители поколения 4++ (Су-35С, МиГ-35) и бронированные штурмовики (Су-25 «Грач») для борьбы за господство в воздухе и поддержки войск.'],
          ['Армейская авиация', 'Разведывательно-ударные и транспортно-боевые вертолёты (Ка-52 «Аллигатор», Ми-28НМ, Ми-35М, Ми-24, Ми-8АМТШ), действующие непосредственно над полем боя.'],
          ['Войска ПВО-ПРО', 'Зенитные ракетные и радиотехнические войска, обеспечивающие противовоздушную и противоракетную оборону страны (ЗРС С-400 «Триумф», С-350 «Витязь», ЗРПК «Панцирь-С1»).'],
          ['Космические войска', 'Управление орбитальной группировкой космических аппаратов разведки, связи и навигации ГЛОНАСС, а также система предупреждения о ракетном нападении (СПРН).']
        ],
        btnText: 'Перейти к авиации ВКС →',
        cat: 'air'
      },
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 03',
        title: 'Военно-Морской Флот (ВМФ)',
        desc: 'Вид Вооружённых Сил РФ, предназначенный для вооружённой защиты интересов России в Мировом океане, поддержания стратегической стабильности, нанесения ударов по морским и береговым объектам и защиты морских коммуникаций.',
        subs: [
          ['Надводные силы', 'Океанские ракетные крейсеры (ТАРКР «Пётр Великий»), перспективные авианосцы («Шторм»), фрегаты, корветы, большие десантные корабли и тральщики.'],
          ['Подводные силы', 'Атомные подводные крейсеры стратегического назначения (РПКСН) — морской компонент ядерной триады, а также многоцелевые атомные и дизель-электрические подлодки.'],
          ['Морская авиация', 'Палубные истребители, противолодочная авиация (вертолёты Ка-27), морские ракетоносцы и беспилотная авиация флота.'],
          ['Береговые войска ВМФ', 'Подразделения морской пехоты (БМП-3Ф), предназначенные для морских десантов, и береговые ракетно-артиллерийские войска (самоходный комплекс А-222 «Берег»).']
        ],
        btnText: 'Перейти к кораблям ВМФ →',
        cat: 'navy'
      },
      {
        badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 04',
        title: 'Ракетные войска стратегического назначения (РВСН)',
        desc: 'Отдельный род войск Вооружённых Сил РФ и главный наземный компонент стратегических ядерных сил России, находящийся в постоянной боевой готовности для ядерного сдерживания и гарантированного ответного удара.',
        subs: [
          ['Стационарная ракетная группировка', 'Ракетные дивизии, вооружённые тяжёлыми межконтинентальными баллистическими ракетами шахтного базирования с разделяющимися головными частями и гиперзвуковыми блоками «Авангард».'],
          ['Подвижная грунтовая группировка', 'Автономные пусковые установки подвижных грунтовых ракетных комплексов («Ярс»), способные скрытно менять позиции на маршрутах боевого патрулирования.']
        ],
        btnText: 'Открыть системы ПВО и ПРО →',
        cat: 'ad'
      },
      {
        badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 05',
        title: 'Воздушно-десантные войска (ВДВ)',
        desc: 'Высокомобильный отдельный род войск — резерв Верховного Главнокомандования, предназначенный для охвата противника по воздуху, десантирования в его тыл, захвата и удержания важных рубежей и объектов.',
        subs: [
          ['Парашютно-десантные и десантно-штурмовые соединения', 'Элитные мобильные подразделения, оснащённые авиадесантируемой бронетехникой (2С25М «Спрут-СДМ1», БТР-МДМ «Ракушка», бронеавтомобили «Тайфун-ВДВ»).'],
          ['Артиллерия и ПВО ВДВ', 'Авиадесантируемые самоходные артиллерийские орудия, миномёты, противотанковые комплексы «Корнет» и переносные/самоходные средства ПВО.']
        ],
        btnText: 'Смотреть технику ВДВ в каталоге →',
        cat: 'land'
      },
      {
        badge: 'БЕСПИЛОТНЫЕ СИСТЕМЫ, СПЕЦИАЛЬНЫЕ ВОЙСКА И МТО • 06',
        title: 'Войска БПЛА, специальные войска и МТО',
        desc: 'Рода войск и службы, обеспечивающие современную воздушную разведку и удары беспилотниками, радиоэлектронное превосходство, а также бесперебойную транспортную логистику и снабжение действующей армии.',
        subs: [
          ['Подразделения беспилотных летательных аппаратов', 'Разведывательные комплексы среднего и дальнего радиуса действия (ZALA 421-16Е2) и ударные барражирующие боеприпасы («Герань-2»).'],
          ['Материально-техническое обеспечение (МТО)', 'Автомобильные войска (КамАЗ-5350 «Мустанг», Урал-4320, автопоезда-тяжеловозы ЧМЗАП-9990), железнодорожные, дорожные и трубопроводные войска.'],
          ['Войска радиоэлектронной борьбы (РЭБ)', 'Подавление систем связи, радиолокационных станций, спутниковой навигации и каналов управления БПЛА противника.']
        ],
        btnText: 'Перейти в раздел БПЛА →',
        cat: 'uav'
      }
    ];

    box.innerHTML = `
      <div class="struct-side-wrapper" style="grid-column: 1 / -1;">
        <div style="margin-bottom: 20px;">
          <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
        </div>
        <h2 class="section-title" style="margin-bottom: 25px;">Структура Вооружённых Сил Российской Федерации</h2>
        ${blocks.map((b, idx) => `
          <div class="struct-card ${idx % 2 === 0 ? 'from-left' : 'from-right'}">
            <div class="struct-badge">${b.badge}</div>
            <h3>${b.title}</h3>
            <p>${b.desc}</p>
            <div class="struct-subgrid">
              ${b.subs.map(s => `<div class="struct-subbox"><b>${s[0]}</b>${s[1]}</div>`).join('')}
            </div>
            <button class="btn-go" style="width:auto; padding: 10px 20px;" onclick="showHome('${b.cat}')">${b.btnText}</button>
          </div>
        `).join('')}
      </div>
    `;

    // Плавный выезд с боков при прокрутке вниз и обратный уезд в стороны при прокрутке вверх
    const cards = document.querySelectorAll('.struct-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.14 });

    cards.forEach((card) => observer.observe(card));
    window.scrollTo(0, 0);

    if (!skipHistory) {
      history.pushState({ view: 'structure' }, '', '#structure');
    }
  };
})();
(function fixAllImageExtensions() {
  window.handleImgFallback = function(imgEl) {
    const exts = ['.jpg', '.webp', '.jpeg', '.png', '.JPG', '.WEBP'];
    const step = Number(imgEl.dataset.fallbackStep || '0');
    const urlPart = (imgEl.src.split('/img/')[1] || '').split('?')[0];
    if (!urlPart) return;

    const rawName = decodeURIComponent(urlPart);
    const baseName = rawName.replace(/\.[^.]+$/, '');

    if (step === 0) {
      imgEl.dataset.fallbackStep = '1';
      imgEl.src = './img/' + encodeURIComponent(rawName);
      return;
    }

    const extIdx = step - 1;
    if (extIdx < exts.length) {
      imgEl.dataset.fallbackStep = String(step + 1);
      imgEl.src = CDN_ROOT + 'img/' + encodeURIComponent(baseName + exts[extIdx]);
    } else if (extIdx < exts.length * 2) {
      const localIdx = extIdx - exts.length;
      imgEl.dataset.fallbackStep = String(step + 1);
      imgEl.src = './img/' + encodeURIComponent(baseName + exts[localIdx]);
    }
  };
})();
(function rebuildStructureStepByClick() {
  const stepCss = document.createElement('style');
  stepCss.textContent = `
    .struct-side-wrapper { overflow-x: hidden; padding: 6px 4px; }
    .struct-card {
      background: linear-gradient(160deg, #0b1829 0%, #060d17 100%) !important;
      border: 1px solid #183d66 !important;
      border-left: 5px solid #00b4ff !important;
      padding: 26px 30px !important;
      margin-bottom: 24px !important;
      clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%) !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.65) !important;
      opacity: 0 !important;
      cursor: pointer !important;
      user-select: none;
      transition: opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s, box-shadow 0.3s !important;
    }
    .struct-card.from-left { transform: translateX(-80px) !important; }
    .struct-card.from-right { transform: translateX(80px) !important; }
    .struct-card.is-visible {
      opacity: 1 !important;
      transform: translateX(0) !important;
    }
    .struct-card:hover {
      border-color: #00b4ff !important;
      box-shadow: 0 0 32px rgba(0, 180, 255, 0.32) !important;
    }
    .struct-header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .struct-step-counter {
      background: rgba(0, 180, 255, 0.12);
      border: 1px solid #00b4ff;
      color: #00b4ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 1px;
      padding: 8px 14px;
      text-transform: uppercase;
      white-space: nowrap;
      transition: 0.25s;
    }
    .struct-card:hover .struct-step-counter {
      background: #00b4ff;
      color: #050910;
    }
    .struct-subgrid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 12px;
      margin-top: 18px;
    }
    .struct-subbox {
      display: none;
      background: rgba(0, 180, 255, 0.07);
      border: 1px solid rgba(0, 180, 255, 0.35);
      border-left: 3px solid #00b4ff;
      padding: 14px 16px;
      font-size: 13.5px;
      line-height: 1.55;
      color: #d4e6f9;
      opacity: 0;
      transform: scale(0.92) translateY(14px);
      transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .struct-subbox.revealed {
      display: block;
      opacity: 1;
      transform: scale(1) translateY(0);
    }
    .struct-subbox b {
      display: block;
      color: #00b4ff;
      font-size: 14.5px;
      margin-bottom: 5px;
    }
    .struct-cat-btn-wrap {
      display: none;
      margin-top: 18px;
    }
    .struct-cat-btn-wrap.revealed {
      display: block;
    }
  `;
  document.head.appendChild(stepCss);

  window.revealNextSubBox = function(cardEl, evt) {
    if (evt && evt.target && evt.target.closest('button')) return;

    const boxes = Array.from(cardEl.querySelectorAll('.struct-subbox'));
    const counter = cardEl.querySelector('.struct-step-counter');
    const btnWrap = cardEl.querySelector('.struct-cat-btn-wrap');
    const currentStep = Number(cardEl.dataset.step || '0');

    if (currentStep < boxes.length) {
      const nextBox = boxes[currentStep];
      nextBox.style.display = 'block';
      requestAnimationFrame(() => {
        nextBox.classList.add('revealed');
      });
      const newStep = currentStep + 1;
      cardEl.dataset.step = String(newStep);

      if (newStep < boxes.length) {
        if (counter) counter.innerText = `Кликните для след. блока (${newStep} / ${boxes.length}) +`;
      } else {
        if (counter) counter.innerText = `Открыты все (${boxes.length} / ${boxes.length}) • Клик — свернуть`;
        if (btnWrap) btnWrap.classList.add('revealed');
      }
    } else {
      // Если открыты все — по клику сворачиваем обратно в 0
      boxes.forEach(b => {
        b.classList.remove('revealed');
        b.style.display = 'none';
      });
      if (btnWrap) btnWrap.classList.remove('revealed');
      cardEl.dataset.step = '0';
      if (counter) counter.innerText = `Кликните мышкой (0 / ${boxes.length}) +`;
    }
  };

  window.showStructurePage = function(skipHistory = false) {
    const homeEl = document.getElementById('home-page');
    const tankEl = document.getElementById('tank-page');
    if (homeEl) homeEl.style.display = 'block';
    if (tankEl) tankEl.style.display = 'none';

    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Структура Вооружённых Сил Российской Федерации';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    const blocks = [
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 01',
        title: 'Сухопутные войска (СВ)',
        desc: 'Самый многочисленный и разнообразный по вооружению вид Вооружённых Сил РФ, предназначенный для ведения боевых действий преимущественно на суше и отражения агрессии на континентальных театрах военных действий.',
        subs: [
          ['01 • Мотострелковые войска', 'Самый многочисленный род войск, составляющий основу общевойсковых соединений. Оснащён БМП-3, БТР-82АТ, бронеавтомобилями «Тайфун-К» и стрелковым оружием (АК-103, ПТРК «Корнет»).'],
          ['02 • Танковые войска', 'Главная ударная сила Сухопутных войск, обладающая высокой подвижностью, бронезащитой и огневой мощью (ОБТ Т-14 «Армата», Т-90М «Прорыв», Т-80БВМ, Т-72Б3М, БМПТ «Терминатор»).'],
          ['03 • Ракетные войска и артиллерия (РВиА)', 'Основное средство огневого поражения противника на тактическую и оперативную глубину (ОТРК «Искандер-М», САУ «Коалиция-СВ», «Хоста», РСЗО «Ураган»).'],
          ['04 • Войска ПВО Сухопутных войск', 'Прикрывают войска и объекты от ударов с воздуха на марше и во всех видах боя (ЗРК «Бук-М3», «Тор-М2», ЗПРК «Тунгуска», ЗАК «Деривация-ПВО»).'],
          ['05 • Разведывательные войска и спецназ', 'Добывают сведения о противнике в тактической и оперативной глубине (БРДМ-2, разведывательные БПЛА ZALA, комплексы радиоразведки).'],
          ['06 • Инженерные войска, РХБЗ и связь', 'Инженерное обеспечение боя и разминирование (УР-77 «Метеорит»), радиационная, химическая и биологическая защита (включая огнемётные подразделения с ТОС-1А «Солнцепёк»), а также системы связи.']
        ],
        btnText: 'Перейти к технике Сухопутных войск →',
        cat: 'land'
      },
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 02',
        title: 'Воздушно-космические силы (ВКС)',
        desc: 'Вид Вооружённых Сил РФ, созданный для защиты государственных интересов в воздушно-космической сфере, завоевания господства в воздухе, прикрытия важнейших объектов страны и нанесения высокоточных ударов.',
        subs: [
          ['01 • Дальняя и военно-транспортная авиация', 'Стратегические ракетоносцы-бомбардировщики (Ту-95МС, Ту-22М3) для поражения целей на межконтинентальной дальности и тяжёлые транспортные самолёты (Ил-76МД) для переброски войск и техники.'],
          ['02 • Оперативно-тактическая авиация', 'Многофункциональные сверхманёвренные истребители поколения 4++ (Су-35С, МиГ-35) и бронированные штурмовики (Су-25 «Грач»).'],
          ['03 • Армейская авиация', 'Разведывательно-ударные и транспортно-боевые вертолёты (Ка-52 «Аллигатор», Ми-28НМ, Ми-35М, Ми-24, Ми-8АМТШ), действующие непосредственно над полем боя.'],
          ['04 • Войска ПВО-ПРО', 'Зенитные ракетные и радиотехнические войска, обеспечивающие противовоздушную и противоракетную оборону страны (ЗРС С-400 «Триумф», С-350 «Витязь», ЗРПК «Панцирь-С1»).'],
          ['05 • Космические войска', 'Управление орбитальной группировкой космических аппаратов разведки, связи и навигации ГЛОНАСС, а также система предупреждения о ракетном нападении (СПРН).']
        ],
        btnText: 'Перейти к авиации ВКС →',
        cat: 'air'
      },
      {
        badge: 'ВИД ВООРУЖЁННЫХ СИЛ • 03',
        title: 'Военно-Морской Флот (ВМФ)',
        desc: 'Вид Вооружённых Сил РФ, предназначенный для вооружённой защиты интересов России в Мировом океане, поддержания стратегической стабильности и нанесения ударов по морским и береговым объектам.',
        subs: [
          ['01 • Надводные силы', 'Океанские ракетные крейсеры (ТАРКР «Пётр Великий»), перспективные авианосцы («Шторм»), фрегаты, корветы, большие десантные корабли и тральщики.'],
          ['02 • Подводные силы', 'Атомные подводные крейсеры стратегического назначения (РПКСН) — морской компонент ядерной триады, а также многоцелевые атомные и дизель-электрические подлодки.'],
          ['03 • Морская авиация', 'Палубные истребители, противолодочная авиация (вертолёты Ка-27), морские ракетоносцы и беспилотная авиация флота.'],
          ['04 • Береговые войска ВМФ', 'Подразделения морской пехоты (БМП-3Ф), предназначенные для морских десантов, и береговые ракетно-артиллерийские войска (самоходный комплекс А-222 «Берег»).']
        ],
        btnText: 'Перейти к кораблям ВМФ →',
        cat: 'navy'
      },
      {
        badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 04',
        title: 'Ракетные войска стратегического назначения (РВСН)',
        desc: 'Отдельный род войск Вооружённых Сил РФ и главный наземный компонент стратегических ядерных сил России, находящийся в постоянной боевой готовности для ядерного сдерживания.',
        subs: [
          ['01 • Стационарная ракетная группировка', 'Ракетные дивизии, вооружённые тяжёлыми межконтинентальными баллистическими ракетами шахтного базирования с разделяющимися головными частями и гиперзвуковыми блоками «Авангард».'],
          ['02 • Подвижная грунтовая группировка', 'Автономные пусковые установки подвижных грунтовых ракетных комплексов («Ярс»), способные скрытно менять позиции на маршрутах боевого патрулирования.']
        ],
        btnText: 'Открыть системы ПВО и ПРО →',
        cat: 'ad'
      },
      {
        badge: 'САМОСТОЯТЕЛЬНЫЙ РОД ВОЙСК • 05',
        title: 'Воздушно-десантные войска (ВДВ)',
        desc: 'Высокомобильный отдельный род войск — резерв Верховного Главнокомандования, предназначенный для охвата противника по воздуху, десантирования в его тыл и удержания важных рубежей.',
        subs: [
          ['01 • Парашютно-десантные и десантно-штурмовые соединения', 'Элитные мобильные подразделения, оснащённые авиадесантируемой бронетехникой (2С25М «Спрут-СДМ1», БТР-МДМ «Ракушка», бронеавтомобили «Тайфун-ВДВ»).'],
          ['02 • Артиллерия и ПВО ВДВ', 'Авиадесантируемые самоходные артиллерийские орудия, миномёты, противотанковые комплексы «Корнет» и переносные/самоходные средства ПВО.']
        ],
        btnText: 'Смотреть технику ВДВ в каталоге →',
        cat: 'land'
      },
      {
        badge: 'БЕСПИЛОТНЫЕ СИСТЕМЫ, СПЕЦИАЛЬНЫЕ ВОЙСКА И МТО • 06',
        title: 'Войска БПЛА, специальные войска и МТО',
        desc: 'Рода войск и службы, обеспечивающие современную воздушную разведку и удары беспилотниками, радиоэлектронное превосходство, а также бесперебойную транспортную логистику и снабжение.',
        subs: [
          ['01 • Подразделения беспилотных летательных аппаратов', 'Разведывательные комплексы среднего и дальнего радиуса действия (ZALA 421-16Е2) и ударные барражирующие боеприпасы («Герань-2»).'],
          ['02 • Материально-техническое обеспечение (МТО)', 'Автомобильные войска (КамАЗ-5350 «Мустанг», Урал-4320, автопоезда-тяжеловозы ЧМЗАП-9990), железнодорожные, дорожные и трубопроводные войска.'],
          ['03 • Войска радиоэлектронной борьбы (РЭБ)', 'Подавление систем связи, радиолокационных станций, спутниковой навигации и каналов управления БПЛА противника.']
        ],
        btnText: 'Перейти в раздел БПЛА →',
        cat: 'uav'
      }
    ];

    box.innerHTML = `
      <div class="struct-side-wrapper" style="grid-column: 1 / -1;">
        <div style="margin-bottom: 20px;">
          <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
        </div>
        <h2 class="section-title" style="margin-bottom: 10px;">Структура Вооружённых Сил Российской Федерации</h2>
        <p style="color:#8fb3d9; font-size:14px; margin-bottom:24px;">Листайте вниз и нажимайте мышкой по карточке — с каждым кликом внутри неё будут по очереди появляться входящие рода войск и службы.</p>
        ${blocks.map((b, idx) => `
          <div class="struct-card ${idx % 2 === 0 ? 'from-left' : 'from-right'}" data-step="0" onclick="revealNextSubBox(this, event)">
            <div class="struct-header-row">
              <div>
                <div class="struct-badge">${b.badge}</div>
                <h3 style="margin-bottom:6px;">${b.title}</h3>
              </div>
              <div class="struct-step-counter">Кликните мышкой (0 / ${b.subs.length}) +</div>
            </div>
            <p style="margin-bottom:0;">${b.desc}</p>
            <div class="struct-subgrid">
              ${b.subs.map(s => `<div class="struct-subbox"><b>${s[0]}</b>${s[1]}</div>`).join('')}
            </div>
            <div class="struct-cat-btn-wrap">
              <button class="btn-go" style="width:auto; padding: 10px 20px;" onclick="showHome('${b.cat}')">${b.btnText}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    const cards = box.querySelectorAll('.struct-card');
    if (cards.length > 0) {
      setTimeout(() => cards[0].classList.add('is-visible'), 50);
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      }, { threshold: 0.1 });
      cards.forEach((card) => observer.observe(card));
    } else {
      cards.forEach((card) => card.classList.add('is-visible'));
    }

    window.scrollTo(0, 0);
    if (!skipHistory) {
      history.pushState({ view: 'structure' }, '', '#structure');
    }
  };

  if (location.hash === '#structure') {
    window.showStructurePage(true);
  }
})();
(function fixAk103ModelPath() {
  if (typeof items !== 'undefined') {
    const ak = items.find(x => x.id === 'ak103');
    if (ak) {
      ak.model = CDN_ROOT + 'ak_103.glb';
    }
  }
})();
(function switchCdnToChptk() {
  const newCdn = ['https://', 'cdn.jsdelivr', '.net/gh/rosoboron-chptk/tanks-3d@main/'].join('');
  const oldCdn = ['https://', 'cdn.jsdelivr', '.net/gh/rosoboron-cptk/tanks-3d@main/'].join('');
  if (typeof items !== 'undefined') {
    items.forEach(item => {
      if (item.model) item.model = item.model.replace(oldCdn, newCdn);
      if (item.hero) item.hero = item.hero.replace(oldCdn, newCdn);
    });
  }
})();
(function enableNewYearDecor() {
  const nyCss = document.createElement('style');
  nyCss.textContent = `
    .ny-garland {
      width: 100%;
      height: 26px;
      display: flex;
      justify-content: space-around;
      align-items: flex-start;
      overflow: hidden;
      pointer-events: none;
      position: relative;
      z-index: 44;
      margin-top: -2px;
      border-top: 1px solid rgba(0, 180, 255, 0.35);
    }
    .ny-bulb {
      width: 10px;
      height: 14px;
      border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%;
      margin-top: 4px;
      position: relative;
      animation: nyBlink 1.8s infinite alternate ease-in-out;
    }
    .ny-bulb::before {
      content: "";
      position: absolute;
      top: -4px;
      left: 3px;
      width: 4px;
      height: 4px;
      background: #1a2b40;
    }
    .ny-bulb:nth-child(4n+1) { background: #00b4ff; box-shadow: 0 0 12px #00b4ff, 0 0 22px #00b4ff; animation-delay: 0s; }
    .ny-bulb:nth-child(4n+2) { background: #2ecc71; box-shadow: 0 0 12px #2ecc71, 0 0 22px #2ecc71; animation-delay: 0.45s; }
    .ny-bulb:nth-child(4n+3) { background: #facc15; box-shadow: 0 0 12px #facc15, 0 0 22px #facc15; animation-delay: 0.9s; }
    .ny-bulb:nth-child(4n+4) { background: #f43f5e; box-shadow: 0 0 12px #f43f5e, 0 0 22px #f43f5e; animation-delay: 1.35s; }
    @keyframes nyBlink {
      0% { opacity: 0.35; transform: scale(0.9); }
      100% { opacity: 1; transform: scale(1.12); }
    }

    #ny-snow-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 90;
    }

    .ny-tree-badge {
      position: absolute;
      right: 26px;
      bottom: 18px;
      width: 64px;
      height: 78px;
      pointer-events: none;
      filter: drop-shadow(0 0 14px rgba(0, 180, 255, 0.65));
      opacity: 0.92;
    }

    .ny-toggle-btn {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 140;
      background: rgba(6, 13, 24, 0.92);
      border: 1px solid #00b4ff;
      color: #00b4ff;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.8px;
      padding: 8px 14px;
      cursor: pointer;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(0, 180, 255, 0.3);
      transition: 0.25s;
    }
    .ny-toggle-btn:hover {
      background: #00b4ff;
      color: #050910;
    }

    body.ny-off .ny-garland,
    body.ny-off #ny-snow-canvas,
    body.ny-off .ny-tree-badge {
      display: none !important;
    }
  `;
  document.head.appendChild(nyCss);

  // 1. Неоновая гирлянда под бегущей строкой
  const ticker = document.querySelector('.neon-ticker');
  if (ticker) {
    const track = ticker.querySelector('.ticker-track span');
    if (track && !track.innerText.includes('НОВЫМ ГОДОМ')) {
      track.innerText = '❄️ С НАСТУПАЮЩИМ НОВЫМ ГОДОМ! • ' + track.innerText + ' ❄️';
    }
    const garland = document.createElement('div');
    garland.className = 'ny-garland';
    const bulbCount = Math.max(18, Math.floor(window.innerWidth / 48));
    garland.innerHTML = Array.from({ length: bulbCount }, () => '<div class="ny-bulb"></div>').join('');
    ticker.insertAdjacentElement('afterend', garland);
  }

  // 2. Контурная неоновая ёлочка со звездой и шариками в углу баннера
  const banner = document.querySelector('.home-banner');
  if (banner) {
    banner.style.position = 'relative';
    banner.insertAdjacentHTML('beforeend', `
      <svg class="ny-tree-badge" viewBox="0 0 64 78" fill="none" stroke="#00b4ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="32,4 34.5,10 41,10.5 36,14.5 37.5,21 32,17.5 26.5,21 28,14.5 23,10.5 29.5,10" stroke="#facc15" fill="rgba(250,204,21,0.2)"/>
        <path d="M32 18 L18 36 H26 L14 52 H24 L10 68 H54 L40 52 H50 L38 36 H46 Z" fill="rgba(0,180,255,0.08)"/>
        <rect x="28" y="68" width="8" height="7" stroke="#38bdf8"/>
        <circle cx="27" cy="31" r="2.2" fill="#f43f5e" stroke="none"/>
        <circle cx="37" cy="44" r="2.2" fill="#facc15" stroke="none"/>
        <circle cx="23" cy="59" r="2.2" fill="#2ecc71" stroke="none"/>
        <circle cx="41" cy="61" r="2.2" fill="#00b4ff" stroke="none"/>
      </svg>
    `);
  }

  // 3. Падающие резные снежинки + мелкий снег на Canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'ny-snow-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const glyphs = ['❄', '❅', '❆'];
  const bigFlakes = Array.from({ length: 38 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    size: Math.random() * 14 + 11,
    speed: Math.random() * 0.9 + 0.45,
    sway: Math.random() * Math.PI * 2,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
    alpha: Math.random() * 0.45 + 0.4
  }));

  const smallDots = Array.from({ length: 45 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2 + 0.9,
    d: Math.random() * 0.7 + 0.3,
    sway: Math.random() * Math.PI * 2
  }));

  function drawSnow() {
    const modal = document.getElementById('viewer-modal');
    const is3dOpen = modal && modal.style.display === 'block';
    ctx.clearRect(0, 0, w, h);

    if (!document.body.classList.contains('ny-off') && !is3dOpen) {
      // Мелкие снежинки-точки
      ctx.fillStyle = 'rgba(215, 240, 255, 0.65)';
      ctx.beginPath();
      smallDots.forEach(f => {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      });
      ctx.fill();

      smallDots.forEach(f => {
        f.y += f.d;
        f.sway += 0.014;
        f.x += Math.sin(f.sway) * 0.4;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
      });

      // Крупные резные кружащиеся снежинки ❄ ❅ ❆
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      bigFlakes.forEach(f => {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.font = `${f.size}px "Segoe UI Symbol", Arial, sans-serif`;
        ctx.fillStyle = `rgba(180, 232, 255, ${f.alpha})`;
        ctx.shadowColor = 'rgba(0, 180, 255, 0.7)';
        ctx.shadowBlur = 8;
        ctx.fillText(f.glyph, 0, 0);
        ctx.restore();

        f.y += f.speed;
        f.sway += 0.016;
        f.x += Math.sin(f.sway) * 0.75;
        f.rot += f.rotSpeed;

        if (f.y > h + 20) { f.y = -20; f.x = Math.random() * w; }
        if (f.x > w + 20) f.x = -20;
        if (f.x < -20) f.x = w + 20;
      });
    }
    requestAnimationFrame(drawSnow);
  }
  drawSnow();

  // 4. Кнопка переключения новогоднего режима
  const btn = document.createElement('button');
  btn.className = 'ny-toggle-btn';
  btn.innerText = '❄️ Новый год: ВКЛ';
  btn.onclick = () => {
    const off = document.body.classList.toggle('ny-off');
    btn.innerText = off ? '❄️ Новый год: ВЫКЛ' : '❄️ Новый год: ВКЛ';
  };
  document.body.appendChild(btn);
})();
(function addHolidaySaluteAndSearch() {
  const extraFxCss = document.createElement('style');
  extraFxCss.textContent = `
    .brand { position: relative !important; }
    .ny-santa-hat {
      position: absolute;
      top: -13px;
      left: -11px;
      width: 28px;
      height: 24px;
      pointer-events: none;
      transform: rotate(-18deg);
      filter: drop-shadow(0 2px 6px rgba(244, 63, 94, 0.75));
    }
    body.ny-off .ny-santa-hat,
    body.ny-off #ny-fireworks-canvas,
    body.ny-off .ny-salute-btn {
      display: none !important;
    }
    .ny-salute-btn {
      position: fixed;
      right: 175px;
      bottom: 18px;
      z-index: 140;
      background: rgba(6, 13, 24, 0.92);
      border: 1px solid #facc15;
      color: #facc15;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.8px;
      padding: 8px 14px;
      cursor: pointer;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(250, 204, 21, 0.35);
      transition: 0.25s;
    }
    .ny-salute-btn:hover {
      background: #facc15;
      color: #050910;
    }
    #ny-fireworks-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 95;
    }
    .quick-search-bar {
      width: 100%;
      max-width: 520px;
      background: rgba(6, 13, 24, 0.95);
      border: 1px solid #00b4ff;
      border-left: 4px solid #00b4ff;
      color: #ffffff;
      font-size: 14px;
      padding: 11px 16px;
      outline: none;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(0, 180, 255, 0.2);
    }
    .quick-search-bar::placeholder { color: #7fa3c7; }
    .quick-search-bar:focus { box-shadow: 0 0 25px rgba(0, 180, 255, 0.5); }
  `;
  document.head.appendChild(extraFxCss);

  // 1. Новогодний колпак на логотипе ЧПТК
  const brand = document.querySelector('.brand');
  if (brand && !brand.querySelector('.ny-santa-hat')) {
    brand.insertAdjacentHTML('afterbegin', `
      <svg class="ny-santa-hat" viewBox="0 0 36 30" fill="none">
        <path d="M5 22 C8 9, 20 3, 30 9 C26 14, 23 18, 24 22 Z" fill="#f43f5e"/>
        <rect x="3" y="20" width="23" height="5" rx="2.5" fill="#ffffff"/>
        <circle cx="31" cy="10" r="3.5" fill="#ffffff"/>
      </svg>
    `);
  }

  // 2. Праздничный салют на Canvas
  const fwCanvas = document.createElement('canvas');
  fwCanvas.id = 'ny-fireworks-canvas';
  document.body.appendChild(fwCanvas);
  const fctx = fwCanvas.getContext('2d');
  let fwW = fwCanvas.width = window.innerWidth;
  let fwH = fwCanvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    fwW = fwCanvas.width = window.innerWidth;
    fwH = fwCanvas.height = window.innerHeight;
  });

  const particles = [];
  const colors = ['#00b4ff', '#facc15', '#2ecc71', '#f43f5e', '#a855f7', '#ffffff'];

  window.launchHolidaySalute = function(bursts = 5) {
    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        const cx = fwW * (0.2 + Math.random() * 0.6);
        const cy = fwH * (0.15 + Math.random() * 0.35);
        const col = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 42; i++) {
          const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.15;
          const speed = 2.2 + Math.random() * 4.2;
          particles.push({
            x: cx, y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            color: col,
            size: 2.2 + Math.random() * 1.8
          });
        }
      }, b * 280);
    }
  };

  function animateFireworks() {
    fctx.clearRect(0, 0, fwW, fwH);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.06;
      p.vx *= 0.98;
      p.alpha -= 0.016;
      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }
      fctx.save();
      fctx.globalAlpha = p.alpha;
      fctx.fillStyle = p.color;
      fctx.shadowColor = p.color;
      fctx.shadowBlur = 10;
      fctx.beginPath();
      fctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fctx.fill();
      fctx.restore();
    }
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  const saluteBtn = document.createElement('button');
  saluteBtn.className = 'ny-salute-btn';
  saluteBtn.innerText = '🎆 Залп салюта';
  saluteBtn.onclick = () => window.launchHolidaySalute(6);
  document.body.appendChild(saluteBtn);

  // 3. Мгновенный поиск по всем 55 образцам на главной витрине
  const origRenderHome = window.showHome;
  window.showHome = function(filter = 'all', skipHistory = false) {
    origRenderHome(filter, skipHistory);
    if (filter === 'all') {
      const box = document.getElementById('catalog-container');
      const grid = box ? box.querySelector('.roe-prod-grid') : null;
      if (grid && !document.getElementById('global-tech-search')) {
        grid.insertAdjacentHTML('beforebegin', `
          <div style="margin: 14px 0 18px;">
            <input id="global-tech-search" class="quick-search-bar" type="text" placeholder="🔍 Быстрый поиск техники по названию (например: Т-90М, С-400, Ка-52, АК-103, Урал)...">
            <div id="search-results-grid" style="display:none; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 20px; margin-top: 20px;"></div>
          </div>
        `);

        const input = document.getElementById('global-tech-search');
        const resGrid = document.getElementById('search-results-grid');
        input.addEventListener('input', () => {
          const q = input.value.trim().toLowerCase();
          if (!q) {
            resGrid.style.display = 'none';
            resGrid.innerHTML = '';
            grid.style.display = 'grid';
            return;
          }
          grid.style.display = 'none';
          resGrid.style.display = 'grid';
          const found = (typeof items !== 'undefined' ? items : []).filter(
            x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q) || x.tag.toLowerCase().includes(q)
          );
          if (found.length === 0) {
            resGrid.innerHTML = `<div style="grid-column: 1/-1; color:#8fb3d9; padding:16px;">По запросу «${input.value}» ничего не найдено.</div>`;
          } else {
            resGrid.innerHTML = found.map(d => `
              <div class="tank-card" onclick="openTank('${d.id}')">
                <div class="tank-card-img">
                  <span class="tank-card-tag">${d.tag}</span>
                  <img src="${d.hero}" alt="${d.name}" onerror="handleImgFallback(this)">
                </div>
                <div class="tank-card-body"><div><h2>${d.name}</h2><p>${d.short}</p></div><div class="btn-go">Перейти к образцу и 3D →</div></div>
              </div>
            `).join('');
          }
        });
      }
    }
  };

  if (document.getElementById('home-page') && document.getElementById('home-page').style.display !== 'none' && !location.hash.startsWith('#cat-') && location.hash !== '#structure') {
    window.showHome('all', true);
  }
})();
(function initAllHolidayAndInteractiveFeatures() {
  const fullCss = document.createElement('style');
  fullCss.textContent = `
    .brand { position: relative !important; }
    .ny-santa-hat {
      position: absolute; top: -13px; left: -11px; width: 28px; height: 24px;
      pointer-events: none; transform: rotate(-18deg);
      filter: drop-shadow(0 2px 6px rgba(244, 63, 94, 0.75));
    }

    .ny-garland {
      width: 100%; height: 26px; display: flex; justify-content: space-around;
      align-items: flex-start; overflow: hidden; pointer-events: none;
      position: relative; z-index: 44; margin-top: -2px;
      border-top: 1px solid rgba(0, 180, 255, 0.35);
    }
    .ny-bulb {
      width: 10px; height: 14px;
      border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%;
      margin-top: 4px; position: relative;
      animation: nyBlink 1.8s infinite alternate ease-in-out;
    }
    .ny-bulb::before {
      content: ""; position: absolute; top: -4px; left: 3px;
      width: 4px; height: 4px; background: #1a2b40;
    }
    .ny-bulb:nth-child(4n+1) { background: #00b4ff; box-shadow: 0 0 12px #00b4ff, 0 0 22px #00b4ff; animation-delay: 0s; }
    .ny-bulb:nth-child(4n+2) { background: #2ecc71; box-shadow: 0 0 12px #2ecc71, 0 0 22px #2ecc71; animation-delay: 0.45s; }
    .ny-bulb:nth-child(4n+3) { background: #facc15; box-shadow: 0 0 12px #facc15, 0 0 22px #facc15; animation-delay: 0.9s; }
    .ny-bulb:nth-child(4n+4) { background: #f43f5e; box-shadow: 0 0 12px #f43f5e, 0 0 22px #f43f5e; animation-delay: 1.35s; }
    @keyframes nyBlink {
      0% { opacity: 0.35; transform: scale(0.9); }
      100% { opacity: 1; transform: scale(1.12); }
    }

    #ny-snow-canvas, #ny-fireworks-canvas {
      position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
      pointer-events: none; z-index: 90;
    }
    #ny-fireworks-canvas { z-index: 95; }

    .ny-tree-badge {
      position: absolute; right: 26px; bottom: 18px; width: 64px; height: 78px;
      pointer-events: none; filter: drop-shadow(0 0 14px rgba(0, 180, 255, 0.65)); opacity: 0.92;
    }

    .ny-baubles-wrap {
      position: absolute; top: 0; right: 110px; display: flex; gap: 18px;
      pointer-events: auto; z-index: 10;
    }
    .ny-bauble {
      display: flex; flex-direction: column; align-items: center;
      transform-origin: top center; animation: baubleSwing 3.2s ease-in-out infinite alternate;
      cursor: pointer;
    }
    .ny-bauble:nth-child(2) { animation-delay: 0.7s; animation-duration: 2.7s; }
    .ny-bauble:nth-child(3) { animation-delay: 1.4s; animation-duration: 3.5s; }
    .ny-bauble:hover { animation-duration: 0.6s; }
    @keyframes baubleSwing {
      0% { transform: rotate(-6deg); }
      100% { transform: rotate(6deg); }
    }
    .ny-bauble-string { width: 1.5px; background: rgba(255, 255, 255, 0.45); }
    .ny-bauble-ball { width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.5); }

    .ny-countdown-box {
      display: inline-flex; align-items: center; gap: 12px; margin-top: 14px;
      padding: 10px 18px; background: rgba(0, 180, 255, 0.1);
      border: 1px solid #00b4ff; border-left: 4px solid #facc15;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 20px rgba(0, 180, 255, 0.25);
      font-size: 13px; font-weight: 800; letter-spacing: 1px;
      color: #e8f4ff; text-transform: uppercase;
    }
    .ny-countdown-digits {
      color: #facc15; font-size: 15px; font-weight: 900;
      text-shadow: 0 0 10px rgba(250, 204, 21, 0.65);
    }

    body:not(.ny-off) .roe-prod-card {
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7), inset 0 2px 14px rgba(200, 240, 255, 0.25) !important;
    }

    .ny-toggle-btn, .ny-salute-btn {
      position: fixed; bottom: 18px; z-index: 140;
      background: rgba(6, 13, 24, 0.92); font-size: 12px; font-weight: 800;
      letter-spacing: 0.8px; padding: 8px 14px; cursor: pointer;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      transition: 0.25s;
    }
    .ny-toggle-btn { right: 18px; border: 1px solid #00b4ff; color: #00b4ff; box-shadow: 0 0 18px rgba(0, 180, 255, 0.3); }
    .ny-toggle-btn:hover { background: #00b4ff; color: #050910; }
    .ny-salute-btn { right: 175px; border: 1px solid #facc15; color: #facc15; box-shadow: 0 0 18px rgba(250, 204, 21, 0.35); }
    .ny-salute-btn:hover { background: #facc15; color: #050910; }

    body.ny-off .ny-garland,
    body.ny-off #ny-snow-canvas,
    body.ny-off #ny-fireworks-canvas,
    body.ny-off .ny-tree-badge,
    body.ny-off .ny-santa-hat,
    body.ny-off .ny-countdown-box,
    body.ny-off .ny-baubles-wrap,
    body.ny-off .ny-salute-btn {
      display: none !important;
    }

    .quick-search-bar {
      width: 100%; max-width: 520px; background: rgba(6, 13, 24, 0.95);
      border: 1px solid #00b4ff; border-left: 4px solid #00b4ff;
      color: #ffffff; font-size: 14px; padding: 11px 16px; outline: none;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(0, 180, 255, 0.2);
    }
    .quick-search-bar::placeholder { color: #7fa3c7; }
    .quick-search-bar:focus { box-shadow: 0 0 25px rgba(0, 180, 255, 0.5); }

    .cmp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
    @media (max-width: 768px) { .cmp-grid { grid-template-columns: 1fr; } }
    .cmp-box {
      background: linear-gradient(160deg, #0b1829 0%, #060d17 100%);
      border: 1px solid #183d66; border-top: 4px solid #00b4ff; padding: 20px;
      clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%);
    }
    .cmp-select {
      width: 100%; background: #060d17; border: 1px solid #00b4ff; color: #ffffff;
      padding: 10px 14px; font-size: 14px; font-weight: 700; margin-bottom: 16px; outline: none;
    }
    .cmp-img-wrap {
      height: 190px; display: flex; align-items: center; justify-content: center;
      background: radial-gradient(circle, rgba(0, 180, 255, 0.12) 0%, transparent 70%);
      margin-bottom: 14px;
    }
    .cmp-img-wrap img { max-height: 175px; max-width: 100%; object-fit: contain; }

    .quiz-card {
      background: linear-gradient(160deg, #0b1829 0%, #060d17 100%);
      border: 1px solid #183d66; border-left: 5px solid #00b4ff;
      padding: 28px; max-width: 820px; margin: 20px auto;
      clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%);
      box-shadow: 0 12px 35px rgba(0, 0, 0, 0.7);
    }
    .quiz-opt {
      display: block; width: 100%; text-align: left;
      background: rgba(0, 180, 255, 0.07); border: 1px solid #1d4e80;
      color: #e6f2ff; padding: 13px 18px; margin-bottom: 10px;
      font-size: 14.5px; cursor: pointer; transition: 0.2s;
    }
    .quiz-opt:hover:not(:disabled) { border-color: #00b4ff; background: rgba(0, 180, 255, 0.18); }
    .quiz-opt.correct { background: rgba(46, 204, 113, 0.22) !important; border-color: #2ecc71 !important; color: #ffffff !important; font-weight: 700; }
    .quiz-opt.wrong { background: rgba(244, 63, 94, 0.22) !important; border-color: #f43f5e !important; color: #ffb4c2 !important; }
  `;
  document.head.appendChild(fullCss);

  // 1. Новогодний колпак на логотип ЧПТК
  const brand = document.querySelector('.brand');
  if (brand && !brand.querySelector('.ny-santa-hat')) {
    brand.insertAdjacentHTML('afterbegin', `
      <svg class="ny-santa-hat" viewBox="0 0 36 30" fill="none">
        <path d="M5 22 C8 9, 20 3, 30 9 C26 14, 23 18, 24 22 Z" fill="#f43f5e"/>
        <rect x="3" y="20" width="23" height="5" rx="2.5" fill="#ffffff"/>
        <circle cx="31" cy="10" r="3.5" fill="#ffffff"/>
      </svg>
    `);
  }

  // 2. Гирлянда под бегущую строку
  const ticker = document.querySelector('.neon-ticker');
  if (ticker) {
    const track = ticker.querySelector('.ticker-track span');
    if (track && !track.innerText.includes('НОВЫМ ГОДОМ')) {
      track.innerText = '❄️ С НАСТУПАЮЩИМ НОВЫМ 2027 ГОДОМ! • ' + track.innerText + ' ❄️';
    }
    if (!document.querySelector('.ny-garland')) {
      const garland = document.createElement('div');
      garland.className = 'ny-garland';
      const bulbCount = Math.max(18, Math.floor(window.innerWidth / 48));
      garland.innerHTML = Array.from({ length: bulbCount }, () => '<div class="ny-bulb"></div>').join('');
      ticker.insertAdjacentElement('afterend', garland);
    }
  }

  // 3. Баннер: ёлочка, шары на ниточках и обратный отсчёт до 2027 года
  const banner = document.querySelector('.home-banner');
  if (banner) {
    banner.style.position = 'relative';
    if (!banner.querySelector('.ny-baubles-wrap')) {
      banner.insertAdjacentHTML('afterbegin', `
        <div class="ny-baubles-wrap" title="Нажми для залпа салюта!" onclick="if(window.launchHolidaySalute) window.launchHolidaySalute(4)">
          <div class="ny-bauble">
            <div class="ny-bauble-string" style="height:26px;"></div>
            <div class="ny-bauble-ball" style="background:radial-gradient(circle at 30% 30%, #ff8fa3, #f43f5e); box-shadow:0 0 12px #f43f5e;"></div>
          </div>
          <div class="ny-bauble">
            <div class="ny-bauble-string" style="height:40px;"></div>
            <div class="ny-bauble-ball" style="background:radial-gradient(circle at 30% 30%, #fef08a, #eab308); box-shadow:0 0 12px #facc15;"></div>
          </div>
          <div class="ny-bauble">
            <div class="ny-bauble-string" style="height:22px;"></div>
            <div class="ny-bauble-ball" style="background:radial-gradient(circle at 30% 30%, #7dd3fc, #0284c7); box-shadow:0 0 12px #00b4ff;"></div>
          </div>
        </div>
      `);
    }

    if (!banner.querySelector('.ny-tree-badge')) {
      banner.insertAdjacentHTML('beforeend', `
        <svg class="ny-tree-badge" viewBox="0 0 64 78" fill="none" stroke="#00b4ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="32,4 34.5,10 41,10.5 36,14.5 37.5,21 32,17.5 26.5,21 28,14.5 23,10.5 29.5,10" stroke="#facc15" fill="rgba(250,204,21,0.2)"/>
          <path d="M32 18 L18 36 H26 L14 52 H24 L10 68 H54 L40 52 H50 L38 36 H46 Z" fill="rgba(0,180,255,0.08)"/>
          <rect x="28" y="68" width="8" height="7" stroke="#38bdf8"/>
          <circle cx="27" cy="31" r="2.2" fill="#f43f5e" stroke="none"/>
          <circle cx="37" cy="44" r="2.2" fill="#facc15" stroke="none"/>
          <circle cx="23" cy="59" r="2.2" fill="#2ecc71" stroke="none"/>
          <circle cx="41" cy="61" r="2.2" fill="#00b4ff" stroke="none"/>
        </svg>
      `);
    }

    if (!document.getElementById('ny-countdown')) {
      banner.insertAdjacentHTML('beforeend', `
        <div id="ny-countdown" class="ny-countdown-box">
          <span>🎄 До Нового 2027 года:</span>
          <span id="ny-timer-text" class="ny-countdown-digits">загрузка...</span>
        </div>
      `);

      function updateNyTimer() {
        const now = new Date();
        const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
        const diff = target - now;
        const el = document.getElementById('ny-timer-text');
        if (!el) return;
        if (diff <= 0) { el.innerText = 'С НОВЫМ ГОДОМ! 🎆'; return; }
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);
        el.innerText = `${d} дн. ${String(h).padStart(2, '0')} ч. ${String(m).padStart(2, '0')} мин. ${String(s).padStart(2, '0')} сек.`;
      }
      updateNyTimer();
      setInterval(updateNyTimer, 1000);
    }
  }

  // 4. Снегопад (кружащиеся резные снежинки + мелкий снег)
  const canvas = document.createElement('canvas');
  canvas.id = 'ny-snow-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const glyphs = ['❄', '❅', '❆'];
  const bigFlakes = Array.from({ length: 36 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    size: Math.random() * 14 + 11, speed: Math.random() * 0.9 + 0.45,
    sway: Math.random() * Math.PI * 2, rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.025,
    glyph: glyphs[Math.floor(Math.random() * glyphs.length)],
    alpha: Math.random() * 0.45 + 0.4
  }));
  const smallDots = Array.from({ length: 42 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    r: Math.random() * 2 + 0.9, d: Math.random() * 0.7 + 0.3,
    sway: Math.random() * Math.PI * 2
  }));

  function drawSnow() {
    const modal = document.getElementById('viewer-modal');
    const is3dOpen = modal && modal.style.display === 'block';
    ctx.clearRect(0, 0, w, h);

    if (!document.body.classList.contains('ny-off') && !is3dOpen) {
      ctx.fillStyle = 'rgba(215, 240, 255, 0.65)';
      ctx.beginPath();
      smallDots.forEach(f => {
        ctx.moveTo(f.x, f.y);
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      });
      ctx.fill();

      smallDots.forEach(f => {
        f.y += f.d; f.sway += 0.014; f.x += Math.sin(f.sway) * 0.4;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w) f.x = 0; if (f.x < 0) f.x = w;
      });

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      bigFlakes.forEach(f => {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.font = `${f.size}px "Segoe UI Symbol", Arial, sans-serif`;
        ctx.fillStyle = `rgba(180, 232, 255, ${f.alpha})`;
        ctx.shadowColor = 'rgba(0, 180, 255, 0.7)';
        ctx.shadowBlur = 8;
        ctx.fillText(f.glyph, 0, 0);
        ctx.restore();

        f.y += f.speed; f.sway += 0.016; f.x += Math.sin(f.sway) * 0.75; f.rot += f.rotSpeed;
        if (f.y > h + 20) { f.y = -20; f.x = Math.random() * w; }
        if (f.x > w + 20) f.x = -20; if (f.x < -20) f.x = w + 20;
      });
    }
    requestAnimationFrame(drawSnow);
  }
  drawSnow();

  // 5. Салют на Canvas + кнопки управления праздником
  const fwCanvas = document.createElement('canvas');
  fwCanvas.id = 'ny-fireworks-canvas';
  document.body.appendChild(fwCanvas);
  const fctx = fwCanvas.getContext('2d');
  let fwW = fwCanvas.width = window.innerWidth;
  let fwH = fwCanvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    fwW = fwCanvas.width = window.innerWidth;
    fwH = fwCanvas.height = window.innerHeight;
  });

  const particles = [];
  const colors = ['#00b4ff', '#facc15', '#2ecc71', '#f43f5e', '#a855f7', '#ffffff'];

  window.launchHolidaySalute = function(bursts = 5) {
    for (let b = 0; b < bursts; b++) {
      setTimeout(() => {
        const cx = fwW * (0.2 + Math.random() * 0.6);
        const cy = fwH * (0.15 + Math.random() * 0.35);
        const col = colors[Math.floor(Math.random() * colors.length)];
        for (let i = 0; i < 42; i++) {
          const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.15;
          const speed = 2.2 + Math.random() * 4.2;
          particles.push({
            x: cx, y: cy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
            alpha: 1, color: col, size: 2.2 + Math.random() * 1.8
          });
        }
      }, b * 280);
    }
  };

  function animateFireworks() {
    fctx.clearRect(0, 0, fwW, fwH);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.vx *= 0.98; p.alpha -= 0.016;
      if (p.alpha <= 0) { particles.splice(i, 1); continue; }
      fctx.save();
      fctx.globalAlpha = p.alpha;
      fctx.fillStyle = p.color;
      fctx.shadowColor = p.color;
      fctx.shadowBlur = 10;
      fctx.beginPath();
      fctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fctx.fill();
      fctx.restore();
    }
    requestAnimationFrame(animateFireworks);
  }
  animateFireworks();

  const saluteBtn = document.createElement('button');
  saluteBtn.className = 'ny-salute-btn';
  saluteBtn.innerText = '🎆 Залп салюта';
  saluteBtn.onclick = () => window.launchHolidaySalute(6);
  document.body.appendChild(saluteBtn);

  const toggleBtn = document.createElement('button');
  toggleBtn.className = 'ny-toggle-btn';
  toggleBtn.innerText = '❄️ Новый год: ВКЛ';
  toggleBtn.onclick = () => {
    const off = document.body.classList.toggle('ny-off');
    toggleBtn.innerText = off ? '❄️ Новый год: ВЫКЛ' : '❄️ Новый год: ВКЛ';
  };
  document.body.appendChild(toggleBtn);

  // 6. Поиск на главной витрине
  const origRenderHome = window.showHome;
  window.showHome = function(filter = 'all', skipHistory = false) {
    origRenderHome(filter, skipHistory);
    if (filter === 'all') {
      const box = document.getElementById('catalog-container');
      const grid = box ? box.querySelector('.roe-prod-grid') : null;
      if (grid && !document.getElementById('global-tech-search')) {
        grid.insertAdjacentHTML('beforebegin', `
          <div style="margin: 14px 0 18px;">
            <input id="global-tech-search" class="quick-search-bar" type="text" placeholder="🔍 Быстрый поиск техники по названию (например: Т-90М, С-400, Ка-52, АК-103, Урал)...">
            <div id="search-results-grid" style="display:none; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 20px; margin-top: 20px;"></div>
          </div>
        `);

        const input = document.getElementById('global-tech-search');
        const resGrid = document.getElementById('search-results-grid');
        input.addEventListener('input', () => {
          const q = input.value.trim().toLowerCase();
          if (!q) {
            resGrid.style.display = 'none'; resGrid.innerHTML = ''; grid.style.display = 'grid';
            return;
          }
          grid.style.display = 'none'; resGrid.style.display = 'grid';
          const found = (typeof items !== 'undefined' ? items : []).filter(
            x => x.name.toLowerCase().includes(q) || x.short.toLowerCase().includes(q) || x.tag.toLowerCase().includes(q)
          );
          if (found.length === 0) {
            resGrid.innerHTML = `<div style="grid-column: 1/-1; color:#8fb3d9; padding:16px;">По запросу «${input.value}» ничего не найдено.</div>`;
          } else {
            resGrid.innerHTML = found.map(d => `
              <div class="tank-card" onclick="openTank('${d.id}')">
                <div class="tank-card-img">
                  <span class="tank-card-tag">${d.tag}</span>
                  <img src="${d.hero}" alt="${d.name}" onerror="handleImgFallback(this)">
                </div>
                <div class="tank-card-body"><div><h2>${d.name}</h2><p>${d.short}</p></div><div class="btn-go">Перейти к образцу и 3D →</div></div>
              </div>
            `).join('');
          }
        });
      }
    }
  };

  // 7. Кнопки «Сравнение» и «Тест ВВТ» в шапке
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-compare')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-compare"><a class="nav-link neon-nav-btn" onclick="showComparePage()">Сравнение</a></li>
      <li class="nav-item nav-quiz"><a class="nav-link neon-nav-btn" onclick="showQuizPage()">Тест ВВТ</a></li>
    `);
  }

  window.showComparePage = function(idA = 't90m', idB = 't14', skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Сравнение тактико-технических характеристик ВВТ';

    const box = document.getElementById('catalog-container');
    if (!box || typeof items === 'undefined') return;

    const itemA = items.find(x => x.id === idA) || items[0];
    const itemB = items.find(x => x.id === idB) || items[1];
    const optionsHtml = (selectedId) => items.map(it =>
      `<option value="${it.id}" ${it.id === selectedId ? 'selected' : ''}>${it.name} (${it.tag.replace(' • 3D', '')})</option>`
    ).join('');

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Сравнение образцов вооружения и военной техники</h2>
        <div class="cmp-grid">
          <div class="cmp-box">
            <select id="cmp-sel-a" class="cmp-select" onchange="showComparePage(this.value, document.getElementById('cmp-sel-b').value, true)">${optionsHtml(itemA.id)}</select>
            <div class="cmp-img-wrap"><img src="${itemA.hero}" alt="${itemA.name}" onerror="handleImgFallback(this)"></div>
            <h3 style="margin:0 0 8px; color:#ffffff;">${itemA.name}</h3>
            <p style="color:#a8c4e0; font-size:13.5px; margin-bottom:14px;">${itemA.short}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px;">
              ${itemA.stats.map(s => `<div class="stat-card" style="padding:10px;"><div class="stat-val" style="font-size:18px !important;">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`).join('')}
            </div>
            <table class="specs-table" style="width:100%;">
              ${itemA.specs.map(r => `<tr><td style="width:42% !important;">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}
            </table>
            <button class="btn-go" style="margin-top:14px;" onclick="openTank('${itemA.id}')">Открыть карточку и 3D →</button>
          </div>
          <div class="cmp-box">
            <select id="cmp-sel-b" class="cmp-select" onchange="showComparePage(document.getElementById('cmp-sel-a').value, this.value, true)">${optionsHtml(itemB.id)}</select>
            <div class="cmp-img-wrap"><img src="${itemB.hero}" alt="${itemB.name}" onerror="handleImgFallback(this)"></div>
            <h3 style="margin:0 0 8px; color:#ffffff;">${itemB.name}</h3>
            <p style="color:#a8c4e0; font-size:13.5px; margin-bottom:14px;">${itemB.short}</p>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px;">
              ${itemB.stats.map(s => `<div class="stat-card" style="padding:10px;"><div class="stat-val" style="font-size:18px !important;">${s[0]}</div><div class="stat-lbl">${s[1]}</div></div>`).join('')}
            </div>
            <table class="specs-table" style="width:100%;">
              ${itemB.specs.map(r => `<tr><td style="width:42% !important;">${r[0]}</td><td>${r[1]}</td></tr>`).join('')}
            </table>
            <button class="btn-go" style="margin-top:14px;" onclick="openTank('${itemB.id}')">Открыть карточку и 3D →</button>
          </div>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'compare' }, '', '#compare');
  };

  const quizQuestions = [
    { q: 'Какой двигатель установлен на модернизированном основном боевом танке Т-80БВМ?', opts: ['Дизельный В-92С2Ф (1130 л.с.)', 'Газотурбинный ГТД-1250 (1250 л.с.)', 'Х-образный 12Н360 (1500 л.с.)'], ans: 1 },
    { q: 'К какому роду специальных войск штатно относится тяжёлая огнемётная система ТОС-1А «Солнцепёк»?', opts: ['Войска радиационной, химической и биологической защиты (РХБЗ)', 'Ракетные войска стратегического назначения (РВСН)', 'Воздушно-десантные войска (ВДВ)'], ans: 0 },
    { q: 'Какова максимальная дальность поражения аэродинамических целей у ЗРС С-400 «Триумф» ракетой 40Н6Е?', opts: ['До 120 км', 'До 250 км', 'До 400 км'], ans: 2 },
    { q: 'Какой калибр имеет основное орудие перспективной САУ 2С35 «Коалиция-СВ»?', opts: ['120 мм', '130 мм', '152 мм'], ans: 2 },
    { q: 'Какая отличительная особенность конструкции у разведывательно-ударного вертолёта Ка-52 «Аллигатор»?', opts: ['Соосная схема несущих винтов и катапультные кресла К-37-800М', 'Х-образный рулевой винт и десантный отсек на 8 бойцов', 'Турбовинтовые двигатели с соосными винтами'], ans: 0 },
    { q: 'Какое количество зенитных ракет вертикального старта несет в боевой машине ЗРК 9К332 «Тор-М2»?', opts: ['8 ракет', '12 ракет', '16 ракет'], ans: 2 },
    { q: 'Какой патрон применяется в модернизированном автомате Калашникова АК-103?', opts: ['5,45×39 мм', '7,62×39 мм', '8,6×70 мм (.338 Lapua Magnum)'], ans: 1 },
    { q: 'Сколько пусковых установок противокорабельных ракет П-700 «Гранит» размещено на ТАРКР «Пётр Великий»?', opts: ['12 пусковых установок', '16 пусковых установок', '20 пусковых установок'], ans: 2 }
  ];

  window.showQuizPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Интерактивный тест-тренажёр по ВВТ • ЧПТК ОП-16';

    const box = document.getElementById('catalog-container');
    if (!box) return;
    let step = 0, score = 0;

    function renderQuestion() {
      if (step >= quizQuestions.length) {
        const rank = score === quizQuestions.length ? 'Отличник боевой подготовки (100%)' : score >= 6 ? 'Специалист 1-го класса' : 'Курсант учебного центра';
        if (score >= 6 && typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(6);
        box.innerHTML = `
          <div style="grid-column: 1 / -1;">
            <div style="margin-bottom: 18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
            <div class="quiz-card" style="text-align:center;">
              <div class="struct-badge">РЕЗУЛЬТАТ ПРОВЕРКИ ЗНАНИЙ</div>
              <h2 style="font-size:28px; color:#ffffff; margin:10px 0;">Ваш счёт: ${score} из ${quizQuestions.length}</h2>
              <p style="color:#00b4ff; font-size:18px; font-weight:800; margin-bottom:22px;">Присвоенный уровень: ${rank}</p>
              <button class="btn-go" style="width:auto; padding:12px 26px;" onclick="showQuizPage(true)">Пройти тест заново ↻</button>
            </div>
          </div>
        `;
        return;
      }

      const item = quizQuestions[step];
      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
          <div class="quiz-card">
            <div class="struct-badge">ВОПРОС ${step + 1} ИЗ ${quizQuestions.length} • ПРАВИЛЬНЫХ ОТВЕТОВ: ${score}</div>
            <h3 style="color:#ffffff; font-size:20px; margin:8px 0 20px; line-height:1.45;">${item.q}</h3>
            <div id="quiz-opts">
              ${item.opts.map((opt, idx) => `<button class="quiz-opt" data-idx="${idx}">${opt}</button>`).join('')}
            </div>
            <div id="quiz-next-wrap" style="margin-top:16px; display:none;">
              <button id="quiz-next-btn" class="btn-go" style="width:auto; padding:10px 24px;">Следующий вопрос →</button>
            </div>
          </div>
        </div>
      `;

      const optBtns = box.querySelectorAll('.quiz-opt');
      optBtns.forEach(btn => {
        btn.onclick = () => {
          const chosen = Number(btn.dataset.idx);
          optBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === item.ans) b.classList.add('correct');
            else if (i === chosen) b.classList.add('wrong');
          });
          if (chosen === item.ans) score++;
          document.getElementById('quiz-next-wrap').style.display = 'block';
        };
      });

      document.getElementById('quiz-next-btn').onclick = () => { step++; renderQuestion(); };
    }

    renderQuestion();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'quiz' }, '', '#quiz');
  };

  if (document.getElementById('home-page') && document.getElementById('home-page').style.display !== 'none' && !location.hash.startsWith('#cat-') && !['#structure', '#compare', '#quiz'].includes(location.hash)) {
    window.showHome('all', true);
  }
})();
(function initSuperPackPart1() {
  const spCss = document.createElement('style');
  spCss.textContent = `
    body.mode-nvg {
      filter: hue-rotate(85deg) saturate(1.8) contrast(1.15) brightness(0.95) !important;
    }
    body.mode-thermal {
      filter: invert(0.92) hue-rotate(180deg) contrast(1.3) !important;
    }

    .hud-dock {
      position: fixed; left: 18px; bottom: 18px; z-index: 140;
      display: flex; gap: 8px; flex-wrap: wrap; max-width: 60vw;
    }
    .hud-pill-btn {
      background: rgba(6, 13, 24, 0.92); border: 1px solid #00b4ff;
      color: #00b4ff; font-size: 11.5px; font-weight: 800;
      letter-spacing: 0.6px; padding: 7px 12px; cursor: pointer;
      clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
      box-shadow: 0 0 14px rgba(0, 180, 255, 0.25); transition: 0.2s;
    }
    .hud-pill-btn:hover, .hud-pill-btn.active {
      background: #00b4ff; color: #050910;
    }

    .ny-gift-btn {
      background: linear-gradient(90deg, #f43f5e 0%, #e11d48 100%);
      color: #ffffff; border: none; font-size: 13px; font-weight: 900;
      letter-spacing: 0.8px; padding: 10px 18px; cursor: pointer;
      margin-top: 14px; margin-left: 12px;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 20px rgba(244, 63, 94, 0.55); text-transform: uppercase;
      transition: 0.25s;
    }
    .ny-gift-btn:hover { transform: translateY(-2px); box-shadow: 0 0 28px #f43f5e; }
    body.ny-off .ny-gift-btn { display: none !important; }

    .log-row {
      display: flex; justify-content: space-between; align-items: center;
      gap: 12px; padding: 12px 16px; margin-bottom: 10px;
      background: rgba(0, 180, 255, 0.06); border: 1px solid #183d66;
      border-left: 4px solid #00b4ff; flex-wrap: wrap;
    }
    .log-qty-ctrl { display: flex; align-items: center; gap: 10px; }
    .log-qty-btn {
      width: 30px; height: 30px; background: #0a1626; border: 1px solid #00b4ff;
      color: #00b4ff; font-weight: 900; font-size: 16px; cursor: pointer;
    }
    .log-qty-btn:hover { background: #00b4ff; color: #050910; }

    #radar-game-canvas {
      width: 100%; max-width: 780px; height: 420px; display: block; margin: 16px auto;
      background: radial-gradient(circle, #0a221c 0%, #050c14 100%);
      border: 2px solid #00b4ff; box-shadow: 0 0 30px rgba(0, 180, 255, 0.3);
      cursor: crosshair; touch-action: none;
    }
  `;
  document.head.appendChild(spCss);

  // 1. Встроенный тактический синтезатор звука (без внешних mp3)
  let soundEnabled = false;
  let audioCtx = null;

  window.playTacSound = function(type = 'ping') {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'ping') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(980, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.11);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now); osc.stop(now + 0.12);
      } else if (type === 'boom') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(38, now + 0.28);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now); osc.stop(now + 0.3);
      } else if (type === 'chime') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(freq, now + idx * 0.12);
          g.gain.setValueAtTime(0.09, now + idx * 0.12);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.45);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(now + idx * 0.12); o.stop(now + idx * 0.12 + 0.46);
        });
      }
    } catch (e) {}
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('button, .roe-prod-card, .tank-card, .nav-link')) {
      window.playTacSound('ping');
    }
  });

  // 2. Левая нижняя панель: Звук + Режим ПНВ / Тепловизор
  const dock = document.createElement('div');
  dock.className = 'hud-dock';
  dock.innerHTML = `
    <button id="btn-hud-sound" class="hud-pill-btn">🔇 Звук: ВЫКЛ</button>
    <button id="btn-hud-vision" class="hud-pill-btn">👁️ Оптика: ОБЫЧНАЯ</button>
  `;
  document.body.appendChild(dock);

  const sndBtn = document.getElementById('btn-hud-sound');
  sndBtn.onclick = () => {
    soundEnabled = !soundEnabled;
    sndBtn.innerText = soundEnabled ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';
    sndBtn.classList.toggle('active', soundEnabled);
    if (soundEnabled) window.playTacSound('chime');
  };

  let visionMode = 0;
  const visBtn = document.getElementById('btn-hud-vision');
  visBtn.onclick = () => {
    visionMode = (visionMode + 1) % 3;
    document.body.classList.remove('mode-nvg', 'mode-thermal');
    if (visionMode === 1) {
      document.body.classList.add('mode-nvg');
      visBtn.innerText = '🟢 Оптика: ПНВ';
      visBtn.classList.add('active');
    } else if (visionMode === 2) {
      document.body.classList.add('mode-thermal');
      visBtn.innerText = '⚪ Оптика: ТЕПЛОВИЗОР';
      visBtn.classList.add('active');
    } else {
      visBtn.innerText = '👁️ Оптика: ОБЫЧНАЯ';
      visBtn.classList.remove('active');
    }
  };

  // 3. Новогодний ящик ВВТ в главном баннере
  const banner = document.querySelector('.home-banner');
  if (banner && !document.getElementById('ny-gift-box-btn')) {
    banner.insertAdjacentHTML('beforeend', `
      <button id="ny-gift-box-btn" class="ny-gift-btn" onclick="openNewYearGiftModal()">🎁 Новогодний ящик ВВТ</button>
    `);
  }

  window.openNewYearGiftModal = function() {
    if (typeof items === 'undefined' || !items.length) return;
    const giftItem = items[Math.floor(Math.random() * items.length)];
    if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(6);
    window.playTacSound('chime');

    const oldModal = document.getElementById('ny-gift-overlay');
    if (oldModal) oldModal.remove();

    document.body.insertAdjacentHTML('beforeend', `
      <div id="ny-gift-overlay" style="position:fixed;inset:0;background:rgba(3,7,14,0.88);z-index:400;display:flex;align-items:center;justify-content:center;padding:16px;">
        <div class="quiz-card" style="max-width:480px;width:100%;text-align:center;border-left:5px solid #facc15;position:relative;">
          <div class="struct-badge" style="color:#facc15;">🎄 С НОВЫМ 2027 ГОДОМ, ГРУППА ОП-16 (ЧПТК)!</div>
          <h3 style="color:#ffffff;margin:8px 0 12px;">Ваш новогодний образец дня:</h3>
          <div style="height:160px;display:flex;align-items:center;justify-content:center;margin-bottom:12px;">
            <img src="${giftItem.hero}" alt="${giftItem.name}" style="max-height:150px;max-width:100%;object-fit:contain;" onerror="handleImgFallback(this)">
          </div>
          <div style="color:#00b4ff;font-size:19px;font-weight:900;margin-bottom:8px;">${giftItem.name}</div>
          <p style="color:#c8def5;font-size:13.5px;margin-bottom:18px;">${giftItem.short}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn-go" style="width:auto;padding:10px 20px;" onclick="document.getElementById('ny-gift-overlay').remove(); openTank('${giftItem.id}');">Осмотреть в 3D →</button>
            <button class="ui-btn" style="padding:10px 18px;" onclick="document.getElementById('ny-gift-overlay').remove();">Закрыть</button>
          </div>
        </div>
      </div>
    `);
  };
})();
(function initSuperPackPart2() {
  const sp2Css = document.createElement('style');
  sp2Css.textContent = `
    /* 1. Снежные сугробы сверху на карточках в новогоднем режиме */
    body:not(.ny-off) .tank-card,
    body:not(.ny-off) .feature-box {
      border-top: 4px solid #e0f7ff !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7), 0 -4px 16px rgba(224, 247, 255, 0.35) !important;
    }

    /* 2. Снежный шлейф за курсором */
    .cursor-snowflake {
      position: fixed;
      pointer-events: none;
      color: #bceeff;
      font-size: 13px;
      text-shadow: 0 0 8px #00b4ff;
      z-index: 350;
      animation: cursorSnowFade 0.85s ease-out forwards;
    }
    @keyframes cursorSnowFade {
      0% { opacity: 0.95; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
      100% { opacity: 0; transform: translate(-50%, 18px) scale(0.4) rotate(120deg); }
    }
    body.ny-off .cursor-snowflake { display: none !important; }
  `;
  document.head.appendChild(sp2Css);

  // Снежный шлейф при движении мыши
  let lastSpark = 0;
  document.addEventListener('mousemove', (e) => {
    if (document.body.classList.contains('ny-off')) return;
    const modal = document.getElementById('viewer-modal');
    if (modal && modal.style.display === 'block') return;
    const now = Date.now();
    if (now - lastSpark < 55) return;
    lastSpark = now;

    const sp = document.createElement('div');
    sp.className = 'cursor-snowflake';
    sp.innerText = Math.random() > 0.5 ? '❄' : '✦';
    sp.style.left = e.clientX + 'px';
    sp.style.top = e.clientY + 'px';
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 850);
  });

  // Добавляем вкладки «Логистика ОП-16» и «Полигон ПВО» в верхнее меню
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-logistics')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-logistics"><a class="nav-link neon-nav-btn" onclick="showLogisticsPage()">Логистика ОП-16</a></li>
      <li class="nav-item nav-radar"><a class="nav-link neon-nav-btn" onclick="showRadarGamePage()">Полигон ПВО</a></li>
    `);
  }

  // --- МОДУЛЬ 1: КАЛЬКУЛЯТОР ВОИНСКОГО ЭШЕЛОНА (ЧПТК ОП-16) ---
  const logUnits = [
    { id: 't90m', name: 'ОБТ Т-90М «Прорыв»', mass: 48.0, len: 9.5, oversized: true },
    { id: 't80', name: 'ОБТ Т-80БВМ', mass: 46.0, len: 9.6, oversized: true },
    { id: 'bmp3k', name: 'БМП-3 (ДЗ «Кактус»)', mass: 20.5, len: 7.2, oversized: false },
    { id: 'btr82at', name: 'БТР-82АТ', mass: 16.0, len: 7.6, oversized: false },
    { id: 'koalitsiya', name: 'САУ 2С35 «Коалиция-СВ»', mass: 48.0, len: 11.9, oversized: true },
    { id: 'torm2', name: 'ЗРК 9К332 «Тор-М2»', mass: 34.0, len: 7.5, oversized: true },
    { id: 'kamaz', name: 'КамАЗ-5350 «Мустанг»', mass: 15.5, len: 7.9, oversized: false }
  ];
  const logCounts = { t90m: 2, t80: 0, bmp3k: 3, btr82at: 0, koalitsiya: 0, torm2: 1, kamaz: 2 };

  window.changeLogQty = function(id, delta) {
    logCounts[id] = Math.max(0, Math.min(30, (logCounts[id] || 0) + delta));
    showLogisticsPage(true);
  };

  window.showLogisticsPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Калькулятор воинских перевозок и логистики • ЧПТК ОП-16';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    let totalUnits = 0, totalMass = 0, heavyTrailers = 0, railPlatforms = 0, marchLength = 0;
    logUnits.forEach(u => {
      const q = logCounts[u.id] || 0;
      totalUnits += q;
      totalMass += q * u.mass;
      if (u.oversized) heavyTrailers += q;
      railPlatforms += u.mass > 30 ? q : Math.ceil(q / 2);
      marchLength += q * (u.len + 25);
    });
    const fuel100km = Math.round(totalMass * 2.4 + heavyTrailers * 45);

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Расчёт воинского эшелона и автоколонны (Отделение транспорта и логистики ЧПТК)</h2>
        <div class="cmp-grid">
          <div class="cmp-box">
            <h3 style="margin:0 0 14px; color:#00b4ff;">Состав перевозимой техники:</h3>
            ${logUnits.map(u => `
              <div class="log-row">
                <div>
                  <b style="color:#ffffff; font-size:14px;">${u.name}</b>
                  <div style="color:#8fb3d9; font-size:12px;">Масса: ${u.mass} т • ${u.oversized ? 'Требует трал ЧМЗАП-9990' : 'Своим ходом / ЖД-платформа'}</div>
                </div>
                <div class="log-qty-ctrl">
                  <button class="log-qty-btn" onclick="changeLogQty('${u.id}', -1)">−</button>
                  <span style="color:#00b4ff; font-weight:900; min-width:24px; text-align:center;">${logCounts[u.id] || 0}</span>
                  <button class="log-qty-btn" onclick="changeLogQty('${u.id}', 1)">+</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="cmp-box">
            <h3 style="margin:0 0 14px; color:#facc15;">Итоговая сводка логиста ОП-16:</h3>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
              <div class="stat-card"><div class="stat-val">${totalUnits} ед.</div><div class="stat-lbl">Всего техники</div></div>
              <div class="stat-card"><div class="stat-val">${totalMass.toFixed(1)} т</div><div class="stat-lbl">Общая масса груза</div></div>
              <div class="stat-card"><div class="stat-val">${heavyTrailers} шт.</div><div class="stat-lbl">Тягачей с тралом ЧМЗАП-9990</div></div>
              <div class="stat-card"><div class="stat-val">${railPlatforms} шт.</div><div class="stat-lbl">Ж/Д платформ (4-осных)</div></div>
              <div class="stat-card"><div class="stat-val">${(marchLength / 1000).toFixed(2)} км</div><div class="stat-lbl">Длина маршевой колонны</div></div>
              <div class="stat-card"><div class="stat-val">~${fuel100km} л</div><div class="stat-lbl">Расход ДТ на 100 км</div></div>
            </div>
            <button class="btn-go" onclick="openTank('chmzap')">Открыть 3D-модель автопоезда ЧМЗАП-9990 →</button>
          </div>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'logistics' }, '', '#logistics');
  };

  // --- МОДУЛЬ 2: МИНИ-ИГРА «НОВОГОДНИЙ ПЕРЕХВАТ ПВО» ---
  window.showRadarGamePage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Тактический радар ПВО • Новогодний полигон';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    box.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center;">
        <div style="margin-bottom: 14px; text-align:left;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title" style="text-align:left;">Тактический радар ПВО • Перехват воздушных целей</h2>
        <p style="color:#a8c4e0; font-size:14px;">Кликайте мышкой (или пальцем) по целям на радаре! Обычный БПЛА = <b>+10 очков</b>, Новогодний бонус 🎁 = <b>+30 очков</b>.</p>
        <div style="display:flex; justify-content:center; gap:24px; font-size:16px; font-weight:900; margin:10px 0;">
          <span style="color:#00b4ff;">СЧЁТ: <span id="rg-score">0</span></span>
          <span style="color:#facc15;">ВРЕМЯ: <span id="rg-time">30</span> сек.</span>
          <button id="rg-start-btn" class="btn-go" style="width:auto; padding:6px 18px;">Запустить радар ▶</button>
        </div>
        <canvas id="radar-game-canvas" width="760" height="400"></canvas>
      </div>
    `;

    const canvas = document.getElementById('radar-game-canvas');
    const ctx = canvas.getContext('2d');
    let score = 0, timeLeft = 30, running = false, sweep = 0, targets = [], blasts = [], timerInt = null;

    function spawnTarget() {
      const isGift = Math.random() < 0.28;
      const fromLeft = Math.random() < 0.5;
      targets.push({
        x: fromLeft ? -20 : canvas.width + 20,
        y: 45 + Math.random() * (canvas.height - 90),
        vx: (fromLeft ? 1 : -1) * (1.8 + Math.random() * 2.2),
        vy: (Math.random() - 0.5) * 1.1,
        r: isGift ? 22 : 18,
        isGift
      });
    }

    function shootAt(clientX, clientY) {
      if (!running) return;
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      const mx = (clientX - rect.left) * scaleX;
      const my = (clientY - rect.top) * scaleY;

      let hit = false;
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        if (Math.hypot(mx - t.x, my - t.y) <= t.r + 14) {
          score += t.isGift ? 30 : 10;
          document.getElementById('rg-score').innerText = score;
          blasts.push({ x: t.x, y: t.y, r: 6, alpha: 1, col: t.isGift ? '#facc15' : '#00b4ff' });
          if (typeof window.playTacSound === 'function') window.playTacSound(t.isGift ? 'chime' : 'boom');
          targets.splice(i, 1);
          hit = true;
          break;
        }
      }
      if (!hit) blasts.push({ x: mx, y: my, r: 4, alpha: 0.7, col: '#f43f5e' });
    }

    canvas.addEventListener('pointerdown', (e) => shootAt(e.clientX, e.clientY));

    document.getElementById('rg-start-btn').onclick = () => {
      score = 0; timeLeft = 30; targets = []; blasts = []; running = true;
      document.getElementById('rg-score').innerText = '0';
      document.getElementById('rg-time').innerText = '30';
      clearInterval(timerInt);
      timerInt = setInterval(() => {
        timeLeft--;
        const tEl = document.getElementById('rg-time');
        if (tEl) tEl.innerText = timeLeft;
        if (timeLeft <= 0) {
          running = false;
          clearInterval(timerInt);
          if (score >= 80 && typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(6);
        }
      }, 1000);
    };

    function loop() {
      if (!document.getElementById('radar-game-canvas')) { clearInterval(timerInt); return; }
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Сетка радара
      const cx = canvas.width / 2, cy = canvas.height / 2;
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.22)';
      ctx.lineWidth = 1;
      [65, 130, 195].forEach(rad => {
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy); ctx.moveTo(cx, 0); ctx.lineTo(cx, canvas.height); ctx.stroke();

      // Луч радара
      sweep += 0.035;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweep);
      const grad = ctx.createLinearGradient(0, 0, 220, 0);
      grad.addColorStop(0, 'rgba(0, 180, 255, 0.35)');
      grad.addColorStop(1, 'rgba(0, 180, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 220, -0.25, 0.25); ctx.closePath(); ctx.fill();
      ctx.restore();

      if (running && Math.random() < 0.045 && targets.length < 7) spawnTarget();

      // Цели
      ctx.font = '22px "Segoe UI Emoji", Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i];
        t.x += t.vx; t.y += t.vy;
        ctx.fillText(t.isGift ? '🎁' : '🛩️', t.x, t.y);
        if (t.x < -40 || t.x > canvas.width + 40) targets.splice(i, 1);
      }

      // Взрывы
      for (let i = blasts.length - 1; i >= 0; i--) {
        const b = blasts[i];
        b.r += 2.2; b.alpha -= 0.04;
        if (b.alpha <= 0) { blasts.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = b.alpha;
        ctx.strokeStyle = b.col;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      if (!running && timeLeft === 0) {
        ctx.fillStyle = 'rgba(5, 10, 18, 0.82)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 26px Arial';
        ctx.fillText(`СТРЕЛЬБЫ ОКОНЧЕНЫ! ИТОГОВЫЙ СЧЁТ: ${score}`, cx, cy);
      }

      requestAnimationFrame(loop);
    }
    loop();

    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'radar' }, '', '#radar');
  };

  // --- МОДУЛЬ 3: ОБНОВЛЁННЫЙ ДИНАМИЧЕСКИЙ ТЕСТ ВВТ С ФОТО ---
  const catNames = {
    land: 'Сухопутные войска', air: 'Воздушно-космические силы (ВКС)',
    navy: 'Военно-Морской Флот (ВМФ)', ad: 'Противовоздушная оборона (ПВО)',
    uav: 'Беспилотные летательные аппараты (БПЛА)', small: 'Стрелковое и переносное вооружение'
  };
  const shuffle = (arr) => {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };

  window.showQuizPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Динамический тест-тренажёр по ВВТ • ЧПТК ОП-16';

    const box = document.getElementById('catalog-container');
    if (!box || typeof items === 'undefined') return;

    const pool = shuffle(items);
    const questions = [];
    for (let i = 0; i < pool.length && questions.length < 10; i++) {
      const t = pool[i];
      const others = shuffle(items.filter(x => x.id !== t.id));
      const mode = questions.length % 3;
      if (mode === 0 && t.hero) {
        const opts = shuffle([t.name, others[0].name, others[1].name, others[2].name]);
        questions.push({ q: 'Определите образец техники по фотографии:', img: t.hero, opts, ans: opts.indexOf(t.name) });
      } else if (mode === 1) {
        const opts = shuffle([t.name, others[0].name, others[1].name, others[2].name]);
        questions.push({ q: `Какой образец соответствует описанию: «${t.short}»?`, img: null, opts, ans: opts.indexOf(t.name) });
      } else {
        const wrongCats = shuffle(Object.keys(catNames).filter(c => c !== t.cat)).slice(0, 3).map(c => catNames[c]);
        const corr = catNames[t.cat];
        const opts = shuffle([corr, ...wrongCats]);
        questions.push({ q: `К какому разделу Вооружённых Сил относится ${t.name}?`, img: null, opts, ans: opts.indexOf(corr) });
      }
    }

    let step = 0, score = 0;
    function renderQ() {
      if (step >= questions.length) {
        if (score >= 7 && typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(6);
        box.innerHTML = `
          <div style="grid-column:1/-1;">
            <div style="margin-bottom:18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
            <div class="quiz-card" style="text-align:center;">
              <div class="struct-badge">РЕЗУЛЬТАТ ПРОВЕРКИ ЗНАНИЙ</div>
              <h2 style="font-size:28px;color:#ffffff;margin:10px 0;">Ваш счёт: ${score} из ${questions.length}</h2>
              <button class="btn-go" style="width:auto;padding:12px 26px;" onclick="showQuizPage(true)">Новый случайный вариант теста ↻</button>
            </div>
          </div>
        `;
        return;
      }
      const q = questions[step];
      box.innerHTML = `
        <div style="grid-column:1/-1;">
          <div style="margin-bottom:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
            <button class="ui-btn" onclick="showQuizPage(true)">↻ Сменить набор вопросов</button>
          </div>
          <div class="quiz-card">
            <div class="struct-badge">ВОПРОС ${step + 1} ИЗ ${questions.length} • БАЛЛЫ: ${score}</div>
            <h3 style="color:#ffffff;font-size:20px;margin:8px 0 16px;">${q.q}</h3>
            ${q.img ? `<div style="height:185px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;"><img src="${q.img}" style="max-height:175px;max-width:100%;object-fit:contain;" onerror="handleImgFallback(this)"></div>` : ''}
            <div>${q.opts.map((o, idx) => `<button class="quiz-opt" data-idx="${idx}">${o}</button>`).join('')}</div>
            <div id="q-next" style="margin-top:16px;display:none;"><button id="q-next-btn" class="btn-go" style="width:auto;padding:10px 24px;">Следующий вопрос →</button></div>
          </div>
        </div>
      `;
      const btns = box.querySelectorAll('.quiz-opt');
      btns.forEach(b => b.onclick = () => {
        const ch = Number(b.dataset.idx);
        btns.forEach((el, i) => {
          el.disabled = true;
          if (i === q.ans) el.classList.add('correct');
          else if (i === ch) el.classList.add('wrong');
        });
        if (ch === q.ans) score++;
        document.getElementById('q-next').style.display = 'block';
      });
      document.getElementById('q-next-btn').onclick = () => { step++; renderQ(); };
    }
    renderQ();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'quiz' }, '', '#quiz');
  };
})();
(function initRedSquareConvoyAndBell() {
  const rsCss = document.createElement('style');
  rsCss.textContent = `
    /* 1. Полярное сияние в верхней части страницы */
    .aurora-sky {
      position: fixed; top: 0; left: 0; width: 100vw; height: 260px;
      pointer-events: none; z-index: 1; opacity: 0.55;
      background:
        radial-gradient(ellipse 60% 45% at 25% 15%, rgba(46, 204, 113, 0.32), transparent 70%),
        radial-gradient(ellipse 55% 50% at 75% 10%, rgba(0, 180, 255, 0.35), transparent 70%),
        radial-gradient(ellipse 45% 40% at 50% 25%, rgba(168, 85, 247, 0.25), transparent 70%);
      animation: auroraWave 11s ease-in-out infinite alternate;
    }
    @keyframes auroraWave {
      0% { transform: translateX(-4%) scaleY(0.92); filter: hue-rotate(0deg); }
      50% { transform: translateX(3%) scaleY(1.08); filter: hue-rotate(18deg); }
      100% { transform: translateX(-2%) scaleY(0.96); filter: hue-rotate(-14deg); }
    }

    /* 2. Неоновый силуэт Красной площади в главном баннере */
    .red-square-bg {
      position: absolute; right: 0; bottom: 0; width: 460px; max-width: 75%;
      height: 155px; pointer-events: none; opacity: 0.42; z-index: 1;
      filter: drop-shadow(0 0 12px rgba(0, 180, 255, 0.55));
    }
    .home-banner > *:not(.red-square-bg):not(.ny-tree-badge):not(.ny-baubles-wrap) {
      position: relative; z-index: 3;
    }

    /* 3. Новогодний танковый конвой по нижней кромке экрана */
    .ny-tank-convoy {
      position: fixed; bottom: 52px; left: -240px; width: 210px; height: 68px;
      pointer-events: none; z-index: 135;
      filter: drop-shadow(0 0 12px rgba(0, 180, 255, 0.8));
      animation: convoyDrive 36s linear infinite;
    }
    @keyframes convoyDrive {
      0% { transform: translateX(0); }
      45% { transform: translateX(calc(100vw + 280px)); }
      100% { transform: translateX(calc(100vw + 280px)); }
    }

    /* 4. Кнопка праздничного колокольчика */
    .ny-bell-btn {
      position: fixed; right: 315px; bottom: 18px; z-index: 140;
      background: rgba(6, 13, 24, 0.92); border: 1px solid #2ecc71;
      color: #2ecc71; font-size: 12px; font-weight: 800;
      letter-spacing: 0.6px; padding: 8px 14px; cursor: pointer;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(46, 204, 113, 0.35); transition: 0.25s;
    }
    .ny-bell-btn:hover, .ny-bell-btn.ringing {
      background: #2ecc71; color: #050910;
      animation: bellShake 0.4s ease-in-out infinite alternate;
    }
    @keyframes bellShake {
      0% { transform: rotate(-6deg); }
      100% { transform: rotate(6deg); }
    }

    /* 5. Компактный радиоэфир ОП-16 */
    .tac-radio-bar {
      margin-top: 14px; padding: 8px 14px;
      background: rgba(4, 10, 18, 0.88); border: 1px solid rgba(0, 180, 255, 0.35);
      border-left: 3px solid #2ecc71; font-family: monospace; font-size: 12.5px;
      color: #8ce99a; display: flex; align-items: center; gap: 10px;
      max-width: 680px;
    }
    .tac-radio-dot {
      width: 8px; height: 8px; border-radius: 50%; background: #2ecc71;
      box-shadow: 0 0 10px #2ecc71; animation: nyBlink 1s infinite alternate;
    }

    body.ny-off .aurora-sky,
    body.ny-off .red-square-bg,
    body.ny-off .ny-tank-convoy,
    body.ny-off .ny-bell-btn {
      display: none !important;
    }
  `;
  document.head.appendChild(rsCss);

  // 1. Северное сияние
  if (!document.querySelector('.aurora-sky')) {
    document.body.insertAdjacentHTML('afterbegin', '<div class="aurora-sky"></div>');
  }

  // 2. Неоновый силуэт Красной площади и Спасской башни в главном баннере + Радиоэфир ОП-16
  const banner = document.querySelector('.home-banner');
  if (banner) {
    if (!banner.querySelector('.red-square-bg')) {
      banner.insertAdjacentHTML('beforeend', `
        <svg class="red-square-bg" viewBox="0 0 460 155" fill="none" stroke="#00b4ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <!-- Зубцы Кремлёвской стены -->
          <path d="M0 148 H155 V122 H165 V130 H175 V122 H185 V130 H195 V122 H205 V148 H265 V122 H275 V130 H285 V122 H295 V130 H305 V122 H315 V148 H460"/>
          <!-- Спасская башня -->
          <rect x="210" y="72" width="50" height="76" fill="rgba(0,180,255,0.06)"/>
          <rect x="216" y="48" width="38" height="24"/>
          <!-- Куранты -->
          <circle cx="235" cy="60" r="9" stroke="#facc15" fill="rgba(250,204,21,0.12)"/>
          <line x1="235" y1="60" x2="235" y2="54" stroke="#facc15"/>
          <line x1="235" y1="60" x2="240" y2="60" stroke="#facc15"/>
          <!-- Шатёр башни и рубиновая звезда -->
          <polygon points="218,48 235,14 252,48" fill="rgba(0,180,255,0.1)"/>
          <line x1="235" y1="14" x2="235" y2="6" stroke="#f43f5e"/>
          <polygon points="235,1 236.8,5 241,5.3 237.8,8 238.8,12 235,9.8 231.2,12 232.2,8 229,5.3 233.2,5" fill="#f43f5e" stroke="#f43f5e"/>
          <!-- Купола Собора Василия Блаженного справа -->
          <path d="M350 148 V112 C350 96 374 96 374 112 V148"/>
          <path d="M352 104 Q362 84 372 104" stroke="#facc15"/>
          <path d="M385 148 V100 C385 80 417 80 417 100 V148"/>
          <path d="M387 92 Q401 66 415 92" stroke="#2ecc71"/>
        </svg>
      `);
    }

    if (!document.getElementById('tac-radio-feed')) {
      banner.insertAdjacentHTML('beforeend', `
        <div id="tac-radio-feed" class="tac-radio-bar">
          <span class="tac-radio-dot"></span>
          <span id="tac-radio-msg">[ЭФИР ОП-16]: Расчёт С-400 «Триумф» на боевом дежурстве. Небо чистое!</span>
        </div>
      `);

      const radioMessages = [
        '[ЭФИР ОП-16]: Автопоезд Урал-4420 с тралом ЧМЗАП-9990 прибыл на погрузку ОБТ Т-90М.',
        '[БОРТ-52 • КА-52]: Воздушная разведка завершена, передаю координаты целей в штаб.',
        '[РАСЧЁТ С-400]: Сектор ПВО под контролем, сопровождаем новогодний борт Деда Мороза!',
        '[ЭКИПАЖ Т-80БВМ]: ГТД-1250 запущен при -42°C, выходим на рубеж открытия огня.',
        '[ФЛАГМАН ВМФ]: ТАРКР «Пётр Великий» держит курс в Баренцевом море. С наступающим 2027 годом!'
      ];
      let rIdx = 0;
      setInterval(() => {
        const el = document.getElementById('tac-radio-msg');
        if (!el) return;
        rIdx = (rIdx + 1) % radioMessages.length;
        el.innerText = radioMessages[rIdx];
      }, 5500);
    }
  }

  // 3. Новогодний танковый конвой с ёлкой на башне
  if (!document.querySelector('.ny-tank-convoy')) {
    document.body.insertAdjacentHTML('beforeend', `
      <svg class="ny-tank-convoy" viewBox="0 0 210 68" fill="none" stroke="#00b4ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <!-- Гусеницы -->
        <rect x="18" y="46" width="118" height="16" rx="8" fill="rgba(0,180,255,0.1)"/>
        <circle cx="28" cy="54" r="4"/><circle cx="46" cy="54" r="4"/><circle cx="64" cy="54" r="4"/>
        <circle cx="82" cy="54" r="4"/><circle cx="100" cy="54" r="4"/><circle cx="122" cy="54" r="4"/>
        <!-- Корпус и башня -->
        <path d="M14 46 L26 34 H128 L142 46 Z" fill="rgba(0,180,255,0.14)"/>
        <path d="M44 34 L52 22 H102 L114 30 L108 34 Z" fill="rgba(0,180,255,0.18)"/>
        <!-- Пушка с новогодним огоньком на дуле -->
        <line x1="112" y1="27" x2="188" y2="25" stroke-width="2.4"/>
        <circle cx="191" cy="25" r="3.5" fill="#facc15" stroke="none"/>
        <!-- Новогодняя ёлочка на башне танка -->
        <polygon points="72,4 62,15 67,15 59,22 85,22 77,15 82,15" stroke="#2ecc71" fill="rgba(46,204,113,0.28)"/>
        <circle cx="72" cy="3" r="2.2" fill="#f43f5e" stroke="none"/>
      </svg>
    `);
  }

  // 4. Колокольчик с аркадной/праздничной мелодией в стиле лобби Fortnite
  let bellPlaying = false;
  let bellTimer = null;

  function playLobbyHolidayMelody(btnEl) {
    if (bellPlaying) {
      bellPlaying = false;
      clearTimeout(bellTimer);
      btnEl.classList.remove('ringing');
      btnEl.innerText = '🔔 Мелодия';
      return;
    }

    bellPlaying = true;
    btnEl.classList.add('ringing');
    btnEl.innerText = '🔔 Играет... (Стоп)';
    if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);

    // Бодрая синтезаторная аркадная мелодия (Jingle Bells + ритмичный бас)
    const melody = [
      [659.25, 0.22], [659.25, 0.22], [659.25, 0.44],
      [659.25, 0.22], [659.25, 0.22], [659.25, 0.44],
      [659.25, 0.22], [783.99, 0.22], [523.25, 0.30], [587.33, 0.16], [659.25, 0.65],
      [698.46, 0.22], [698.46, 0.22], [698.46, 0.30], [698.46, 0.16],
      [698.46, 0.22], [659.25, 0.22], [659.25, 0.22], [659.25, 0.22],
      [659.25, 0.22], [587.33, 0.22], [587.33, 0.22], [659.25, 0.22], [587.33, 0.42], [783.99, 0.48]
    ];

    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      let t = ctx.currentTime + 0.05;
      melody.forEach(([freq, dur], i) => {
        const osc = ctx.createOscillator();
        const bass = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        bass.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        bass.frequency.setValueAtTime(i % 2 === 0 ? 130.81 : 196.0, t);

        gain.gain.setValueAtTime(0.11, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);

        osc.connect(gain);
        bass.connect(gain);
        gain.connect(ctx.destination);

        osc.start(t); osc.stop(t + dur);
        bass.start(t); bass.stop(t + dur * 0.7);
        t += dur + 0.03;
      });

      const totalMs = (t - ctx.currentTime) * 1000;
      bellTimer = setTimeout(() => {
        bellPlaying = false;
        btnEl.classList.remove('ringing');
        btnEl.innerText = '🔔 Мелодия';
      }, totalMs);
    } catch (e) {
      bellPlaying = false;
      btnEl.classList.remove('ringing');
    }
  }

  const bellBtn = document.createElement('button');
  bellBtn.className = 'ny-bell-btn';
  bellBtn.innerText = '🔔 Мелодия';
  bellBtn.onclick = () => playLobbyHolidayMelody(bellBtn);
  document.body.appendChild(bellBtn);
})();
(function fixSoundAndCalculatorScroll() {
  // 1. Убираем кнопку звука и озвучку кликов
  const sndBtn = document.getElementById('btn-hud-sound');
  if (sndBtn) sndBtn.remove();
  window.playTacSound = function() {};

  // 2. Убираем прыжок вверх при нажатии на + и − в калькуляторе логистики
  const origChangeQty = window.changeLogQty;
  if (typeof origChangeQty === 'function') {
    window.changeLogQty = function(id, delta) {
      const savedY = window.scrollY;
      origChangeQty(id, delta);
      window.scrollTo(0, savedY);
    };
  }
})();
(function cleanUpAndInteractiveTree() {
  // 1. Удаляем катающийся танк, радиоэфир и кнопку оптики
  document.querySelectorAll('.ny-tank-convoy, #tac-radio-feed, .hud-dock').forEach(el => el.remove());

  // 2. Переставляем ёлочку левее (чтобы не мешала Спасской башне) и делаем её интерактивной (можно наряжать кликами!)
  const oldTree = document.querySelector('.ny-tree-badge');
  if (oldTree) oldTree.remove();

  const banner = document.querySelector('.home-banner');
  if (banner) {
    banner.insertAdjacentHTML('beforeend', `
      <div id="interactive-ny-tree" title="Кликайте по ёлке, чтобы повесить игрушки!" style="
        position: absolute; right: 325px; bottom: 14px; width: 82px; height: 96px;
        cursor: pointer; z-index: 6; pointer-events: auto;
        filter: drop-shadow(0 0 14px rgba(0, 180, 255, 0.7));
        transition: transform 0.2s;
      ">
        <svg viewBox="0 0 80 96" fill="none" stroke="#00b4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%;">
          <polygon id="tree-star" points="40,4 43,12 51,12.5 45,17.5 47,25 40,20.5 33,25 35,17.5 29,12.5 37,12" stroke="#facc15" fill="rgba(250,204,21,0.18)"/>
          <path d="M40 22 L22 44 H32 L17 64 H30 L12 84 H68 L50 64 H63 L48 44 H58 Z" fill="rgba(0,180,255,0.1)"/>
          <rect x="35" y="84" width="10" height="9" stroke="#38bdf8"/>
          <!-- Игрушки на ёлке (зажигаются по клику) -->
          <circle class="tree-orn" cx="35" cy="36" r="3.4" fill="#f43f5e" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="46" cy="40" r="3.4" fill="#facc15" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="29" cy="54" r="3.6" fill="#2ecc71" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="42" cy="57" r="3.6" fill="#00b4ff" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="52" cy="55" r="3.4" fill="#f43f5e" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="24" cy="75" r="3.8" fill="#facc15" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="40" cy="73" r="3.8" fill="#a855f7" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="56" cy="76" r="3.8" fill="#2ecc71" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
        </svg>
        <div id="tree-hint-lbl" style="text-align:center; font-size:9.5px; font-weight:800; color:#facc15; letter-spacing:0.5px; margin-top:-6px; text-shadow:0 0 6px #000;">НАРЯДИ МЕНЯ ✨</div>
      </div>
    `);

    const treeWrap = document.getElementById('interactive-ny-tree');
    let ornCount = 0;
    treeWrap.onclick = () => {
      const orns = treeWrap.querySelectorAll('.tree-orn');
      const hint = document.getElementById('tree-hint-lbl');
      const star = document.getElementById('tree-star');

      treeWrap.style.transform = 'scale(1.08)';
      setTimeout(() => { treeWrap.style.transform = 'scale(1)'; }, 180);

      if (ornCount < orns.length) {
        orns[ornCount].style.opacity = '1';
        ornCount++;
        if (hint) hint.innerText = `ШАРОВ: ${ornCount} / ${orns.length}`;
        if (ornCount === orns.length) {
          if (star) star.setAttribute('fill', '#facc15');
          if (hint) hint.innerText = 'ЁЛКА ГОТОВА! 🎆';
          if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(5);
        }
      } else {
        orns.forEach(o => { o.style.opacity = '0'; });
        if (star) star.setAttribute('fill', 'rgba(250,204,21,0.18)');
        ornCount = 0;
        if (hint) hint.innerText = 'НАРЯДИ МЕНЯ ✨';
      }
    };
  }

  // 3. Заменяем «пиксельную» мелодию на мягкий хрустальный перезвон колокольчиков / музыкальной шкатулки
  const oldBell = document.querySelector('.ny-bell-btn');
  if (oldBell) {
    const newBell = oldBell.cloneNode(true);
    oldBell.parentNode.replaceChild(newBell, oldBell);

    let playing = false;
    let stopFlag = false;
    let activeCtx = null;

    function playCrystalBellNote(ctx, freq, startTime, duration, vol = 0.08) {
      // Основной чистый синусоидальный тон + мягкий обертон колокольчика
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 2, startTime);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.18, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(vol, startTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc1.connect(gain);
      osc2.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.05);
      osc2.stop(startTime + duration + 0.05);
    }

    newBell.onclick = () => {
      if (playing) {
        stopFlag = true;
        playing = false;
        if (activeCtx) { try { activeCtx.close(); } catch (e) {} }
        newBell.classList.remove('ringing');
        newBell.innerText = '🔔 Мелодия';
        return;
      }

      playing = true;
      stopFlag = false;
      newBell.classList.add('ringing');
      newBell.innerText = '🔔 Играет... (Стоп)';
      if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);

      // Мелодия «We Wish You a Merry Christmas / Новогодняя шкатулка» в мягком высоком регистре
      const notes = [
        [587.33, 0.35], [783.99, 0.35], [783.99, 0.18], [880.00, 0.18], [783.99, 0.18], [739.99, 0.18],
        [659.25, 0.35], [659.25, 0.35], [659.25, 0.35],
        [880.00, 0.35], [880.00, 0.18], [987.77, 0.18], [880.00, 0.18], [783.99, 0.18],
        [739.99, 0.35], [587.33, 0.35], [587.33, 0.35],
        [987.77, 0.35], [987.77, 0.18], [1046.50, 0.18], [987.77, 0.18], [880.00, 0.18],
        [783.99, 0.35], [659.25, 0.35], [587.33, 0.18], [587.33, 0.18],
        [659.25, 0.35], [880.00, 0.35], [739.99, 0.35], [783.99, 0.75]
      ];

      try {
        activeCtx = new (window.AudioContext || window.webkitAudioContext)();
        let t = activeCtx.currentTime + 0.05;
        notes.forEach(([freq, dur]) => {
          playCrystalBellNote(activeCtx, freq, t, dur * 1.45, 0.075);
          t += dur;
        });

        const totalMs = (t - activeCtx.currentTime) * 1000;
        setTimeout(() => {
          if (!stopFlag) {
            playing = false;
            newBell.classList.remove('ringing');
            newBell.innerText = '🔔 Мелодия';
          }
        }, totalMs);
      } catch (e) {
        playing = false;
        newBell.classList.remove('ringing');
      }
    };
  }
})();
(function addLaunchButtonAndTacticalBoard() {
  const lbCss = document.createElement('style');
  lbCss.textContent = `
    /* 1. Тактическая кнопка ПУСК под защитной крышкой в левом нижнем углу */
    .launch-pad-box {
      position: fixed; left: 18px; bottom: 18px; z-index: 150;
      display: flex; align-items: center; gap: 10px;
      background: rgba(6, 12, 22, 0.94); border: 1px solid #f43f5e;
      border-left: 4px solid #f43f5e; padding: 8px 14px;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 22px rgba(244, 63, 94, 0.35);
      cursor: pointer; user-select: none; transition: 0.25s;
    }
    .launch-pad-box:hover {
      box-shadow: 0 0 30px rgba(244, 63, 94, 0.65);
      transform: translateY(-2px);
    }
    .launch-cap {
      width: 24px; height: 24px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #ff8fa3, #e11d48);
      border: 2px solid #facc15; box-shadow: 0 0 12px #f43f5e;
      transition: transform 0.3s;
    }
    .launch-pad-box.arming .launch-cap {
      transform: scale(1.2);
      box-shadow: 0 0 22px #facc15;
    }
    .launch-label {
      color: #ffffff; font-size: 12px; font-weight: 900;
      letter-spacing: 1px; text-transform: uppercase;
    }
    body.ny-off .launch-pad-box { display: none !important; }

    /* 2. Конструктор «Боевой порядок» */
    .tb-toolbar {
      display: flex; gap: 10px; flex-wrap: wrap; margin: 14px 0;
      align-items: center;
    }
    .tb-unit-btn {
      background: #0a1626; border: 1px solid #1d4e80; color: #e6f2ff;
      padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
      clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
      transition: 0.2s;
    }
    .tb-unit-btn.active, .tb-unit-btn:hover {
      border-color: #00b4ff; background: rgba(0, 180, 255, 0.2); color: #00b4ff;
    }
    #tactical-board-canvas {
      width: 100%; max-width: 860px; height: 440px; display: block; margin: 12px auto;
      background:
        radial-gradient(circle at 50% 50%, #0d2238 0%, #050b14 100%);
      border: 2px solid #00b4ff; box-shadow: 0 0 28px rgba(0, 180, 255, 0.3);
      cursor: crosshair; touch-action: none;
    }
  `;
  document.head.appendChild(lbCss);

  // --- 1. КНОПКА «🚀 ПУСК» С ОБРАТНЫМ ОТСЧЁТОМ И ЗАПУСКОМ РАКЕТЫ В ЗВЕЗДУ ---
  if (!document.getElementById('ny-launch-pad')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="ny-launch-pad" class="launch-pad-box" title="Запустить новогоднюю ракету!">
        <div class="launch-cap"></div>
        <div id="launch-pad-text" class="launch-label">🚀 ПУСК САЛЮТА</div>
      </div>
    `);
  }

  let launching = false;
  document.getElementById('ny-launch-pad').onclick = () => {
    if (launching) return;
    launching = true;
    const pad = document.getElementById('ny-launch-pad');
    const txt = document.getElementById('launch-pad-text');
    pad.classList.add('arming');

    let count = 3;
    txt.innerText = `ОТСЧЁТ: ${count}...`;
    const cd = setInterval(() => {
      count--;
      if (count > 0) {
        txt.innerText = `ОТСЧЁТ: ${count}...`;
      } else {
        clearInterval(cd);
        txt.innerText = '🔥 СТАРТ!';
        fireStarRocket();
        setTimeout(() => {
          pad.classList.remove('arming');
          txt.innerText = '🚀 ПУСК САЛЮТА';
          launching = false;
        }, 2200);
      }
    }, 550);
  };

  function fireStarRocket() {
    const c = document.createElement('canvas');
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:380;';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');

    let rx = c.width * 0.5;
    let ry = c.height - 40;
    const targetY = c.height * 0.26;
    const trail = [];
    const starSparks = [];
    let exploded = false;

    if (typeof window.launchHolidaySalute === 'function') {
      setTimeout(() => window.launchHolidaySalute(5), 650);
    }

    function step() {
      ctx.clearRect(0, 0, c.width, c.height);

      if (!exploded) {
        ry -= 12;
        rx += Math.sin(ry * 0.04) * 1.4;
        trail.push({ x: rx, y: ry, alpha: 1 });

        // Рисуем ракету
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Огненный хвост
        for (let i = trail.length - 1; i >= 0; i--) {
          const t = trail[i];
          t.alpha -= 0.045;
          if (t.alpha <= 0) { trail.splice(i, 1); continue; }
          ctx.fillStyle = `rgba(250, 204, 21, ${t.alpha})`;
          ctx.beginPath();
          ctx.arc(t.x, t.y, 3.2 * t.alpha, 0, Math.PI * 2);
          ctx.fill();
        }

        if (ry <= targetY) {
          exploded = true;
          // Формируем взрыв в виде 5-конечной звезды
          const points = 60;
          for (let i = 0; i < points; i++) {
            const a = (Math.PI * 2 * i) / points;
            const starRadius = (i % 6 === 0) ? 6.2 : 2.8;
            starSparks.push({
              x: rx, y: ry,
              vx: Math.cos(a) * starRadius,
              vy: Math.sin(a) * starRadius,
              alpha: 1,
              col: i % 2 === 0 ? '#facc15' : '#00b4ff'
            });
          }
        }
      } else {
        for (let i = starSparks.length - 1; i >= 0; i--) {
          const s = starSparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vy += 0.04;
          s.vx *= 0.97;
          s.alpha -= 0.018;
          if (s.alpha <= 0) { starSparks.splice(i, 1); continue; }
          ctx.save();
          ctx.globalAlpha = s.alpha;
          ctx.fillStyle = s.col;
          ctx.shadowColor = s.col;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!exploded || starSparks.length > 0) {
        requestAnimationFrame(step);
      } else {
        c.remove();
      }
    }
    step();
  }

  // --- 2. ВКЛАДКА «БОЕВОЙ ПОРЯДОК» (ТАКТИЧЕСКАЯ СХЕМА РАССТАНОВКИ) ---
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-tboard')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-tboard"><a class="nav-link neon-nav-btn" onclick="showTacticalBoardPage()">Боевой порядок</a></li>
    `);
  }

  window.showTacticalBoardPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Тактическая доска • Расстановка сил и средств';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Тактическая доска «Боевой порядок»</h2>
        <p style="color:#a8c4e0; font-size:14px;">Выберите тип техники или инструмент «Стрелка наступления» и кликайте по тактической карте, чтобы расставить подразделения.</p>
        <div class="tb-toolbar">
          <button class="tb-unit-btn active" data-tool="tank">🛡️ Танк (Т-90М)</button>
          <button class="tb-unit-btn" data-tool="ifv">🚜 БМП / БТР</button>
          <button class="tb-unit-btn" data-tool="arty">💥 САУ / РСЗО</button>
          <button class="tb-unit-btn" data-tool="pvo">📡 ЗРК С-400</button>
          <button class="tb-unit-btn" data-tool="heli">🚁 Вертолёт Ка-52</button>
          <button class="tb-unit-btn" data-tool="arrow">↗️ Стрелка удара</button>
          <button id="tb-clear-btn" class="ui-btn" style="margin-left:auto; border-color:#f43f5e; color:#f43f5e;">Очистить карту ✕</button>
        </div>
        <canvas id="tactical-board-canvas" width="840" height="430"></canvas>
      </div>
    `;

    const canvas = document.getElementById('tactical-board-canvas');
    const ctx = canvas.getContext('2d');
    let currentTool = 'tank';
    const placedUnits = [];
    const arrows = [];
    let dragStart = null;

    const toolMeta = {
      tank: { icon: '🛡️', label: 'ТБ (Т-90М)', col: '#2ecc71' },
      ifv:  { icon: '🚜', label: 'МСБ (БМП-3)', col: '#38bdf8' },
      arty: { icon: '💥', label: 'АРТ (2С35)', col: '#facc15' },
      pvo:  { icon: '📡', label: 'ПВО (С-400)', col: '#ff7b00' },
      heli: { icon: '🚁', label: 'АА (Ка-52)', col: '#a855f7' }
    };

    box.querySelectorAll('.tb-unit-btn').forEach(btn => {
      btn.onclick = () => {
        box.querySelectorAll('.tb-unit-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTool = btn.dataset.tool;
      };
    });

    document.getElementById('tb-clear-btn').onclick = () => {
      placedUnits.length = 0;
      arrows.length = 0;
      drawBoard();
    };

    function getCoords(e) {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      const p = getCoords(e);
      if (currentTool === 'arrow') {
        dragStart = p;
      } else {
        placedUnits.push({ x: p.x, y: p.y, type: currentTool });
        drawBoard();
      }
    });

    canvas.addEventListener('pointerup', (e) => {
      if (currentTool === 'arrow' && dragStart) {
        const end = getCoords(e);
        if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) {
          arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y });
        }
        dragStart = null;
        drawBoard();
      }
    });

    function drawArrow(x1, y1, x2, y2) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = '#f43f5e';
      ctx.fillStyle = '#f43f5e';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 14 * Math.cos(angle - 0.4), y2 - 14 * Math.sin(angle - 0.4));
      ctx.lineTo(x2 - 14 * Math.cos(angle + 0.4), y2 - 14 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fill();
    }

    function drawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Координатная сетка
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      // Линия рубежа обороны
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.45)';
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(0, canvas.height * 0.48);
      ctx.quadraticCurveTo(canvas.width * 0.5, canvas.height * 0.36, canvas.width, canvas.height * 0.52);
      ctx.stroke();
      ctx.setLineDash([]);

      // Стрелки
      arrows.forEach(a => drawArrow(a.x1, a.y1, a.x2, a.y2));

      // Расставленная техника
      placedUnits.forEach(u => {
        const meta = toolMeta[u.type];
        ctx.fillStyle = 'rgba(6, 14, 26, 0.92)';
        ctx.strokeStyle = meta.col;
        ctx.lineWidth = 2;
        ctx.fillRect(u.x - 42, u.y - 22, 84, 44);
        ctx.strokeRect(u.x - 42, u.y - 22, 84, 44);

        ctx.font = '16px "Segoe UI Emoji", Arial';
        ctx.textAlign = 'center';
        ctx.fillText(meta.icon, u.x, u.y - 3);

        ctx.fillStyle = meta.col;
        ctx.font = 'bold 10.5px Arial';
        ctx.fillText(meta.label, u.x, u.y + 14);
      });
    }

    drawBoard();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
  };
})();
(function finalizeAllTacticalAndNewYearFeatures() {
  const css = document.createElement('style');
  css.textContent = `
    .nav-wrap { max-width: 1420px !important; padding: 0 10px !important; }
    .brand { font-size: 14.5px !important; letter-spacing: 0.8px !important; margin-right: 6px !important; }
    .neon-nav-btn { font-size: 11px !important; padding: 0 6px !important; white-space: nowrap !important; }

    #tac-radio-feed, .hud-dock, .ny-tree-badge, .ny-tank-convoy { display: none !important; }

    #interactive-ny-tree {
      position: absolute; right: 340px; bottom: 14px; width: 82px; height: 96px;
      cursor: pointer; z-index: 8; pointer-events: auto;
      filter: drop-shadow(0 0 14px rgba(0, 180, 255, 0.75));
      transition: transform 0.2s;
    }
    body.ny-off #interactive-ny-tree,
    body.ny-off .launch-pad-box { display: none !important; }

    .launch-pad-box {
      position: fixed; left: 18px; bottom: 18px; z-index: 150;
      display: flex; align-items: center; gap: 10px;
      background: rgba(6, 12, 22, 0.94); border: 1px solid #f43f5e;
      border-left: 4px solid #f43f5e; padding: 8px 14px;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 22px rgba(244, 63, 94, 0.4);
      cursor: pointer; user-select: none; transition: 0.25s;
    }
    .launch-pad-box:hover { box-shadow: 0 0 30px rgba(244, 63, 94, 0.7); transform: translateY(-2px); }
    .launch-cap {
      width: 22px; height: 22px; border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #ff8fa3, #e11d48);
      border: 2px solid #facc15; box-shadow: 0 0 12px #f43f5e;
    }
    .launch-label { color: #ffffff; font-size: 12px; font-weight: 900; letter-spacing: 1px; }

    .tb-toolbar { display: flex; gap: 10px; flex-wrap: wrap; margin: 14px 0; align-items: center; }
    .tb-unit-btn {
      background: #0a1626; border: 1px solid #1d4e80; color: #e6f2ff;
      padding: 8px 14px; font-size: 13px; font-weight: 700; cursor: pointer;
      clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);
      transition: 0.2s;
    }
    .tb-unit-btn.active, .tb-unit-btn:hover {
      border-color: #00b4ff; background: rgba(0, 180, 255, 0.2); color: #00b4ff;
    }
    #tactical-board-canvas {
      width: 100%; max-width: 860px; height: 440px; display: block; margin: 12px auto;
      background: radial-gradient(circle at 50% 50%, #0d2238 0%, #050b14 100%);
      border: 2px solid #00b4ff; box-shadow: 0 0 28px rgba(0, 180, 255, 0.3);
      cursor: crosshair; touch-action: none;
    }
  `;
  document.head.appendChild(css);

  // 1. Интерактивная ёлка левее Спасской башни
  const banner = document.querySelector('.home-banner');
  if (banner && !document.getElementById('interactive-ny-tree')) {
    banner.insertAdjacentHTML('beforeend', `
      <div id="interactive-ny-tree" title="Нажмите, чтобы повесить игрушки на ёлку!">
        <svg viewBox="0 0 80 96" fill="none" stroke="#00b4ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:100%;height:100%;">
          <polygon id="tree-star" points="40,4 43,12 51,12.5 45,17.5 47,25 40,20.5 33,25 35,17.5 29,12.5 37,12" stroke="#facc15" fill="rgba(250,204,21,0.18)"/>
          <path d="M40 22 L22 44 H32 L17 64 H30 L12 84 H68 L50 64 H63 L48 44 H58 Z" fill="rgba(0,180,255,0.1)"/>
          <rect x="35" y="84" width="10" height="9" stroke="#38bdf8"/>
          <circle class="tree-orn" cx="35" cy="36" r="3.4" fill="#f43f5e" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="46" cy="40" r="3.4" fill="#facc15" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="29" cy="54" r="3.6" fill="#2ecc71" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="42" cy="57" r="3.6" fill="#00b4ff" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="52" cy="55" r="3.4" fill="#f43f5e" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="24" cy="75" r="3.8" fill="#facc15" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="40" cy="73" r="3.8" fill="#a855f7" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
          <circle class="tree-orn" cx="56" cy="76" r="3.8" fill="#2ecc71" stroke="#ffffff" stroke-width="0.8" style="opacity:0; transition:0.3s;"/>
        </svg>
        <div id="tree-hint-lbl" style="text-align:center; font-size:9.5px; font-weight:800; color:#facc15; margin-top:-6px; text-shadow:0 0 6px #000;">НАРЯДИ МЕНЯ ✨</div>
      </div>
    `);

    const treeWrap = document.getElementById('interactive-ny-tree');
    let ornCount = 0;
    treeWrap.onclick = () => {
      const orns = treeWrap.querySelectorAll('.tree-orn');
      const hint = document.getElementById('tree-hint-lbl');
      const star = document.getElementById('tree-star');
      treeWrap.style.transform = 'scale(1.08)';
      setTimeout(() => { treeWrap.style.transform = 'scale(1)'; }, 180);

      if (ornCount < orns.length) {
        orns[ornCount].style.opacity = '1';
        ornCount++;
        if (hint) hint.innerText = `ШАРОВ: ${ornCount} / ${orns.length}`;
        if (ornCount === orns.length) {
          if (star) star.setAttribute('fill', '#facc15');
          if (hint) hint.innerText = 'ЁЛКА ГОТОВА! 🎆';
          if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(5);
        }
      } else {
        orns.forEach(o => { o.style.opacity = '0'; });
        if (star) star.setAttribute('fill', 'rgba(250,204,21,0.18)');
        ornCount = 0;
        if (hint) hint.innerText = 'НАРЯДИ МЕНЯ ✨';
      }
    };
  }

  // 2. Кнопка ПУСК с обратным отсчётом и ракетой-звездой
  if (!document.getElementById('ny-launch-pad')) {
    document.body.insertAdjacentHTML('beforeend', `
      <div id="ny-launch-pad" class="launch-pad-box">
        <div class="launch-cap"></div>
        <div id="launch-pad-text" class="launch-label">🚀 ПУСК САЛЮТА</div>
      </div>
    `);

    let launching = false;
    document.getElementById('ny-launch-pad').onclick = () => {
      if (launching) return;
      launching = true;
      const txt = document.getElementById('launch-pad-text');
      let count = 3;
      txt.innerText = `ОТСЧЁТ: ${count}...`;
      const cd = setInterval(() => {
        count--;
        if (count > 0) {
          txt.innerText = `ОТСЧЁТ: ${count}...`;
        } else {
          clearInterval(cd);
          txt.innerText = '🔥 СТАРТ!';
          fireStarRocket();
          setTimeout(() => {
            txt.innerText = '🚀 ПУСК САЛЮТА';
            launching = false;
          }, 2200);
        }
      }, 500);
    };
  }

  function fireStarRocket() {
    const c = document.createElement('canvas');
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:380;';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');

    let rx = c.width * 0.5, ry = c.height - 40;
    const targetY = c.height * 0.25;
    const trail = [], sparks = [];
    let exploded = false;

    if (typeof window.launchHolidaySalute === 'function') {
      setTimeout(() => window.launchHolidaySalute(5), 600);
    }

    function step() {
      ctx.clearRect(0, 0, c.width, c.height);
      if (!exploded) {
        ry -= 12;
        rx += Math.sin(ry * 0.04) * 1.4;
        trail.push({ x: rx, y: ry, alpha: 1 });
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(rx, ry, 4.5, 0, Math.PI * 2); ctx.fill();

        for (let i = trail.length - 1; i >= 0; i--) {
          const t = trail[i];
          t.alpha -= 0.045;
          if (t.alpha <= 0) { trail.splice(i, 1); continue; }
          ctx.fillStyle = `rgba(250, 204, 21, ${t.alpha})`;
          ctx.beginPath(); ctx.arc(t.x, t.y, 3.2 * t.alpha, 0, Math.PI * 2); ctx.fill();
        }
        if (ry <= targetY) {
          exploded = true;
          for (let i = 0; i < 60; i++) {
            const a = (Math.PI * 2 * i) / 60;
            const r = (i % 6 === 0) ? 6.2 : 2.8;
            sparks.push({ x: rx, y: ry, vx: Math.cos(a) * r, vy: Math.sin(a) * r, alpha: 1, col: i % 2 === 0 ? '#facc15' : '#00b4ff' });
          }
        }
      } else {
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx; s.y += s.vy; s.vy += 0.04; s.vx *= 0.97; s.alpha -= 0.018;
          if (s.alpha <= 0) { sparks.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = s.alpha; ctx.fillStyle = s.col; ctx.shadowColor = s.col; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }
      }
      if (!exploded || sparks.length > 0) requestAnimationFrame(step);
      else c.remove();
    }
    step();
  }

  // 3. Тактическая доска «Боевой порядок» в верхнем меню
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-tboard')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-tboard"><a class="nav-link neon-nav-btn" onclick="showTacticalBoardPage()">Боевой порядок</a></li>
    `);
  }

  window.showTacticalBoardPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Тактическая доска • Расстановка сил и средств';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Тактическая доска «Боевой порядок»</h2>
        <p style="color:#a8c4e0; font-size:14px;">Выберите тип техники или «Стрелку удара» и кликайте по карте, чтобы расставить подразделения.</p>
        <div class="tb-toolbar">
          <button class="tb-unit-btn active" data-tool="tank">🛡️ Танк (Т-90М)</button>
          <button class="tb-unit-btn" data-tool="ifv">🚜 БМП / БТР</button>
          <button class="tb-unit-btn" data-tool="arty">💥 САУ / РСЗО</button>
          <button class="tb-unit-btn" data-tool="pvo">📡 ЗРК С-400</button>
          <button class="tb-unit-btn" data-tool="heli">🚁 Вертолёт Ка-52</button>
          <button class="tb-unit-btn" data-tool="arrow">↗️ Стрелка удара</button>
          <button id="tb-clear-btn" class="ui-btn" style="margin-left:auto; border-color:#f43f5e; color:#f43f5e;">Очистить карту ✕</button>
        </div>
        <canvas id="tactical-board-canvas" width="840" height="430"></canvas>
      </div>
    `;

    const canvas = document.getElementById('tactical-board-canvas');
    const ctx = canvas.getContext('2d');
    let currentTool = 'tank';
    const placedUnits = [], arrows = [];
    let dragStart = null;

    const toolMeta = {
      tank: { icon: '🛡️', label: 'ТБ (Т-90М)', col: '#2ecc71' },
      ifv:  { icon: '🚜', label: 'МСБ (БМП-3)', col: '#38bdf8' },
      arty: { icon: '💥', label: 'АРТ (2С35)', col: '#facc15' },
      pvo:  { icon: '📡', label: 'ПВО (С-400)', col: '#ff7b00' },
      heli: { icon: '🚁', label: 'АА (Ка-52)', col: '#a855f7' }
    };

    box.querySelectorAll('.tb-unit-btn').forEach(btn => {
      btn.onclick = () => {
        box.querySelectorAll('.tb-unit-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTool = btn.dataset.tool;
      };
    });

    document.getElementById('tb-clear-btn').onclick = () => {
      placedUnits.length = 0; arrows.length = 0; drawBoard();
    };

    const getCoords = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
    };

    canvas.addEventListener('pointerdown', (e) => {
      const p = getCoords(e);
      if (currentTool === 'arrow') dragStart = p;
      else { placedUnits.push({ x: p.x, y: p.y, type: currentTool }); drawBoard(); }
    });

    canvas.addEventListener('pointerup', (e) => {
      if (currentTool === 'arrow' && dragStart) {
        const end = getCoords(e);
        if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y });
        dragStart = null; drawBoard();
      }
    });

    function drawArrow(x1, y1, x2, y2) {
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = '#f43f5e'; ctx.fillStyle = '#f43f5e'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 14 * Math.cos(a - 0.4), y2 - 14 * Math.sin(a - 0.4));
      ctx.lineTo(x2 - 14 * Math.cos(a + 0.4), y2 - 14 * Math.sin(a + 0.4));
      ctx.closePath(); ctx.fill();
    }

    function drawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)'; ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

      ctx.strokeStyle = 'rgba(0, 180, 255, 0.45)'; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(0, canvas.height * 0.48);
      ctx.quadraticCurveTo(canvas.width * 0.5, canvas.height * 0.36, canvas.width, canvas.height * 0.52);
      ctx.stroke(); ctx.setLineDash([]);

      arrows.forEach(a => drawArrow(a.x1, a.y1, a.x2, a.y2));
      placedUnits.forEach(u => {
        const m = toolMeta[u.type];
        ctx.fillStyle = 'rgba(6, 14, 26, 0.92)'; ctx.strokeStyle = m.col; ctx.lineWidth = 2;
        ctx.fillRect(u.x - 42, u.y - 22, 84, 44); ctx.strokeRect(u.x - 42, u.y - 22, 84, 44);
        ctx.font = '16px "Segoe UI Emoji", Arial'; ctx.textAlign = 'center'; ctx.fillText(m.icon, u.x, u.y - 3);
        ctx.fillStyle = m.col; ctx.font = 'bold 10.5px Arial'; ctx.fillText(m.label, u.x, u.y + 14);
      });
    }

    drawBoard();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
  };
})();
(function upgradeDistrictsTacticalSelectorAndSynthMusic() {
  // 1. Гарантированно добавляем «Карту округов» в верхнее меню, если её там ещё нет
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-map')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-map"><a class="nav-link neon-nav-btn" onclick="showDistrictsMapPage()">Карта округов</a></li>
    `);
  }

  // Страница «Карта округов РФ»
  const districtsData = [
    {
      id: 'mvo', name: 'Московский военный округ (МВО)', hq: 'Штаб: г. Москва',
      desc: 'Прикрытие центрального промышленного района, столицы государства и стратегических направлений западного театра.',
      units: ['t90m', 't80', 'iskander', 's400pu', 'pantsir']
    },
    {
      id: 'lvo', name: 'Ленинградский военный округ (ЛВО) и Северный флот', hq: 'Штаб: г. Санкт-Петербург / г. Североморск',
      desc: 'Обеспечение безопасности северо-западных рубежей, Балтийского региона и Арктической зоны РФ.',
      units: ['petr', 'shtorm', 't80', 's350', 'bereg']
    },
    {
      id: 'yuvo', name: 'Южный военный округ (ЮВО)', hq: 'Штаб: г. Ростов-на-Дону',
      desc: 'Защита южных рубежей России, Черноморского и Каспийского регионов, горных и приморских направлений.',
      units: ['t90arena', 'bmpt', 'ka52', 'mi28nm', 'bukm3', 'bmp3f']
    },
    {
      id: 'tsvo', name: 'Центральный военный округ (ЦВО)', hq: 'Штаб: г. Екатеринбург',
      desc: 'Крупнейший по площади военный округ, охватывающий Поволжье, Урал, Сибирь и центральноазиатское направление.',
      units: ['t72b3m', 'tos1a', 'uragan', 'tu95', 'torm2', 'chmzap']
    },
    {
      id: 'vvo', name: 'Восточный военный округ (ВВО) и Тихоокеанский флот', hq: 'Штаб: г. Хабаровск / г. Владивосток',
      desc: 'Оборона Дальнего Востока, Забайкалья, Курильской гряды и тихоокеанских морских рубежей России.',
      units: ['su35', 'tu22', 'bereg', 'btr82at', 'kamaz', 'ural']
    }
  ];

  window.showDistrictsMapPage = function(selectedId = 'mvo', skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Военно-административное деление РФ • Округа и флоты';

    const box = document.getElementById('catalog-container');
    if (!box || typeof items === 'undefined') return;

    const current = districtsData.find(d => d.id === selectedId) || districtsData[0];
    const distItems = items.filter(x => current.units.includes(x.id));

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Военные округа и объединения Вооружённых Сил РФ</h2>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:14px; margin:18px 0 24px;">
          ${districtsData.map(d => `
            <div class="dist-btn-card ${d.id === current.id ? 'active' : ''}" style="background:linear-gradient(160deg, ${d.id === current.id ? '#102847' : '#0b1829'} 0%, #060d17 100%); border:1px solid ${d.id === current.id ? '#00b4ff' : '#183d66'}; border-left:4px solid #00b4ff; padding:16px; cursor:pointer;" onclick="showDistrictsMapPage('${d.id}', true)">
              <div style="color:#00b4ff; font-size:11.5px; font-weight:800; margin-bottom:4px;">${d.hq}</div>
              <div style="color:#ffffff; font-size:15.5px; font-weight:800;">${d.name}</div>
            </div>
          `).join('')}
        </div>

        <div class="cmp-box" style="margin-bottom:24px;">
          <div class="struct-badge">${current.hq}</div>
          <h3 style="color:#ffffff; font-size:22px; margin:6px 0 10px;">${current.name}</h3>
          <p style="color:#d4e6f9; font-size:15px; margin-bottom:18px;">${current.desc}</p>
          <div style="color:#00b4ff; font-size:13px; font-weight:800; text-transform:uppercase; margin-bottom:14px;">Техника на вооружении округа:</div>
          <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:16px;">
            ${distItems.map(it => `
              <div class="tank-card" onclick="openTank('${it.id}')">
                <div class="tank-card-img" style="height:150px;">
                  <span class="tank-card-tag">${it.tag}</span>
                  <img src="${it.hero}" alt="${it.name}" onerror="handleImgFallback(this)">
                </div>
                <div class="tank-card-body"><div><h2 style="font-size:16px;">${it.name}</h2></div><div class="btn-go">Осмотреть в 3D →</div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'districts' }, '', '#districts');
  };

  // 2. Обновлённый «Боевой порядок» с выбором конкретной техники (Танки, Авиация, Арта, ПВО)
  window.showTacticalBoardPage = function(skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Тактическая доска • Расстановка сил и средств';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    const unitCatalog = {
      tank: {
        title: '🛡️ Танки и БМПТ', col: '#2ecc71', icon: '🛡️',
        models: ['Т-90М «Прорыв»', 'Т-14 «Армата»', 'Т-80БВМ', 'Т-72Б3М', 'БМПТ «Терминатор»']
      },
      air: {
        title: '✈️ Авиация ВКС', col: '#38bdf8', icon: '✈️',
        models: ['Истребитель Су-35С', 'Штурмовик Су-25', 'Ракетоносец Ту-95МС', 'Вертолёт Ка-52', 'Вертолёт Ми-28НМ']
      },
      arty: {
        title: '💥 Артиллерия и РСЗО', col: '#facc15', icon: '💥',
        models: ['САУ «Коалиция-СВ»', 'САО «Хоста»', 'РСЗО «Ураган»', 'ОТРК «Искандер-М»', 'ТОС-1А «Солнцепёк»']
      },
      pvo: {
        title: '📡 Системы ПВО', col: '#ff7b00', icon: '📡',
        models: ['ЗРС С-400 «Триумф»', 'ЗРК С-350 «Витязь»', 'ЗРПК «Панцирь-С1»', 'ЗРК «Тор-М2»', 'ЗРК «Бук-М3»']
      }
    };

    let activeGroup = 'tank';
    let activeModel = unitCatalog.tank.models[0];
    let isArrowMode = false;
    const placedUnits = [];
    const arrows = [];
    let dragStart = null;

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Тактическая доска «Боевой порядок»</h2>
        <p style="color:#a8c4e0; font-size:14px;">1) Выберите род войск → 2) Выберите конкретную машину → 3) Кликайте по карте для расстановки (или тяните «Стрелку удара»).</p>

        <div id="tb-group-bar" class="tb-toolbar">
          <button class="tb-unit-btn active" data-grp="tank">🛡️ Танки</button>
          <button class="tb-unit-btn" data-grp="air">✈️ Авиация</button>
          <button class="tb-unit-btn" data-grp="arty">💥 Артиллерия</button>
          <button class="tb-unit-btn" data-grp="pvo">📡 ПВО</button>
          <button class="tb-unit-btn" data-grp="arrow">↗️ Стрелка удара</button>
          <button id="tb-clear-btn" class="ui-btn" style="margin-left:auto; border-color:#f43f5e; color:#f43f5e;">Очистить карту ✕</button>
        </div>

        <div id="tb-models-bar" class="tb-toolbar" style="background:rgba(0,180,255,0.06); padding:10px 14px; border-left:3px solid #00b4ff;"></div>

        <canvas id="tactical-board-canvas" width="840" height="430"></canvas>
      </div>
    `;

    const modelsBar = document.getElementById('tb-models-bar');
    function renderModelsBar() {
      if (isArrowMode) {
        modelsBar.innerHTML = `<span style="color:#f43f5e; font-size:13px; font-weight:800;">Режим стрелки: зажмите кнопку мыши (или палец) на карте и протяните направление удара.</span>`;
        return;
      }
      const grp = unitCatalog[activeGroup];
      modelsBar.innerHTML = `<span style="color:#8fb3d9; font-size:12px; font-weight:800; margin-right:6px;">ОБРАЗЕЦ:</span>` +
        grp.models.map(m => `
          <button class="tb-unit-btn ${m === activeModel ? 'active' : ''}" style="font-size:12px; padding:6px 12px;" data-model="${m}">${grp.icon} ${m}</button>
        `).join('');

      modelsBar.querySelectorAll('[data-model]').forEach(btn => {
        btn.onclick = () => {
          activeModel = btn.dataset.model;
          renderModelsBar();
        };
      });
    }
    renderModelsBar();

    box.querySelectorAll('[data-grp]').forEach(btn => {
      btn.onclick = () => {
        box.querySelectorAll('[data-grp]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const g = btn.dataset.grp;
        if (g === 'arrow') {
          isArrowMode = true;
        } else {
          isArrowMode = false;
          activeGroup = g;
          activeModel = unitCatalog[g].models[0];
        }
        renderModelsBar();
      };
    });

    const canvas = document.getElementById('tactical-board-canvas');
    const ctx = canvas.getContext('2d');

    document.getElementById('tb-clear-btn').onclick = () => {
      placedUnits.length = 0; arrows.length = 0; drawBoard();
    };

    const getCoords = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
    };

    canvas.addEventListener('pointerdown', (e) => {
      const p = getCoords(e);
      if (isArrowMode) {
        dragStart = p;
      } else {
        const grp = unitCatalog[activeGroup];
        placedUnits.push({ x: p.x, y: p.y, icon: grp.icon, label: activeModel, col: grp.col });
        drawBoard();
      }
    });

    canvas.addEventListener('pointerup', (e) => {
      if (isArrowMode && dragStart) {
        const end = getCoords(e);
        if (Math.hypot(end.x - dragStart.x, end.y - dragStart.y) > 20) {
          arrows.push({ x1: dragStart.x, y1: dragStart.y, x2: end.x, y2: end.y });
        }
        dragStart = null;
        drawBoard();
      }
    });

    function drawArrow(x1, y1, x2, y2) {
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.strokeStyle = '#f43f5e'; ctx.fillStyle = '#f43f5e'; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 14 * Math.cos(a - 0.4), y2 - 14 * Math.sin(a - 0.4));
      ctx.lineTo(x2 - 14 * Math.cos(a + 0.4), y2 - 14 * Math.sin(a + 0.4));
      ctx.closePath(); ctx.fill();
    }

    function drawBoard() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)'; ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

      ctx.strokeStyle = 'rgba(0, 180, 255, 0.45)'; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(0, canvas.height * 0.48);
      ctx.quadraticCurveTo(canvas.width * 0.5, canvas.height * 0.36, canvas.width, canvas.height * 0.52);
      ctx.stroke(); ctx.setLineDash([]);

      arrows.forEach(a => drawArrow(a.x1, a.y1, a.x2, a.y2));
      placedUnits.forEach(u => {
        const boxW = Math.max(94, u.label.length * 6.8 + 18);
        ctx.fillStyle = 'rgba(6, 14, 26, 0.94)';
        ctx.strokeStyle = u.col;
        ctx.lineWidth = 2;
        ctx.fillRect(u.x - boxW / 2, u.y - 22, boxW, 44);
        ctx.strokeRect(u.x - boxW / 2, u.y - 22, boxW, 44);

        ctx.font = '15px "Segoe UI Emoji", Arial';
        ctx.textAlign = 'center';
        ctx.fillText(u.icon, u.x, u.y - 3);

        ctx.fillStyle = u.col;
        ctx.font = 'bold 10.5px Arial';
        ctx.fillText(u.label, u.x, u.y + 14);
      });
    }

    drawBoard();
    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'tboard' }, '', '#tboard');
  };

  // 3. Глубокий атмосферный электронный синт-трек с басом и аккордами (стиль лобби Fortnite)
  const oldBell = document.querySelector('.ny-bell-btn');
  if (oldBell) {
    const newBell = oldBell.cloneNode(true);
    oldBell.parentNode.replaceChild(newBell, oldBell);

    let playing = false;
    let activeCtx = null;
    let loopTimer = null;

    function playWarmSynthPad(ctx, freqs, start, dur) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(680, start);
      filter.frequency.linearRampToValueAtTime(1250, start + dur * 0.5);
      filter.frequency.linearRampToValueAtTime(520, start + dur);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, start);
      master.gain.linearRampToValueAtTime(0.045, start + 0.18);
      master.gain.setValueAtTime(0.045, start + dur - 0.25);
      master.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      filter.connect(master);
      master.connect(ctx.destination);

      freqs.forEach(f => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, start);
        osc.connect(filter);
        osc.start(start);
        osc.stop(start + dur + 0.05);
      });
    }

    function playSubBass(ctx, freq, start, dur) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.04);
    }

    function playLeadPluck(ctx, freq, start, dur) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, start);
      filter.frequency.exponentialRampToValueAtTime(650, start + dur);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.065, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 1.003, start);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(start); osc2.start(start);
      osc1.stop(start + dur + 0.05); osc2.stop(start + dur + 0.05);
    }

    function scheduleLobbyGroove(ctx) {
      if (!playing) return;
      const t0 = ctx.currentTime + 0.05;
      const beat = 0.42; // 142 BPM half-time chill lobby groove

      // 4 такта атмосферных аккордов (Am - F - C - G) + глубокий бас
      const chords = [
        { pad: [220.0, 261.63, 329.63], bass: 110.0 }, // Am
        { pad: [174.61, 220.0, 261.63], bass: 87.31 }, // F
        { pad: [261.63, 329.63, 392.0], bass: 130.81 }, // C
        { pad: [196.0, 246.94, 293.66], bass: 98.0 }   // G
      ];

      chords.forEach((c, bar) => {
        const barStart = t0 + bar * beat * 4;
        playWarmSynthPad(ctx, c.pad, barStart, beat * 3.9);
        playSubBass(ctx, c.bass, barStart, beat * 1.8);
        playSubBass(ctx, c.bass, barStart + beat * 2.5, beat * 1.4);
      });

      // Плавная электронная лид-мелодия поверх аккордов
      const lead = [
        [659.25, 0, 1.5], [587.33, 1.5, 1.0], [523.25, 2.5, 1.5],
        [440.00, 4.0, 1.5], [523.25, 5.5, 1.0], [587.33, 6.5, 1.5],
        [659.25, 8.0, 1.5], [783.99, 9.5, 1.0], [659.25, 10.5, 1.5],
        [587.33, 12.0, 1.5], [493.88, 13.5, 1.0], [523.25, 14.5, 1.5]
      ];
      lead.forEach(([freq, step, len]) => {
        playLeadPluck(ctx, freq, t0 + step * beat, len * beat * 1.15);
      });

      const cycleMs = beat * 16 * 1000;
      loopTimer = setTimeout(() => scheduleLobbyGroove(ctx), cycleMs - 80);
    }

    newBell.onclick = () => {
      if (playing) {
        playing = false;
        clearTimeout(loopTimer);
        if (activeCtx) { try { activeCtx.close(); } catch (e) {} }
        newBell.classList.remove('ringing');
        newBell.innerText = '🔔 Мелодия';
        return;
      }

      playing = true;
      newBell.classList.add('ringing');
      newBell.innerText = '🔔 Лобби-трек (Стоп)';
      if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);

      try {
        activeCtx = new (window.AudioContext || window.webkitAudioContext)();
        scheduleLobbyGroove(activeCtx);
      } catch (e) {
        playing = false;
        newBell.classList.remove('ringing');
      }
    };
  }
})();
(function addTacticalGlossaryOnly() {
  const glCss = document.createElement('style');
  glCss.textContent = `
    .tac-term {
      border-bottom: 1px dashed #00b4ff;
      color: #5cd6ff;
      cursor: help;
      position: relative;
      font-weight: 700;
    }
    .tac-term:hover {
      color: #facc15;
      border-bottom-color: #facc15;
    }
    #tac-tooltip {
      position: fixed;
      z-index: 500;
      max-width: 310px;
      background: rgba(5, 11, 20, 0.97);
      border: 1px solid #00b4ff;
      border-left: 4px solid #facc15;
      padding: 10px 14px;
      color: #eef4fa;
      font-size: 12.5px;
      line-height: 1.5;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.85), 0 0 18px rgba(0, 180, 255, 0.35);
      pointer-events: none;
      display: none;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
    }
    #tac-tooltip b {
      display: block;
      color: #facc15;
      font-size: 13px;
      margin-bottom: 3px;
    }
  `;
  document.head.appendChild(glCss);

  const dictionary = {
    'БОПС': 'Бронебойный оперённый подкалиберный снаряд — сверхскоростной сердечник из вольфрама или обеднённого урана для пробития многослойной брони танков.',
    'КАЗ': 'Комплекс активной защиты — система с радарами и отстреливаемыми боеприпасами, уничтожающая подлетающие ракеты и гранаты на подлёте к танку.',
    'АФАР': 'Активная фазированная антенная решётка — радар нового поколения с электронным управлением лучом, высокой дальностью и защитой от помех.',
    'ПТУР': 'Противотанковая управляемая ракета — ракета с лазерным, радиокомандным или тепловизионным наведением для поражения бронетехники.',
    'ОФС': 'Осколочно-фугасный снаряд — боеприпас для поражения живой силы, укреплений и небронированной техники осколками и ударной волной.',
    'ГТД': 'Газотурбинный двигатель — компактная силовая установка высокой мощности с лёгким запуском при экстремальных морозах до -50 °C.',
    'АСЦ': 'Автомат сопровождения цели — цифровой модуль прицела, удерживающий цель в перекрестии без участия наводчика во время движения танка.',
    'ТПК': 'Транспортно-пусковой контейнер — герметичный пенал, в котором зенитная или противотанковая ракета хранится, перевозится и из которого стартует.',
    'РЛС': 'Радиолокационная станция — комплекс обнаружения, сопровождения и наведения на воздушные, наземные или надводные цели.',
    'РЭБ': 'Радиоэлектронная борьба — подавление радиосвязи, радаров, спутниковой навигации и каналов управления БПЛА противника.',
    'УВТ': 'Управляемый вектор тяги — отклоняемые сопла реактивных двигателей истребителя, обеспечивающие сверхманёвренность на любых скоростях.',
    'БРЭО': 'Бортовое радиоэлектронное оборудование — комплекс радаров, навигации, связи и прицельных систем самолёта или вертолёта.',
    'ОЛС': 'Оптико-локационная станция — пассивная система обнаружения целей по тепловому излучению без демаскирующего радиоизлучения.',
    'ВЛД': 'Верхняя лобовая деталь — наиболее защищённая наклонная бронеплита носовой части корпуса танка.',
    'МТО': 'Моторно-трансмиссионное отделение (в танке) или Материально-техническое обеспечение (служба тыла и логистики ВС РФ).',
    'ДЗ': 'Динамическая защита — навесные или встроенные блоки со взрывчатым веществом, разрушающие кумулятивную струю или подкалиберный сердечник при попадании.',
    'СУО': 'Система управления огнём — комплекс датчиков, баллистического вычислителя и прицелов для точной стрельбы с места и в движении.'
  };

  const tooltip = document.createElement('div');
  tooltip.id = 'tac-tooltip';
  document.body.appendChild(tooltip);

  function highlightTermsInContainer(container) {
    if (!container) return;
    const keys = Object.keys(dictionary);
    const regex = new RegExp(`\\b(${keys.join('|')})\\b`, 'g');

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.parentElement && !n.parentElement.closest('.tac-term, button, script, style')) {
        textNodes.push(n);
      }
    }

    textNodes.forEach(node => {
      if (!regex.test(node.nodeValue)) return;
      const span = document.createElement('span');
      span.innerHTML = node.nodeValue.replace(regex, (match) =>
        `<span class="tac-term" data-term="${match}">${match}</span>`
      );
      node.parentNode.replaceChild(span, node);
    });
  }

  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest('.tac-term');
    if (!el) return;
    const term = el.dataset.term;
    if (!dictionary[term]) return;
    tooltip.innerHTML = `<b>${term}</b>${dictionary[term]}`;
    tooltip.style.display = 'block';
  });

  document.addEventListener('pointermove', (e) => {
    if (tooltip.style.display !== 'block') return;
    const x = Math.min(window.innerWidth - 325, e.clientX + 14);
    const y = Math.min(window.innerHeight - 110, e.clientY + 14);
    tooltip.style.left = Math.max(10, x) + 'px';
    tooltip.style.top = Math.max(10, y) + 'px';
  });

  document.addEventListener('pointerout', (e) => {
    if (e.target.closest('.tac-term')) {
      tooltip.style.display = 'none';
    }
  });

  const origOpenTank = window.openTank;
  if (typeof origOpenTank === 'function') {
    window.openTank = function(id, skipHistory = false) {
      origOpenTank(id, skipHistory);
      setTimeout(() => {
        highlightTermsInContainer(document.getElementById('t-desc'));
        highlightTermsInContainer(document.getElementById('t-table'));
      }, 30);
    };
  }
})();
(function installFullSimulatorsCenterPart1() {
  // 1. Убираем вкладку «Карта округов» из верхнего меню
  document.querySelectorAll('.nav-map').forEach(el => el.remove());

  const css = document.createElement('style');
  css.textContent = `
    .sim-tabs-bar {
      display: flex; gap: 10px; flex-wrap: wrap; margin: 16px 0 22px;
      border-bottom: 1px solid #183d66; padding-bottom: 14px;
    }
    .sim-tab-btn {
      background: #0a1626; border: 1px solid #1d4e80; color: #cde2f5;
      padding: 9px 15px; font-size: 13px; font-weight: 800; cursor: pointer;
      clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
      transition: 0.2s;
    }
    .sim-tab-btn.active, .sim-tab-btn:hover {
      background: #00b4ff; color: #050910; border-color: #00b4ff;
      box-shadow: 0 0 18px rgba(0, 180, 255, 0.4);
    }
    .sim-game-canvas {
      width: 100%; max-width: 820px; height: 400px; display: block; margin: 14px auto;
      background: #050c14; border: 2px solid #00b4ff;
      box-shadow: 0 0 28px rgba(0, 180, 255, 0.3); touch-action: none;
    }
    .armor-result-banner {
      padding: 14px 18px; margin-top: 14px; font-size: 15px; font-weight: 800;
      border-left: 5px solid #00b4ff; background: rgba(0, 180, 255, 0.1);
    }
  `;
  document.head.appendChild(css);

  // 2. Добавляем кнопку «Симуляторы» в верхнее меню и в главный баннер
  const navMenu = document.querySelector('.nav-menu');
  if (navMenu && !navMenu.querySelector('.nav-sims')) {
    navMenu.insertAdjacentHTML('beforeend', `
      <li class="nav-item nav-sims"><a class="nav-link neon-nav-btn" style="color:#facc15 !important;" onclick="showSimulatorsHub('armor')">Симуляторы</a></li>
    `);
  }

  const banner = document.querySelector('.home-banner');
  if (banner && !document.getElementById('banner-sims-btn')) {
    banner.insertAdjacentHTML('beforeend', `
      <button id="banner-sims-btn" class="random-hero-btn" style="background:linear-gradient(90deg,#00b4ff,#0077cc);color:#fff;" onclick="showSimulatorsHub('armor')">🎮 Центр тренажёров (5 игр)</button>
    `);
  }

  window.simRenderers = window.simRenderers || {};

  window.showSimulatorsHub = function(tab = 'armor', skipHistory = false) {
    document.getElementById('home-page').style.display = 'block';
    document.getElementById('tank-page').style.display = 'none';
    const bc = document.getElementById('home-bc');
    if (bc) bc.innerText = 'Интерактивные тренажёры и симуляторы • РОСОБОРОНЧПТК';

    const box = document.getElementById('catalog-container');
    if (!box) return;

    const tabs = [
      ['armor', '🛡️ 1. Пробитие брони'],
      ['carrier', '✈️ 2. Посадка на «Шторм»'],
      ['arctic', '🧊 3. Арктический маршрут'],
      ['sat', '🛰️ 4. Спутник разведки ВКС'],
      ['builder', '🔧 5. Конструктор ВВТ']
    ];

    box.innerHTML = `
      <div style="grid-column: 1 / -1;">
        <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
        <h2 class="section-title">Тактические симуляторы и тренажёры РОСОБОРОНЧПТК</h2>
        <div class="sim-tabs-bar">
          ${tabs.map(([id, label]) => `
            <button class="sim-tab-btn ${id === tab ? 'active' : ''}" onclick="showSimulatorsHub('${id}', true)">${label}</button>
          `).join('')}
        </div>
        <div id="sim-stage"></div>
      </div>
    `;

    const stage = document.getElementById('sim-stage');
    if (window.simRenderers[tab]) {
      window.simRenderers[tab](stage);
    }

    window.scrollTo(0, 0);
    if (!skipHistory) history.pushState({ view: 'sims', tab }, '', '#sims-' + tab);
  };

  // --- 1. ИСПЫТАТЕЛЬНЫЙ ПОЛИГОН (ПРОБИТИЕ БРОНИ) ---
  window.simRenderers.armor = function(stage) {
    const shells = [
      { id: 'svinets', name: '125-мм БОПС 3БМ60 «Свинец-2»', pen: 740, dropPerKm: 35, tandem: false },
      { id: 'kornet', name: '152-мм ПТУР 9М133 «Корнет» (Тандемная)', pen: 1200, dropPerKm: 0, tandem: true },
      { id: 'rpg26', name: '72,5-мм граната РПГ-26 «Аглень»', pen: 440, dropPerKm: 0, tandem: false },
      { id: 'arkan', name: '100-мм ПТУР 9М117М1 «Аркан»', pen: 750, dropPerKm: 0, tandem: true }
    ];
    const targets = [
      { id: 't90m', name: 'Лоб башни Т-90М (Композит + ДЗ «Реликт»)', baseArmor: 780, eraBonus: 320 },
      { id: 't14', name: 'Бронекапсула Т-14 «Армата» (Керамика + «Малахит»)', baseArmor: 900, eraBonus: 380 },
      { id: 'bmp3', name: 'Борт БМП-3 (Алюминий АБТ-102 + ДЗ «Кактус»)', baseArmor: 160, eraBonus: 260 },
      { id: 'typhoon', name: 'Бронекорпус Тайфун-К (Класс 6А)', baseArmor: 65, eraBonus: 0 }
    ];

    stage.innerHTML = `
      <div class="cmp-grid">
        <div class="cmp-box">
          <h3 style="color:#00b4ff; margin:0 0 14px;">Параметры обстрела:</h3>
          <label style="display:block; color:#8fb3d9; font-size:12px; margin-bottom:4px;">БОЕПРИПАС:</label>
          <select id="ar-shell" class="cmp-select">${shells.map(s => `<option value="${s.id}">${s.name} (~${s.pen} мм)</option>`).join('')}</select>

          <label style="display:block; color:#8fb3d9; font-size:12px; margin-bottom:4px;">БРОНЕПРЕГРАДА / ЦЕЛЬ:</label>
          <select id="ar-target" class="cmp-select">${targets.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}</select>

          <label style="display:block; color:#8fb3d9; font-size:13px; margin-bottom:6px;">Дистанция стрельбы: <b id="ar-dist-val" style="color:#00b4ff;">1500 м</b></label>
          <input id="ar-dist" type="range" min="100" max="4000" step="100" value="1500" style="width:100%; accent-color:#00b4ff; margin-bottom:14px;">

          <label style="display:block; color:#8fb3d9; font-size:13px; margin-bottom:6px;">Угол наклона / встречи: <b id="ar-ang-val" style="color:#facc15;">30°</b></label>
          <input id="ar-ang" type="range" min="0" max="68" step="2" value="30" style="width:100%; accent-color:#facc15; margin-bottom:16px;">

          <button id="ar-fire-btn" class="btn-go">Произвести контрольный отстрел 💥</button>
        </div>

        <div class="cmp-box">
          <h3 style="color:#ffffff; margin:0 0 10px;">Схема взаимодействия с бронепреградой:</h3>
          <canvas id="armor-sim-canvas" width="440" height="240" style="width:100%; background:#040911; border:1px solid #183d66;"></canvas>
          <div id="ar-res" class="armor-result-banner">Выберите боеприпас и нажмите «Произвести контрольный отстрел».</div>
        </div>
      </div>
    `;

    const distSl = document.getElementById('ar-dist');
    const angSl = document.getElementById('ar-ang');
    distSl.oninput = () => document.getElementById('ar-dist-val').innerText = distSl.value + ' м';
    angSl.oninput = () => document.getElementById('ar-ang-val').innerText = angSl.value + '°';

    document.getElementById('ar-fire-btn').onclick = () => {
      const sh = shells.find(x => x.id === document.getElementById('ar-shell').value);
      const tg = targets.find(x => x.id === document.getElementById('ar-target').value);
      const distKm = Number(distSl.value) / 1000;
      const deg = Number(angSl.value);
      const rad = (deg * Math.PI) / 180;

      const actualPen = Math.max(50, Math.round(sh.pen - sh.dropPerKm * distKm));
      const effectiveEra = sh.tandem ? Math.round(tg.eraBonus * 0.25) : tg.eraBonus;
      const effectiveArmor = Math.round((tg.baseArmor + effectiveEra) / Math.max(0.38, Math.cos(rad)));
      const ricochet = deg >= 64 && !sh.tandem;
      const penetrated = !ricochet && actualPen >= effectiveArmor;

      const resBox = document.getElementById('ar-res');
      if (ricochet) {
        resBox.style.borderLeftColor = '#facc15'; resBox.style.color = '#facc15';
        resBox.innerHTML = `⚡ РИКОШЕТ! Угол встречи ${deg}° превысил критический порог — снаряд ушёл вверх.`;
      } else if (penetrated) {
        resBox.style.borderLeftColor = '#f43f5e'; resBox.style.color = '#ff8fa3';
        resBox.innerHTML = `💥 БРОНЯ ПРОБИТА! Пробитие: ${actualPen} мм против приведённой стойкости ${effectiveArmor} мм.`;
      } else {
        resBox.style.borderLeftColor = '#2ecc71'; resBox.style.color = '#8ce99a';
        resBox.innerHTML = `🛡️ БРОНЯ ВЫДЕРЖАЛА! Стойкость преграды: ${effectiveArmor} мм (пробитие снаряда: ${actualPen} мм).`;
      }

      const c = document.getElementById('armor-sim-canvas');
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, c.width, c.height);

      ctx.save();
      ctx.translate(270, 120);
      ctx.rotate(-rad * 0.65);
      if (tg.eraBonus > 0) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)'; ctx.strokeStyle = '#facc15';
        ctx.fillRect(-24, -75, 12, 150); ctx.strokeRect(-24, -75, 12, 150);
      }
      ctx.fillStyle = 'rgba(0, 180, 255, 0.28)'; ctx.strokeStyle = '#00b4ff'; ctx.lineWidth = 2;
      ctx.fillRect(-10, -75, 34, 150); ctx.strokeRect(-10, -75, 34, 150);
      ctx.restore();

      ctx.strokeStyle = penetrated ? '#f43f5e' : (ricochet ? '#facc15' : '#2ecc71');
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(25, 120); ctx.lineTo(255, 120);
      if (ricochet) ctx.lineTo(350, 25);
      else if (penetrated) ctx.lineTo(410, 120);
      ctx.stroke();
    };
  };

  // --- 2. СИМУЛЯТОР ПОСАДКИ НА АВИАНОСЕЦ «ШТОРМ» ---
  window.simRenderers.carrier = function(stage) {
    stage.innerHTML = `
      <div style="text-align:center;">
        <p style="color:#a8c4e0; font-size:14px;">Управляйте палубным истребителем <b>Су-57К</b> стрелками <b>▲ / ▼</b> (или кликайте выше/ниже самолёта), удерживая его в зелёном коридоре оптической системы «Луна» до зацепа за 4 троса аэрофинишёра!</p>
        <div style="display:flex; justify-content:center; gap:18px; align-items:center; margin:10px 0;">
          <span id="car-status" style="color:#00b4ff; font-weight:900;">ГОТОВ К ЗАХОДУ НА ПАЛУБУ</span>
          <button id="car-start-btn" class="btn-go" style="width:auto; padding:8px 20px;">Начать заход на посадку ✈️</button>
        </div>
        <canvas id="carrier-canvas" class="sim-game-canvas" width="800" height="390"></canvas>
      </div>
    `;

    const canvas = document.getElementById('carrier-canvas');
    const ctx = canvas.getContext('2d');
    let planeX = 80, planeY = 120, vy = 0, running = false, resultMsg = '';

    const setPitch = (dir) => { if (running) vy = dir * 2.8; };
    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('carrier-canvas')) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); setPitch(-1); }
      if (e.key === 'ArrowDown') { e.preventDefault(); setPitch(1); }
    });
    canvas.addEventListener('pointerdown', (e) => {
      const r = canvas.getBoundingClientRect();
      const my = (e.clientY - r.top) * (canvas.height / r.height);
      setPitch(my < planeY ? -1 : 1);
    });

    document.getElementById('car-start-btn').onclick = () => {
      planeX = 60; planeY = 110; vy = 0.7; running = true; resultMsg = '';
      document.getElementById('car-status').innerText = 'СНИЖЕНИЕ ПО ГЛИССАДЕ...';
    };

    function loop() {
      if (!document.getElementById('carrier-canvas')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Море и корма авианосца «Шторм»
      ctx.fillStyle = '#071c33'; ctx.fillRect(0, 320, canvas.width, 70);
      ctx.fillStyle = '#1b2b3e'; ctx.strokeStyle = '#00b4ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(460, 320); ctx.lineTo(485, 285); ctx.lineTo(790, 285); ctx.lineTo(790, 320); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // 4 троса аэрофинишёра
      for (let i = 0; i < 4; i++) {
        const tx = 530 + i * 38;
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(tx, 281); ctx.lineTo(tx, 289); ctx.stroke();
      }

      // Оптическая система посадки «Луна» (коридор глиссады)
      ctx.strokeStyle = 'rgba(46, 204, 113, 0.25)'; ctx.setLineDash([8, 6]);
      ctx.beginPath(); ctx.moveTo(50, 95); ctx.lineTo(580, 280);
      ctx.moveTo(50, 155); ctx.lineTo(580, 285); ctx.stroke(); ctx.setLineDash([]);

      if (running) {
        planeX += 3.1;
        vy += 0.045; // лёгкая гравитация
        planeY += vy;

        if (planeX >= 520 && planeY >= 268 && planeY <= 290) {
          running = false;
          const wire = Math.min(4, Math.max(1, Math.floor((planeX - 515) / 35) + 1));
          resultMsg = `✅ ИДЕАЛЬНАЯ ПОСАДКА! Зацеп за ${wire}-й трос аэрофинишёра!`;
          document.getElementById('car-status').innerText = resultMsg;
          if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(5);
        } else if (planeY > 292 || (planeX > 690 && planeY > 275)) {
          running = false;
          resultMsg = '❌ ПЕРЕЛЁТ / ЖЁСТКИЙ УДАР О КОРМУ! Уход на второй круг.';
          document.getElementById('car-status').innerText = resultMsg;
        }
      }

      // Силуэт палубного истребителя Су-57К
      ctx.fillStyle = '#00b4ff';
      ctx.beginPath();
      ctx.moveTo(planeX + 26, planeY);
      ctx.lineTo(planeX - 18, planeY - 9);
      ctx.lineTo(planeX - 12, planeY);
      ctx.lineTo(planeX - 22, planeY + 7);
      ctx.closePath();
      ctx.fill();

      if (resultMsg) {
        ctx.fillStyle = 'rgba(5,10,18,0.82)'; ctx.fillRect(140, 145, 520, 60);
        ctx.fillStyle = resultMsg.startsWith('✅') ? '#2ecc71' : '#f43f5e';
        ctx.font = 'bold 17px Arial'; ctx.textAlign = 'center';
        ctx.fillText(resultMsg, 400, 181);
      }
      requestAnimationFrame(loop);
    }
    loop();
  };
})();
(function installFullSimulatorsCenterPart2() {
  // 1. Окончательно удаляем кнопку колокольчика/музыки и сдвигаем кнопку салюта правее
  document.querySelectorAll('.ny-bell-btn').forEach(el => el.remove());
  const saluteBtn = document.querySelector('.ny-salute-btn');
  if (saluteBtn) saluteBtn.style.right = '175px';

  window.simRenderers = window.simRenderers || {};

  // --- 3. АРКТИЧЕСКИЙ МАРШРУТ (СЕВЕРНЫЙ МОРСКОЙ ПУТЬ) ---
  window.simRenderers.arctic = function(stage) {
    stage.innerHTML = `
      <div style="text-align:center;">
        <p style="color:#a8c4e0; font-size:14px;">Проведите атомный ракетный крейсер <b>«Пётр Великий»</b> через дрейфующие айсберги Северного морского пути к полярной базе! Управление: клавиши <b>▲ / ▼</b> или клик выше/ниже корабля.</p>
        <div style="display:flex; justify-content:center; gap:18px; align-items:center; margin:10px 0;">
          <span id="arc-status" style="color:#38bdf8; font-weight:900;">КУРС: СЕВЕРНЫЙ МОРСКОЙ ПУТЬ</span>
          <button id="arc-start-btn" class="btn-go" style="width:auto; padding:8px 20px;">Выйти в рейс 🧊</button>
        </div>
        <canvas id="arctic-canvas" class="sim-game-canvas" width="800" height="390"></canvas>
      </div>
    `;

    const canvas = document.getElementById('arctic-canvas');
    const ctx = canvas.getContext('2d');
    let shipY = 195, progress = 0, running = false, msg = '', bergs = [];

    function resetIce() {
      bergs = Array.from({ length: 9 }, (_, i) => ({
        x: 240 + i * 110,
        y: 45 + Math.random() * 290,
        r: 22 + Math.random() * 18,
        vy: (Math.random() - 0.5) * 0.9
      }));
    }
    resetIce();

    window.addEventListener('keydown', (e) => {
      if (!document.getElementById('arctic-canvas') || !running) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); shipY = Math.max(35, shipY - 18); }
      if (e.key === 'ArrowDown') { e.preventDefault(); shipY = Math.min(355, shipY + 18); }
    });
    canvas.addEventListener('pointerdown', (e) => {
      if (!running) return;
      const r = canvas.getBoundingClientRect();
      const my = (e.clientY - r.top) * (canvas.height / r.height);
      shipY += my < shipY ? -24 : 24;
      shipY = Math.max(35, Math.min(355, shipY));
    });

    document.getElementById('arc-start-btn').onclick = () => {
      shipY = 195; progress = 0; running = true; msg = '';
      resetIce();
      document.getElementById('arc-status').innerText = 'ЛЕДОВАЯ ПРОВОДКА... 0%';
    };

    function loop() {
      if (!document.getElementById('arctic-canvas')) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Полярное сияние и арктические воды
      const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
      grad.addColorStop(0, 'rgba(46, 204, 113, 0.12)');
      grad.addColorStop(0.5, 'rgba(0, 180, 255, 0.14)');
      grad.addColorStop(1, 'rgba(168, 85, 247, 0.12)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Полярная база (финиш справа)
      ctx.fillStyle = 'rgba(250, 204, 21, 0.2)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.fillRect(735, 115, 55, 160);
      ctx.strokeRect(735, 115, 55, 160);
      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 11px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('БАЗА СФ', 762, 198);

      // Айсберги
      bergs.forEach(b => {
        if (running) {
          b.x -= 2.4;
          b.y += b.vy;
          if (b.y < 35 || b.y > 355) b.vy *= -1;
          if (b.x < -40) { b.x = 720; b.y = 45 + Math.random() * 290; }
        }
        ctx.fillStyle = 'rgba(210, 244, 255, 0.25)';
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(b.x, b.y - b.r);
        ctx.lineTo(b.x + b.r * 0.9, b.y - b.r * 0.2);
        ctx.lineTo(b.x + b.r * 0.6, b.y + b.r * 0.85);
        ctx.lineTo(b.x - b.r * 0.75, b.y + b.r * 0.7);
        ctx.lineTo(b.x - b.r * 0.95, b.y - b.r * 0.3);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        if (running && Math.hypot(110 - b.x, shipY - b.y) < b.r + 16) {
          running = false;
          msg = '⚠️ СТОЛКНОВЕНИЕ С АЙСБЕРГОМ! Повреждение носовой обшивки.';
          document.getElementById('arc-status').innerText = msg;
        }
      });

      if (running) {
        progress += 0.22;
        document.getElementById('arc-status').innerText = `ПРОЙДЕНО МАРШРУТА: ${Math.min(100, Math.round(progress))}%`;
        if (progress >= 100) {
          running = false;
          msg = '✅ ПОХОД ЗАВЕРШЁН! ТАРКР «Пётр Великий» прибыл на базу Северного флота!';
          document.getElementById('arc-status').innerText = msg;
          if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(6);
        }
      }

      // Силуэт крейсера «Пётр Великий»
      ctx.fillStyle = '#00b4ff';
      ctx.beginPath();
      ctx.moveTo(155, shipY);
      ctx.lineTo(132, shipY - 11);
      ctx.lineTo(72, shipY - 11);
      ctx.lineTo(65, shipY);
      ctx.lineTo(72, shipY + 11);
      ctx.lineTo(132, shipY + 11);
      ctx.closePath();
      ctx.fill();

      if (msg) {
        ctx.fillStyle = 'rgba(5,10,18,0.85)'; ctx.fillRect(110, 155, 580, 62);
        ctx.fillStyle = msg.startsWith('✅') ? '#2ecc71' : '#f43f5e';
        ctx.font = 'bold 16px Arial'; ctx.textAlign = 'center';
        ctx.fillText(msg, 400, 192);
      }
      requestAnimationFrame(loop);
    }
    loop();
  };

  // --- 4. ОРБИТАЛЬНЫЙ СКАНЕР ВКС (СПУТНИК РАЗВЕДКИ) ---
  window.simRenderers.sat = function(stage) {
    stage.innerHTML = `
      <div style="text-align:center;">
        <p style="color:#a8c4e0; font-size:14px;">Водите прицел орбитального спутника оптико-электронной разведки ВКС по квадрату местности, чтобы обнаружить и идентифицировать все 5 замаскированных объектов!</p>
        <div style="display:flex; justify-content:center; gap:20px; align-items:center; margin:10px 0;">
          <span style="color:#2ecc71; font-weight:900;">ОБНАРУЖЕНО ОБЪЕКТОВ: <span id="sat-found">0</span> / 5</span>
          <span id="sat-coords" style="color:#00b4ff; font-family:monospace; font-weight:800;">69°04'N 33°25'E</span>
          <button id="sat-reset-btn" class="ui-btn" style="padding:6px 14px;">Новый квадрат ↻</button>
        </div>
        <canvas id="sat-canvas" class="sim-game-canvas" width="800" height="390" style="cursor:crosshair;"></canvas>
      </div>
    `;

    const canvas = document.getElementById('sat-canvas');
    const ctx = canvas.getContext('2d');
    let mx = 400, my = 195, targets = [];

    const namesPool = ['ПГРК «Ярс»', 'ЗРС С-400 «Триумф»', 'ОТРК «Искандер-М»', 'Колонна Т-90М', 'РЛС «Небо-М»', 'БРК «Берег»'];

    function spawnTargets() {
      const chosen = [...namesPool].sort(() => Math.random() - 0.5).slice(0, 5);
      targets = chosen.map((name, i) => ({
        x: 90 + i * 145 + (Math.random() - 0.5) * 40,
        y: 75 + Math.random() * 240,
        name,
        found: false
      }));
      const fEl = document.getElementById('sat-found');
      if (fEl) fEl.innerText = '0';
    }
    spawnTargets();

    document.getElementById('sat-reset-btn').onclick = spawnTargets;

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) * (canvas.width / r.width);
      my = (e.clientY - r.top) * (canvas.height / r.height);

      const lat = (68 + (390 - my) * 0.008).toFixed(3);
      const lon = (32 + mx * 0.012).toFixed(3);
      const cEl = document.getElementById('sat-coords');
      if (cEl) cEl.innerText = `${lat}°N  ${lon}°E • ALT 420 KM`;

      let count = 0;
      targets.forEach(t => {
        if (!t.found && Math.hypot(mx - t.x, my - t.y) < 58) {
          t.found = true;
          if (typeof window.launchHolidaySalute === 'function' && targets.every(x => x.found)) {
            window.launchHolidaySalute(5);
          }
        }
        if (t.found) count++;
      });
      const fEl = document.getElementById('sat-found');
      if (fEl) fEl.innerText = count;
    });

    function loop() {
      if (!document.getElementById('sat-canvas')) return;
      ctx.fillStyle = '#040a12';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Рельеф и сетка спутника
      ctx.strokeStyle = 'rgba(0, 180, 255, 0.14)';
      for (let x = 0; x < canvas.width; x += 50) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke(); }
      for (let y = 0; y < canvas.height; y += 50) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }

      // Объектив спутника (тепловизионный круг)
      ctx.save();
      ctx.beginPath();
      ctx.arc(mx, my, 78, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(46, 204, 113, 0.12)';
      ctx.fill();
      ctx.strokeStyle = '#2ecc71';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // Цели
      targets.forEach(t => {
        const inLens = Math.hypot(mx - t.x, my - t.y) < 78;
        if (t.found || inLens) {
          ctx.fillStyle = t.found ? '#facc15' : '#2ecc71';
          ctx.shadowColor = t.found ? '#facc15' : '#2ecc71';
          ctx.shadowBlur = 12;
          ctx.fillRect(t.x - 14, t.y - 8, 28, 16);
          ctx.shadowBlur = 0;

          if (t.found) {
            ctx.strokeStyle = '#facc15';
            ctx.strokeRect(t.x - 20, t.y - 14, 40, 28);
            ctx.font = 'bold 11.5px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(t.name, t.x, t.y - 20);
          }
        }
      });

      requestAnimationFrame(loop);
    }
    loop();
  };

  // --- 5. КОНСТРУКТОР МОДИФИКАЦИИ БРОНЕТЕХНИКИ ---
  window.simRenderers.builder = function(stage) {
    const chassis = [
      { name: 'База ОБТ Т-90М (Сварной корпус)', mass: 36, speed: 68 },
      { name: 'База ОБТ Т-72Б3 (Модернизированная)', mass: 35, speed: 62 },
      { name: 'Платформа «Армата» (Бронекапсула)', mass: 41, speed: 75 },
      { name: 'Плавающее шасси БМП-3 (АБТ-102)', mass: 14, speed: 70 }
    ];
    const turrets = [
      { name: 'Необитаемый модуль 125-мм 2А82-1М', mass: 7.5, index: 'М2' },
      { name: 'Боевое отделение «Прорыв» 125-мм 2А46М-5', mass: 8.2, index: 'М1' },
      { name: 'Модуль БМПТ (2×30-мм + 4 ПТУР «Атака»)', mass: 8.8, index: 'Т' },
      { name: 'Башня «Бахча-У» (100-мм + 30-мм)', mass: 3.6, index: 'Ф' }
    ];
    const armors = [
      { name: 'Встроенная ДЗ 3-го поколения «Реликт»', mass: 2.8, prot: 88 },
      { name: 'ДЗ «Реликт» + КАЗ «Арена-М»', mass: 3.6, prot: 96 },
      { name: 'КАЗ «Афганит» + ДЗ «Малахит»', mass: 4.1, prot: 99 },
      { name: 'Навесная ДЗ «Кактус» + решётчатые экраны', mass: 1.9, prot: 72 }
    ];
    const engines = [
      { name: 'Турбодизель В-92С2Ф (1130 л.с.)', hp: 1130, mass: 1.1 },
      { name: 'Газотурбинный ГТД-1250 (1250 л.с.)', hp: 1250, mass: 1.05 },
      { name: 'Х-образный дизель 12Н360 (1500 л.с.)', hp: 1500, mass: 1.4 }
    ];

    stage.innerHTML = `
      <div class="cmp-grid">
        <div class="cmp-box">
          <h3 style="color:#00b4ff; margin:0 0 14px;">Узлы и агрегаты машины:</h3>
          <label style="color:#8fb3d9; font-size:12px;">1. ШАССИ И КОРПУС:</label>
          <select id="bld-ch" class="cmp-select">${chassis.map((x, i) => `<option value="${i}">${x.name}</option>`).join('')}</select>
          <label style="color:#8fb3d9; font-size:12px;">2. БОЕВОЙ МОДУЛЬ / БАШНЯ:</label>
          <select id="bld-tu" class="cmp-select">${turrets.map((x, i) => `<option value="${i}">${x.name}</option>`).join('')}</select>
          <label style="color:#8fb3d9; font-size:12px;">3. КОМПЛЕКС ЗАЩИТЫ:</label>
          <select id="bld-ar" class="cmp-select">${armors.map((x, i) => `<option value="${i}">${x.name}</option>`).join('')}</select>
          <label style="color:#8fb3d9; font-size:12px;">4. СИЛОВАЯ УСТАНОВКА:</label>
          <select id="bld-en" class="cmp-select">${engines.map((x, i) => `<option value="${i}">${x.name}</option>`).join('')}</select>
        </div>

        <div class="cmp-box" id="bld-summary"></div>
      </div>
    `;

    function recalc() {
      const c = chassis[document.getElementById('bld-ch').value];
      const t = turrets[document.getElementById('bld-tu').value];
      const a = armors[document.getElementById('bld-ar').value];
      const e = engines[document.getElementById('bld-en').value];

      const totalMass = (c.mass + t.mass + a.mass + e.mass).toFixed(1);
      const hpPerTon = (e.hp / Number(totalMass)).toFixed(1);
      const maxSpeed = Math.min(88, Math.round(c.speed * (Number(hpPerTon) / 23.5)));

      document.getElementById('bld-summary').innerHTML = `
        <div class="struct-badge">ПРОЕКТ КБ РОСОБОРОНЧПТК (ГРУППА ОП-16)</div>
        <h3 style="color:#facc15; font-size:22px; margin:6px 0 14px;">Индекс образца: «Объект-16${t.index}»</h3>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
          <div class="stat-card"><div class="stat-val">${totalMass} т</div><div class="stat-lbl">Боевая масса</div></div>
          <div class="stat-card"><div class="stat-val">${hpPerTon} л.с./т</div><div class="stat-lbl">Удельная мощность</div></div>
          <div class="stat-card"><div class="stat-val">${maxSpeed} км/ч</div><div class="stat-lbl">Расчётная скорость</div></div>
          <div class="stat-card"><div class="stat-val">${a.prot}%</div><div class="stat-lbl">Индекс живучести</div></div>
        </div>
        <p style="color:#c8def5; font-size:13.5px; line-height:1.6;">
          Конфигурация объединяет <b>${c.name.toLowerCase()}</b>, <b>${t.name.toLowerCase()}</b>, <b>${a.name.toLowerCase()}</b> и <b>${e.name.toLowerCase()}</b>.
        </p>
      `;
    }

    ['bld-ch', 'bld-tu', 'bld-ar', 'bld-en'].forEach(id => {
      document.getElementById(id).onchange = recalc;
    });
    recalc();
  };
})();
(function cleanSimulatorsAndSetKuplinovPlayer() {
  // 1. Полностью удаляем все кнопки и вкладки «Симуляторы», а также старые кнопки музыки
  document.querySelectorAll('.nav-sims, #banner-sims-btn, .ny-bell-btn, .kuplinov-music-btn, #kuplinov-audio, #kuplinov-player-bar').forEach(el => el.remove());

  const css = document.createElement('style');
  css.textContent = `
    #kuplinov-player-bar {
      position: fixed;
      right: 315px;
      bottom: 18px;
      z-index: 145;
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .kup-btn {
      background: rgba(6, 13, 24, 0.94);
      border: 1px solid #2ecc71;
      color: #2ecc71;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.5px;
      padding: 8px 12px;
      cursor: pointer;
      clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
      box-shadow: 0 0 16px rgba(46, 204, 113, 0.3);
      transition: 0.25s;
      white-space: nowrap;
    }
    .kup-btn:hover, .kup-btn.playing {
      background: #2ecc71;
      color: #050910;
      box-shadow: 0 0 24px rgba(46, 204, 113, 0.75);
    }
    body.ny-off #kuplinov-player-bar {
      display: none !important;
    }
  `;
  document.head.appendChild(css);

  const cdnBase = ['https://', 'cdn.jsdelivr', '.net/gh/rosoboron-chptk/tanks-3d@main/'].join('');
  const tracks = [
    { id: 'god', label: '🎄 Куплиновый Год', sources: [cdnBase + 'kuplinov-god.mp4', './kuplinov-god.mp4', cdnBase + 'kuplinov-god.mp3', './kuplinov-god.mp3'] },
    { id: 'hit', label: '🎹 Супер Мега Хит', sources: [cdnBase + 'kuplinov-hit.mp4', './kuplinov-hit.mp4', cdnBase + 'kuplinov-hit.mp3', './kuplinov-hit.mp3'] }
  ];

  const player = document.createElement('video');
  player.id = 'kuplinov-audio';
  player.loop = true;
  player.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;';
  document.body.appendChild(player);

  let activeTrackId = null;

  const bar = document.createElement('div');
  bar.id = 'kuplinov-player-bar';
  bar.innerHTML = tracks.map(t => `<button class="kup-btn" data-tid="${t.id}">${t.label}</button>`).join('');
  document.body.appendChild(bar);

  function tryPlaySources(srcList, idx = 0) {
    if (idx >= srcList.length) return;
    player.src = srcList[idx];
    player.play().catch(() => {
      tryPlaySources(srcList, idx + 1);
    });
  }

  bar.querySelectorAll('.kup-btn').forEach(btn => {
    btn.onclick = () => {
      const tid = btn.dataset.tid;
      const track = tracks.find(x => x.id === tid);
      if (!track) return;

      if (activeTrackId === tid && !player.paused) {
        player.pause();
        activeTrackId = null;
        bar.querySelectorAll('.kup-btn').forEach(b => b.classList.remove('playing'));
        return;
      }

      activeTrackId = tid;
      bar.querySelectorAll('.kup-btn').forEach(b => b.classList.toggle('playing', b.dataset.tid === tid));
      if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);
      tryPlaySources(track.sources, 0);
    };
  });
})();
(function fixKuplinovAudioFallback() {
  const player = document.getElementById('kuplinov-audio');
  const bar = document.getElementById('kuplinov-player-bar');
  if (!player || !bar) return;

  player.muted = false;
  player.volume = 1.0;

  const trackFiles = {
    god: ['kuplinov-god.mp4', 'kuplinov-god.mp3'],
    hit: ['kuplinov-hit.mp4', 'kuplinov-hit.mp3']
  };

  function getUrls(files) {
    const urls = [];
    files.forEach(f => {
      urls.push('./' + f);
      urls.push('https://jsdelivr.net' + f);
      urls.push('https://jsdelivr.net' + f);
      urls.push('https://githubusercontent.com' + f);
    });
    return urls;
  }

  let currentList = [];
  let currentIdx = 0;

  player.onerror = () => {
    currentIdx++;
    if (currentIdx < currentList.length) {
      player.src = currentList[currentIdx];
      player.play().catch(() => {});
    }
  };

  bar.querySelectorAll('.kup-btn').forEach(btn => {
    const clone = btn.cloneNode(true);
    btn.parentNode.replaceChild(clone, btn);

    clone.onclick = () => {
      const tid = clone.dataset.tid;
      const isSamePlaying = clone.classList.contains('playing') && !player.paused;

      bar.querySelectorAll('.kup-btn').forEach(b => b.classList.remove('playing'));
      player.pause();

      if (isSamePlaying) return;

      clone.classList.add('playing');
      if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);

      currentList = getUrls(trackFiles[tid] || []);
      currentIdx = 0;
      player.src = currentList[0];
      player.play().catch(() => {
        player.onerror();
      });
    };
  });
})();
(function removeMusicAndSetParadeFlyover() {
  // 1. Убираем все кнопки музыки и эквалайзер
  document.querySelectorAll('#kuplinov-player-bar, #kuplinov-audio, #kup-eq-box, .kuplinov-music-btn, .ny-bell-btn').forEach(el => el.remove());

  const css = document.createElement('style');
  css.textContent = `
    .parade-fly-btn {
      background: linear-gradient(90deg, #00b4ff 0%, #2563eb 100%);
      color: #ffffff;
      border: 1px solid #7dd3fc;
      font-size: 12.5px;
      font-weight: 800;
      letter-spacing: 0.6px;
      padding: 9px 16px;
      cursor: pointer;
      margin-top: 14px;
      margin-left: 10px;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(0, 180, 255, 0.4);
      transition: 0.25s;
    }
    .parade-fly-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 0 26px #00b4ff;
    }
    body.ny-off .parade-fly-btn {
      display: none !important;
    }
  `;
  document.head.appendChild(css);

  // 2. Кнопка и анимация парадного пролёта тройки Су-35С с триколором
  const banner = document.querySelector('.home-banner');
  if (banner && !document.getElementById('btn-parade-fly')) {
    banner.insertAdjacentHTML('beforeend', `
      <button id="btn-parade-fly" class="parade-fly-btn">✈️ Парадный строй (Триколор)</button>
    `);
  }

  const btn = document.getElementById('btn-parade-fly');
  if (btn) {
    btn.onclick = () => {
      if (typeof window.launchHolidaySalute === 'function') window.launchHolidaySalute(4);

      const c = document.createElement('canvas');
      c.width = window.innerWidth;
      c.height = 240;
      c.style.cssText = 'position:fixed;top:70px;left:0;pointer-events:none;z-index:360;';
      document.body.appendChild(c);
      const ctx = c.getContext('2d');

      let x = -120;
      const smokeCols = ['#ffffff', '#0055ff', '#ff1e38'];

      function flyStep() {
        ctx.clearRect(0, 0, c.width, c.height);
        x += 11;

        smokeCols.forEach((col, i) => {
          const py = 75 + i * 24;
          const px = x - Math.abs(i - 1) * 28;

          const grad = ctx.createLinearGradient(Math.max(0, px - 360), py, px, py);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, col);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.moveTo(Math.max(0, px - 360), py);
          ctx.lineTo(px - 14, py);
          ctx.stroke();

          ctx.fillStyle = '#e0f7ff';
          ctx.beginPath();
          ctx.moveTo(px + 18, py);
          ctx.lineTo(px - 12, py - 9);
          ctx.lineTo(px - 7, py);
          ctx.lineTo(px - 12, py + 9);
          ctx.closePath();
          ctx.fill();
        });

        if (x < c.width + 420) requestAnimationFrame(flyStep);
        else c.remove();
      }
      flyStep();
    };
  }
})();
;try {
  document.querySelectorAll('#btn-parade-fly, #kuplinov-player-bar, #kuplinov-audio, #kup-eq-box, .kuplinov-music-btn, .ny-bell-btn').forEach(el => el.remove());
} catch (e) {}
;try {
  (function upgradeFullArmyQuiz() {
    const shuffle = (arr) => {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    };

    // Расширенный банк вопросов по всему вооружению и родам войск ВС РФ
    const allArmyBank = [
      { q: 'Какой гиперзвуковой авиационный ракетный комплекс размещается на модернизированных перехватчиках МиГ-31К?', opts: ['Х-47М2 «Кинжал»', '3М22 «Циркон»', '9М723 «Искандер-М»', 'Х-101'], ans: 0 },
      { q: 'Какой подвижный грунтовый ракетный комплекс с МБР РС-24 составляет основу мобильной группировки РВСН?', opts: ['ПГРК «Ярс»', 'ОТРК «Искандер-М»', 'БРК «Бастион»', 'ЗРС С-500 «Прометей»'], ans: 0 },
      { q: 'Какие атомные подводные крейсеры стратегического назначения (проекта 955А) несут баллистические ракеты «Булава»?', opts: ['РПКСН типа «Борей-А»', 'АПЛ типа «Ясень-М»', 'ДЭПЛ типа «Варшавянка»', 'ТАРКР проекта 1144 «Орлан»'], ans: 0 },
      { q: 'Какая гиперзвуковая корабельная противокорабельная ракета входит в боекомплект фрегатов проекта 22350 («Адмирал Горшков»)?', opts: ['3М22 «Циркон»', 'П-700 «Гранит»', 'Х-35 «Уран»', 'Р-37М'], ans: 0 },
      { q: 'Какая дальнобойная реактивная система залпового огня калибра 300 мм с управляемыми снарядами пришла на смену РСЗО «Смерч»?', opts: ['9К515 «Торнадо-С»', '9К51М «Торнадо-Г»', 'ТОС-2 «Тосочка»', '9К57 «Ураган»'], ans: 0 },
      { q: 'Какой многофункциональный истребитель пятого поколения серийно поступает на вооружение ВКС РФ?', opts: ['Су-57', 'Су-35С', 'МиГ-35', 'Су-34'], ans: 0 },
      { q: 'Какой береговой ракетный комплекс ВМФ РФ оснащён сверхзвуковыми противокорабельными ракетами П-800 «Оникс»?', opts: ['К-300П «Бастион-П»', '3К60 «Бал»', 'А-222 «Берег»', '4К51 «Рубеж»'], ans: 0 },
      { q: 'Какой переносной противотанковый ракетный комплекс с наведением по лазерному лучу способен пробивать до 1200–1300 мм брони за ДЗ?', opts: ['9К135 «Корнет»', '9К111 «Фагот»', '9К115 «Метис»', 'РПГ-7В'], ans: 0 },
      { q: 'Какая зенитная ракетная система дальнего действия и ПРО способна перехватывать гиперзвуковые цели и баллистические ракеты в ближнем космосе?', opts: ['С-500 «Прометей»', 'С-350 «Витязь»', '9К332 «Тор-М2»', '9К37М3 «Бук-М3»'], ans: 0 },
      { q: 'Какая авиадесантируемая боевая машина пехоты с башенным модулем «Бахча-У» состоит на вооружении ВДВ РФ?', opts: ['БМД-4М', 'БМП-3', 'БТР-82АТ', 'БРДМ-2'], ans: 0 },
      { q: 'К какому роду войск штатно относятся тяжёлые огнемётные системы ТОС-1А «Солнцепёк» и ТОС-2 «Тосочка»?', opts: ['Войска радиационной, химической и биологической защиты (РХБЗ)', 'Ракетные войска и артиллерия (РВиА)', 'Инженерные войска', 'Воздушно-десантные войска (ВДВ)'], ans: 0 },
      { q: 'Какой основной автомат калибра 5,45×39 мм принят на вооружение ВС РФ в рамках экипировки «Ратник»?', opts: ['АК-12', 'АК-103', 'АКМ', 'АС «Вал»'], ans: 0 },
      { q: 'Какой самолёт дальнего радиолокационного дозора и управления (ДРЛОиУ) выполняет функции «летающего радара» ВКС РФ?', opts: ['А-50У', 'Ил-76МД-90А', 'Ту-22М3', 'Ан-124 «Руслан»'], ans: 0 },
      { q: 'Какая самоходная артиллерийская установка калибра 152 мм на колёсном шасси КамАЗ создана для высокомобильных соединений?', opts: ['2С43 «Мальва»', '2С35 «Коалиция-СВ»', '2С19М2 «Мста-С»', '2С34 «Хоста»'], ans: 0 },
      { q: 'Какой российский стратегический ракетный комплекс шахтного базирования оснащён гиперзвуковыми планирующими крылатыми блоками?', opts: ['«Авангард»', '«Искандер-М»', '«Калибр-НК»', '«Панцирь-С1»'], ans: 0 },
      { q: 'Какой фронтовой сверхзвуковой истребитель-бомбардировщик с бронированной кабиной и расположением экипажа «бок о бок» стоит на вооружении ВКС?', opts: ['Су-34', 'Су-25СМ3', 'МиГ-29СМТ', 'Як-130'], ans: 0 }
    ];

    function getSubType(item) {
      const text = (item.name + ' ' + item.short + ' ' + item.tag).toLowerCase();
      if (text.includes('вертолёт') || text.includes('вертолет') || item.id.startsWith('mi') || item.id === 'ka52') return 'heli';
      if (text.includes('самолёт') || text.includes('истребитель') || text.includes('штурмовик') || text.includes('ракетоносец') || text.includes('транспортный')) return 'plane';
      if (text.includes('танк') || item.id.startsWith('t90') || item.id.startsWith('t80') || item.id === 't14' || item.id === 't72b3m') return 'tank';
      if (text.includes('бмп') || text.includes('бтр') || text.includes('тайфун') || text.includes('брдм') || text.includes('ракушка') || text.includes('бмпт')) return 'afv';
      if (text.includes('сау') || text.includes('рсзо') || text.includes('отрк') || text.includes('тос-') || text.includes('хоста') || text.includes('коалиция') || text.includes('ураган')) return 'arty';
      if (item.cat === 'ad') return 'pvo';
      if (item.cat === 'navy') return 'navy';
      if (item.cat === 'uav') return 'uav';
      if (item.cat === 'small') return 'small';
      return item.cat || 'other';
    }

    function maskClues(desc) {
      return desc
        .replace(/^(Основной боевой танк|Военно-транспортный штурмовой вертолёт|Разведывательно-ударный вертолёт|Транспортно-боевой вертолёт|Ударный вертолёт|Многофункциональный истребитель|Сверхзвуковой ракетоносец-бомбардировщик|Стратегический турбовинтовой ракетоносец|Бронированный дозвуковой штурмовик|Тяжёлый военно-транспортный самолёт|Тяжёлый атомный ракетный крейсер|Зенитная ракетная система|Зенитный ракетный комплекс|Зенитный ракетно-пушечный комплекс|Самоходная артиллерийская установка|Реактивная система залпового огня|Автомат Калашникова|Снайперская винтовка)/i, 'Образец вооружения')
        .replace(/вертолёт|танк|истребитель|крейсер|автомат|винтовка/gi, 'комплекс');
    }

    function buildCombinedQuestions(total = 10) {
      const result = [];

      // 1. Берём 5 случайных вопросов из расширенного банка по всем ВС РФ
      shuffle(allArmyBank).slice(0, 5).forEach(qObj => {
        const correctText = qObj.opts[qObj.ans];
        const mixedOpts = shuffle(qObj.opts);
        result.push({
          q: qObj.q,
          img: null,
          opts: mixedOpts,
          ans: mixedOpts.indexOf(correctText)
        });
      });

      // 2. Генерируем 5 вопросов по конкретным образцам из каталога (с фото и ТТХ среди одноклассников)
      if (typeof items !== 'undefined' && items.length >= 10) {
        const pool = shuffle(items);
        for (let i = 0; i < pool.length && result.length < total; i++) {
          const target = pool[i];
          const sub = getSubType(target);
          let peers = shuffle(items.filter(x => x.id !== target.id && getSubType(x) === sub));
          if (peers.length < 3) {
            const sameCat = shuffle(items.filter(x => x.id !== target.id && x.cat === target.cat && !peers.includes(x)));
            peers = [...peers, ...sameCat];
          }
          if (peers.length < 3) continue;

          const mode = result.length % 3;
          if (mode === 0 && target.hero) {
            const opts = shuffle([target.name, peers[0].name, peers[1].name, peers[2].name]);
            result.push({
              q: 'Определите точное наименование образца на фотографии:',
              img: target.hero,
              opts,
              ans: opts.indexOf(target.name)
            });
          } else if (mode === 1 && target.stats && target.stats.length > 0) {
            const st = target.stats[Math.floor(Math.random() * target.stats.length)];
            const wrongVals = [];
            for (const p of peers) {
              if (p.stats) {
                const m = p.stats.find(s => s[1].toLowerCase() === st[1].toLowerCase() && s[0] !== st[0]);
                if (m && !wrongVals.includes(m[0])) wrongVals.push(m[0]);
              }
              if (wrongVals.length >= 3) break;
            }
            if (wrongVals.length >= 3) {
              const opts = shuffle([st[0], ...wrongVals.slice(0, 3)]);
              result.push({
                q: `Какой показатель «${st[1]}» имеет ${target.name}?`,
                img: null,
                opts,
                ans: opts.indexOf(st[0])
              });
              continue;
            }
          }

          if (result.length < total && (mode === 2 || result.length === 5 + i)) {
            const opts = shuffle([target.name, peers[0].name, peers[1].name, peers[2].name]);
            result.push({
              q: `Какой образец соответствует описанию: «${maskClues(target.short)}»?`,
              img: null,
              opts,
              ans: opts.indexOf(target.name)
            });
          }
        }
      }

      return shuffle(result).slice(0, total);
    }

    window.showQuizPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Общевойсковой экзаменационный тест по ВВТ РФ • ЧПТК ОП-16';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const questions = buildCombinedQuestions(10);
      let step = 0, score = 0;

      function renderStep() {
        if (step >= questions.length) {
          const rank = score >= 9
            ? 'Отличник боевой подготовки (Высший балл)'
            : score >= 7
            ? 'Специалист 1-го класса'
            : score >= 5
            ? 'Специалист 2-го класса'
            : 'Курсант (рекомендуется повторить справочник ВВТ)';

          if (score >= 7 && typeof window.launchHolidaySalute === 'function') {
            window.launchHolidaySalute(6);
          }

          box.innerHTML = `
            <div style="grid-column:1/-1;">
              <div style="margin-bottom:18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
              <div class="quiz-card" style="text-align:center;">
                <div class="struct-badge">ИТОГИ ОБЩЕВОЙСКОВОГО ТЕСТА</div>
                <h2 style="font-size:28px;color:#ffffff;margin:10px 0;">Результат: ${score} из ${questions.length}</h2>
                <p style="color:#00b4ff;font-size:18px;font-weight:800;margin-bottom:22px;">Присвоенная квалификация: ${rank}</p>
                <button class="btn-go" style="width:auto;padding:12px 26px;" onclick="showQuizPage(true)">Пройти новый вариант теста ↻</button>
              </div>
            </div>
          `;
          return;
        }

        const q = questions[step];
        box.innerHTML = `
          <div style="grid-column:1/-1;">
            <div style="margin-bottom:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
              <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
              <button class="ui-btn" onclick="showQuizPage(true)">↻ Новый набор вопросов</button>
            </div>
            <div class="quiz-card">
              <div class="struct-badge">ВОПРОС ${step + 1} ИЗ ${questions.length} • ВЕРНЫХ ОТВЕТОВ: ${score}</div>
              <h3 style="color:#ffffff;font-size:19.5px;margin:8px 0 16px;line-height:1.45;">${q.q}</h3>
              ${q.img ? `<div style="height:185px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;background:radial-gradient(circle, rgba(0,180,255,0.12) 0%, transparent 70%);"><img src="${q.img}" style="max-height:175px;max-width:100%;object-fit:contain;" onerror="handleImgFallback(this)"></div>` : ''}
              <div>${q.opts.map((o, idx) => `<button class="quiz-opt" data-idx="${idx}">${o}</button>`).join('')}</div>
              <div id="q-next" style="margin-top:16px;display:none;"><button id="q-next-btn" class="btn-go" style="width:auto;padding:10px 24px;">Следующий вопрос →</button></div>
            </div>
          </div>
        `;

        const btns = box.querySelectorAll('.quiz-opt');
        btns.forEach(b => b.onclick = () => {
          const ch = Number(b.dataset.idx);
          btns.forEach((el, i) => {
            el.disabled = true;
            if (i === q.ans) el.classList.add('correct');
            else if (i === ch) el.classList.add('wrong');
          });
          if (ch === q.ans) score++;
          document.getElementById('q-next').style.display = 'block';
        });
        document.getElementById('q-next-btn').onclick = () => { step++; renderStep(); };
      }

      renderStep();
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'quiz' }, '', '#quiz');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function enable200QuestionsEngine() {
    const shuffle = (arr) => {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    };

    window.showQuizPage = function(skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Общевойсковой экзамен по вооружению ВС РФ (База: 200 вопросов)';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const bank = Array.isArray(window.FULL_ARMY_QUIZ_200) && window.FULL_ARMY_QUIZ_200.length > 0
        ? window.FULL_ARMY_QUIZ_200
        : [["Какой комплекс активной защиты установлен на ОБТ Т-14 «Армата»?", "«Афганит»", "«Арена-М»", "«Дрозд-2»", "«Штора-1»"]];

      let used = [];
      try { used = JSON.parse(localStorage.getItem('chptk_used_q200') || '[]'); } catch (e) {}
      let available = bank.map((_, idx) => idx).filter(idx => !used.includes(idx));
      if (available.length < 10) {
        used = [];
        available = bank.map((_, idx) => idx);
      }

      const chosenIndices = shuffle(available).slice(0, 10);
      used.push(...chosenIndices);
      try { localStorage.setItem('chptk_used_q200', JSON.stringify(used)); } catch (e) {}

      const questions = chosenIndices.map(idx => {
        const row = bank[idx];
        const qText = row[0];
        const correctAnswer = row[1];
        const mixedOpts = shuffle([row[1], row[2], row[3], row[4]]);
        return {
          q: qText,
          opts: mixedOpts,
          ans: mixedOpts.indexOf(correctAnswer)
        };
      });

      let step = 0, score = 0;

      function renderStep() {
        if (step >= questions.length) {
          const rank = score >= 9
            ? 'Отличник боевой подготовки (Высший уровень)'
            : score >= 7
            ? 'Специалист 1-го класса'
            : score >= 5
            ? 'Специалист 2-го класса'
            : 'Курсант (рекомендуется повторить матчасть ВС РФ)';

          if (score >= 7 && typeof window.launchHolidaySalute === 'function') {
            window.launchHolidaySalute(6);
          }

          box.innerHTML = `
            <div style="grid-column:1/-1;">
              <div style="margin-bottom:18px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
              <div class="quiz-card" style="text-align:center;">
                <div class="struct-badge">ПРОЙДЕНО ИЗ БАЗЫ: ${used.length} / ${bank.length} ВОПРОСОВ</div>
                <h2 style="font-size:28px;color:#ffffff;margin:10px 0;">Результат билета: ${score} из ${questions.length}</h2>
                <p style="color:#00b4ff;font-size:18px;font-weight:800;margin-bottom:22px;">Присвоенная квалификация: ${rank}</p>
                <button class="btn-go" style="width:auto;padding:12px 26px;" onclick="showQuizPage(true)">Следующий билет (10 новых вопросов) ↻</button>
              </div>
            </div>
          `;
          return;
        }

        const q = questions[step];
        box.innerHTML = `
          <div style="grid-column:1/-1;">
            <div style="margin-bottom:18px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
              <button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button>
              <button class="ui-btn" onclick="showQuizPage(true)">↻ Новый билет (база ${bank.length} вопр.)</button>
            </div>
            <div class="quiz-card">
              <div class="struct-badge">БАЗА ВС РФ (${bank.length} ВОПР.) • ВОПРОС ${step + 1} ИЗ ${questions.length} • ВЕРНЫХ: ${score}</div>
              <h3 style="color:#ffffff;font-size:19.5px;margin:8px 0 18px;line-height:1.45;">${q.q}</h3>
              <div>${q.opts.map((o, idx) => `<button class="quiz-opt" data-idx="${idx}">${o}</button>`).join('')}</div>
              <div id="q-next" style="margin-top:16px;display:none;"><button id="q-next-btn" class="btn-go" style="width:auto;padding:10px 24px;">Следующий вопрос →</button></div>
            </div>
          </div>
        `;

        const btns = box.querySelectorAll('.quiz-opt');
        btns.forEach(b => b.onclick = () => {
          const ch = Number(b.dataset.idx);
          btns.forEach((el, i) => {
            el.disabled = true;
            if (i === q.ans) el.classList.add('correct');
            else if (i === ch) el.classList.add('wrong');
          });
          if (ch === q.ans) score++;
          document.getElementById('q-next').style.display = 'block';
        });
        document.getElementById('q-next-btn').onclick = () => { step++; renderStep(); };
      }

      renderStep();
      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'quiz' }, '', '#quiz');
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function addCleanMusicButton() {
    document.querySelectorAll('#ny-simple-music-btn, #ny-simple-player').forEach(el => el.remove());

    const player = document.createElement('video');
    player.id = 'ny-simple-player';
    player.loop = true;
    player.volume = 1.0;
    player.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;';
    document.body.appendChild(player);

    const btn = document.createElement('button');
    btn.id = 'ny-simple-music-btn';
    btn.innerText = '🎵 Музыка: ВКЛ';
    btn.style.cssText = `
      position: fixed; right: 315px; bottom: 18px; z-index: 145;
      background: rgba(6, 13, 24, 0.94); border: 1px solid #2ecc71;
      color: #2ecc71; font-size: 12px; font-weight: 800; padding: 8px 14px;
      cursor: pointer; clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(46, 204, 113, 0.35);
    `;
    document.body.appendChild(btn);

    const sources = [
      'https://github.io',
      'https://github.io'
    ];
    let idx = 0;

    player.onerror = () => {
      idx++;
      if (idx < sources.length) {
        player.src = sources[idx];
        player.play().catch(() => {});
      } else {
        btn.innerText = '🎵 Файл ny-music не найден';
      }
    };

    btn.onclick = () => {
      if (player.paused) {
        idx = 0;
        player.src = sources[0];
        player.play().then(() => {
          btn.innerText = '⏸️ Музыка: ПАУЗА';
          btn.style.background = '#2ecc71';
          btn.style.color = '#050910';
        }).catch(() => player.onerror());
      } else {
        player.pause();
        btn.innerText = '🎵 Музыка: ВКЛ';
        btn.style.background = 'rgba(6, 13, 24, 0.94)';
        btn.style.color = '#2ecc71';
      }
    };
  })();
} catch (e) {}
;try {
  (function addWorkingMusicPlayer() {
    document.querySelectorAll('#ny-simple-music-btn, #ny-simple-player').forEach(el => el.remove());

    const player = document.createElement('video');
    player.id = 'ny-simple-player';
    player.loop = true;
    player.volume = 1.0;
    player.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;';
    document.body.appendChild(player);

    const btn = document.createElement('button');
    btn.id = 'ny-simple-music-btn';
    btn.innerText = '🎵 Музыка: ВКЛ';
    btn.style.cssText = `
      position: fixed;
      right: 18px;
      bottom: 62px;
      z-index: 999;
      background: rgba(6, 13, 24, 0.96);
      border: 1px solid #2ecc71;
      color: #2ecc71;
      font-size: 12px;
      font-weight: 800;
      padding: 8px 14px;
      cursor: pointer;
      clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);
      box-shadow: 0 0 18px rgba(46, 204, 113, 0.4);
    `;
    document.body.appendChild(btn);

    const sources = [
      'https://github.io',
      'https://github.io',
      './ny-music.mp4',
      './ny-music.mp3'
    ];
    let idx = 0;

    player.onerror = () => {
      idx++;
      if (idx < sources.length) {
        player.src = sources[idx];
        player.play().catch(() => {});
      } else {
        btn.innerText = '⚠️ Загрузи ny-music.mp4 на GitHub';
      }
    };

    btn.onclick = () => {
      if (player.paused) {
        idx = 0;
        player.src = sources[0];
        player.play().then(() => {
          btn.innerText = '⏸️ Музыка: ПАУЗА';
          btn.style.background = '#2ecc71';
          btn.style.color = '#050910';
        }).catch(() => player.onerror());
      } else {
        player.pause();
        btn.innerText = '🎵 Музыка: ВКЛ';
        btn.style.background = 'rgba(6, 13, 24, 0.96)';
        btn.style.color = '#2ecc71';
      }
    };
  })();
} catch (e) {}
;try {
  (function fixDirectMp3Player() {
    document.querySelectorAll('#ny-simple-music-btn, #ny-simple-player').forEach(el => el.remove());

    const baseDir = window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '/');
    const mp3Url = baseDir + 'ny-music.mp3';

    const audio = new Audio();
    audio.id = 'ny-simple-player';
    audio.src = mp3Url;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 1.0;

    const btn = document.createElement('button');
    btn.id = 'ny-simple-music-btn';
    btn.type = 'button';
    btn.textContent = '🎵 Музыка: ВКЛ';
    btn.style.cssText = [
      'position: fixed',
      'right: 18px',
      'bottom: 62px',
      'z-index: 9999',
      'background: rgba(6, 13, 24, 0.96)',
      'border: 1px solid #2ecc71',
      'color: #2ecc71',
      'font-size: 12px',
      'font-weight: 800',
      'padding: 8px 14px',
      'cursor: pointer',
      'clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
      'box-shadow: 0 0 18px rgba(46, 204, 113, 0.4)'
    ].join(';');
    document.body.appendChild(btn);

    audio.addEventListener('error', () => {
      if (!audio.src.endsWith('./ny-music.mp3')) {
        audio.src = './ny-music.mp3';
      } else {
        btn.textContent = '⚠️ Файл ny-music.mp3 не найден';
        btn.style.borderColor = '#f43f5e';
        btn.style.color = '#f43f5e';
      }
    });

    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          btn.textContent = '⏸️ Музыка: ПАУЗА';
          btn.style.background = '#2ecc71';
          btn.style.color = '#050910';
        }).catch((err) => {
          btn.textContent = '⚠️ Ошибка: ' + err.name;
        });
      } else {
        audio.pause();
        btn.textContent = '🎵 Музыка: ВКЛ';
        btn.style.background = 'rgba(6, 13, 24, 0.96)';
        btn.style.color = '#2ecc71';
      }
    });
  })();
} catch (e) {}
;try {
  document.querySelectorAll('#ny-simple-music-btn, #ny-simple-player').forEach(el => el.remove());
} catch (e) {}

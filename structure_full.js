;try {
  (function initFullStructureAndRanksPart1() {
    const stCss = document.createElement('style');
    stCss.textContent = `
      .st-subtabs {
        display: flex; gap: 10px; flex-wrap: wrap; margin: 14px 0 20px;
        border-bottom: 1px solid #183d66; padding-bottom: 14px;
      }
      .st-subtab-btn {
        background: #0a1626; border: 1px solid #1d4e80; color: #cde2f5;
        padding: 9px 15px; font-size: 13px; font-weight: 800; cursor: pointer;
        clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);
        transition: 0.2s;
      }
      .st-subtab-btn.active, .st-subtab-btn:hover {
        background: #00b4ff; color: #050910; border-color: #00b4ff;
        box-shadow: 0 0 16px rgba(0, 180, 255, 0.45);
      }
      .chain-node {
        max-width: 560px; margin: 0 auto; text-align: center;
        background: linear-gradient(160deg, #0d213b 0%, #060d17 100%);
        border: 1px solid #00b4ff; padding: 12px 18px;
        clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
      }
      .chain-arrow {
        text-align: center; color: #facc15; font-size: 20px; font-weight: 900;
        line-height: 1.2; margin: 4px 0;
      }
      .branch-card {
        background: rgba(0, 180, 255, 0.06); border: 1px solid #183d66;
        border-left: 4px solid #00b4ff; padding: 12px 15px; margin-bottom: 10px;
      }
      .branch-desc {
        color: #9ec0e0; font-size: 12.5px; line-height: 1.5; margin-top: 5px;
      }
      .pogon-svg {
        width: 44px; height: 96px; display: block; margin: 0 auto;
        filter: drop-shadow(0 2px 6px rgba(0,0,0,0.8));
      }
    `;
    document.head.appendChild(stCss);

    // 1. Убираем слова «(как на Дроме)» из заголовка вкладки Сравнение
    const origCompare = window.showComparePage;
    if (typeof origCompare === 'function') {
      window.showComparePage = function(idA = 't90m', idB = 't14', onlyDiff = false, skipHistory = false) {
        origCompare(idA, idB, onlyDiff, skipHistory);
        const bc = document.getElementById('home-bc');
        if (bc) bc.innerText = 'Сравнение тактико-технических характеристик ВВТ';
        const h2 = document.querySelector('#catalog-container .section-title');
        if (h2) h2.innerText = 'Сравнение тактико-технических характеристик образцов ВВТ';
      };
    }

    window.structureTabs = window.structureTabs || {};

    window.showStructurePage = function(subTab = 'hierarchy', skipHistory = false) {
      document.getElementById('home-page').style.display = 'block';
      document.getElementById('tank-page').style.display = 'none';
      const bc = document.getElementById('home-bc');
      if (bc) bc.innerText = 'Структура Вооружённых Сил РФ, Формирования и Воинские звания';

      const box = document.getElementById('catalog-container');
      if (!box) return;

      const tabs = [
        ['hierarchy', '🏛️ 1. Иерархия, Виды и Рода (По клику)'],
        ['districts', '🗺️ 2. Военные округа и Флоты'],
        ['units', '📊 3. Формирования и численность'],
        ['ranks', '🎖️ 4. Воинские звания РФ (Погоны)']
      ];

      box.innerHTML = `
        <div style="grid-column: 1 / -1;">
          <div style="margin-bottom: 14px;"><button class="ui-btn" onclick="showHome('all')">← Вернуться на главную витрину</button></div>
          <h2 class="section-title">Вооружённые Силы Российской Федерации • Структура и Состав</h2>
          <div class="st-subtabs">
            ${tabs.map(([id, label]) => `
              <button class="st-subtab-btn ${id === subTab ? 'active' : ''}" onclick="showStructurePage('${id}', true)">${label}</button>
            `).join('')}
          </div>
          <div id="st-tab-content"></div>
        </div>
      `;

      const stage = document.getElementById('st-tab-content');
      if (window.structureTabs[subTab]) {
        window.structureTabs[subTab](stage);
      }

      window.scrollTo(0, 0);
      if (!skipHistory) history.pushState({ view: 'structure', subTab }, '', '#structure-' + subTab);
    };

    // --- ВКЛАДКА 1: ПОШАГОВАЯ ИЕРАРХИЯ (ВГК -> МО -> ГШ -> ВИДЫ И РОДА С ОПИСАНИЕМ) ---
    window.structureTabs.hierarchy = function(stage) {
      const svList = [
        ['Мотострелковые войска', 'Самый многочисленный род Сухопутных войск. Предназначены для ведения общевойскового боя, удержания занимаемых районов и прорыва обороны противника (БМП-3, БТР-82А, Тайфун-К).'],
        ['Танковые войска', 'Главная ударная и маневренная сила Сухопутных войск. Применяются на главных направлениях для прорыва обороны и развития успеха (Т-90М «Прорыв», Т-14 «Армата», Т-80БВМ).'],
        ['Ракетные войска и артиллерия (РВиА)', 'Основное средство огневого и ядерного поражения противника в общевойсковых операциях («Искандер-М», САУ «Коалиция-СВ», РСЗО «Торнадо-С», «Ураган»).'],
        ['Войска ПВО Сухопутных войск', 'Прикрытие группировок войск и объектов тыла от ударов авиации, крылатых ракет и БПЛА на марше и в бою (С-300В4, «Бук-М3», «Тор-М2», «Панцирь-С1»).'],
        ['Разведывательные соединения и части', 'Добывание сведений о противнике и местности в тактической и оперативной глубине (БРМ-1К, комплексы «Стрелец», РЛС «Фара-ВР»).'],
        ['Инженерные войска', 'Инженерная разведка, устройство минно-взрывных заграждений, разминирование и наведение переправ (УР-77 «Метеорит», ИМР-3М, МТУ-90М, «Земледелие»).'],
        ['Войска РХБ защиты', 'Защита войск и населения от радиационного, химического и биологического поражения, аэрозольная маскировка и огнемётная поддержка (ТОС-1А «Солнцепёк», РХМ-6, ТМС-65У).'],
        ['Войска связи', 'Развёртывание и эксплуатация систем управления и защищённой цифровой связи во всех звеньях управления ВС РФ («Редут-2УС», спутниковая и радиорелейная связь).']
      ];

      const vmfList = [
        ['Подводные силы', 'Главная ударная сила ВМФ: ракетные подводные крейсеры стратегического назначения («Борей-А») и многоцелевые атомные/дизельные подлодки («Ясень-М», «Варшавянка»).'],
        ['Надводные силы', 'Обеспечение господства в морских и океанских зонах, защита морских коммуникаций и нанесение ударов высокоточным оружием (ТАРКР «Пётр Великий», фрегаты пр. 22350).'],
        ['Морская авиация', 'Поиск и уничтожение подводных лодок и надводных кораблей, воздушное прикрытие сил флота (палубные истребители, противолодочные вертолёты Ка-27ПЛ, Ил-38Н).'],
        ['Береговые войска ВМФ', 'Оборона военно-морских баз, побережья и проливных зон (береговые ракетные комплексы «Бастион», «Бал», арткомплекс «Берег» и соединения морской пехоты).'],
        ['Объединения флота', 'Оперативно-стратегические объединения: Северный, Тихоокеанский, Черноморский, Балтийский флоты и Каспийская флотилия.']
      ];

      const vksList = [
        ['Военно-воздушные силы (ВВС)', 'Завоевание господства в воздухе, нанесение ударов по стратегическим и тактическим объектам, воздушные перевозки (Су-57, Су-35С, Су-34, Ту-160, Ту-95МС, Ка-52).'],
        ['Космические войска', 'Запуск и управление орбитальной группировкой спутников (ГЛОНАСС, СПРН «Купол»), контроль космического пространства с космодрома Плесецк.'],
        ['Войска ПВО-ПРО', 'Противовоздушная и противоракетная оборона административно-промышленных центров и стратегических объектов страны (С-500 «Прометей», С-400 «Триумф», РЛС «Воронеж»).']
      ];

      const rodaList = [
        ['Ракетные войска стратегического назначения (РВСН)', 'Главный компонент стратегических ядерных сил России. Находятся в постоянной боевой готовности для ядерного сдерживания (ПГРК «Ярс», «Сармат», «Авангард»).'],
        ['Воздушно-десантные войска (ВДВ)', 'Высокомобильный род войск быстрого реагирования, предназначенный для охвата противника по воздуху и действий в его тылу (БМД-4М, БТР-МДМ «Ракушка», «Спрут-СДМ1»).'],
        ['Войска беспилотных систем (БПЛА)', 'Современный род войск, выполняющий круглосуточную воздушную разведку, корректировку огня и высокоточное поражение целей («Орион», «Орлан-10», «Ланцет», С-70 «Охотник»).'],
        ['Тыл (Материально-техническое обеспечение — МТО)', 'Единая система транспортного, автодорожного, инженерно-аэродромного, вещевого, продовольственного и топливного обеспечения всех видов и родов войск (ЧМЗАП-9990, КамАЗ-5350, ДТ-30ПМ).']
      ];

      const totalClicks = 5 + svList.length + vmfList.length + vksList.length + rodaList.length;
      let cur = 0;
      let stepCounter = 5;

      stage.innerHTML = `
        <div class="tass-wrap" id="hier-click-zone" style="cursor:pointer;" title="Кликайте мышкой по схеме, чтобы открывать следующий элемент">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid #183d66; padding-bottom:14px; margin-bottom:18px;">
            <div>
              <span id="hier-counter" style="color:#facc15; font-weight:900; font-size:13.5px;">КЛИК 0 / ${totalClicks} • Нажимайте левой кнопкой мыши по схеме</span>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button id="hier-next-btn" class="btn-go" style="width:auto; padding:8px 18px;">▶ Следующий шаг</button>
              <button id="hier-all-btn" class="ui-btn" style="padding:8px 14px;">Открыть всё</button>
              <button id="hier-rst-btn" class="ui-btn" style="padding:8px 14px;">Сначала ↻</button>
            </div>
          </div>

          <!-- Клик 1: Вооружённые Силы РФ -->
          <div class="tass-step tass-hidden" data-hstep="1">
            <div class="chain-node" style="border-color:#facc15; background:rgba(250,204,21,0.12);">
              <div style="color:#facc15; font-size:19px; font-weight:900; letter-spacing:1.5px;">★ ВООРУЖЁННЫЕ СИЛЫ РОССИЙСКОЙ ФЕДЕРАЦИИ ★</div>
              <div style="color:#cde2f5; font-size:12.5px; margin-top:4px;">Штатная численность: 2 209 130 человек (военнослужащие и гражданский персонал)</div>
            </div>
          </div>

          <!-- Клик 2: Верховный Главнокомандующий -->
          <div class="tass-step tass-hidden" data-hstep="2">
            <div class="chain-arrow">↓</div>
            <div class="chain-node" style="border-left:5px solid #f43f5e;">
              <div style="color:#f43f5e; font-size:11px; font-weight:900; letter-spacing:1px;">ВЫСШЕЕ РУКОВОДСТВО</div>
              <div style="color:#ffffff; font-size:16.5px; font-weight:900;">Верховный Главнокомандующий Вооружёнными Силами РФ</div>
              <div style="color:#a8c4e0; font-size:12.5px;">Президент Российской Федерации</div>
            </div>
          </div>

          <!-- Клик 3: Министерство обороны РФ -->
          <div class="tass-step tass-hidden" data-hstep="3">
            <div class="chain-arrow">↓</div>
            <div class="chain-node">
              <div style="color:#00b4ff; font-size:11px; font-weight:900; letter-spacing:1px;">ЦЕНТРАЛЬНЫЙ ОРГАН ВОЕННОГО УПРАВЛЕНИЯ</div>
              <div style="color:#ffffff; font-size:16px; font-weight:900;">Министерство обороны Российской Федерации</div>
              <div style="color:#a8c4e0; font-size:12.5px;">Возглавляет Министр обороны Российской Федерации</div>
            </div>
          </div>

          <!-- Клик 4: Генеральный штаб ВС РФ -->
          <div class="tass-step tass-hidden" data-hstep="4">
            <div class="chain-arrow">↓</div>
            <div class="chain-node">
              <div style="color:#2ecc71; font-size:11px; font-weight:900; letter-spacing:1px;">ОСНОВНОЙ ОРГАН ОПЕРАТИВНОГО УПРАВЛЕНИЯ</div>
              <div style="color:#ffffff; font-size:16px; font-weight:900;">Генеральный штаб Вооружённых Сил РФ</div>
              <div style="color:#a8c4e0; font-size:12.5px;">Возглавляет Начальник Генерального штаба ВС РФ — первый заместитель Министра обороны</div>
            </div>
          </div>

          <!-- Клик 5: Разветвление на Виды и Рода -->
          <div class="tass-step tass-hidden" data-hstep="5">
            <div class="chain-arrow">↙ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↓ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ↘</div>
            <div style="display:grid; grid-template-columns: 2.3fr 1.1fr; gap:18px; margin-top:10px;">
              <div>
                <div class="tass-box" style="text-align:center; font-weight:900; color:#00b4ff; margin-bottom:12px;">ВИДЫ ВООРУЖЁННЫХ СИЛ РФ</div>
                <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:12px;">
                  <div class="tass-box">
                    <div style="color:#2ecc71; font-weight:900; font-size:15px; margin-bottom:10px;">🛡️ Сухопутные войска</div>
                    ${svList.map(([title, desc]) => {
                      stepCounter++;
                      return `<div class="branch-card tass-step tass-hidden" data-hstep="${stepCounter}" style="border-left-color:#2ecc71;"><b style="color:#ffffff; font-size:13.5px;">• ${title}</b><div class="branch-desc">${desc}</div></div>`;
                    }).join('')}
                  </div>

                  <div style="display:flex; flex-direction:column; gap:12px;">
                    <div class="tass-box">
                      <div style="color:#38bdf8; font-weight:900; font-size:15px; margin-bottom:10px;">⚓ Военно-морской флот</div>
                      ${vmfList.map(([title, desc]) => {
                        stepCounter++;
                        return `<div class="branch-card tass-step tass-hidden" data-hstep="${stepCounter}" style="border-left-color:#38bdf8;"><b style="color:#ffffff; font-size:13.5px;">• ${title}</b><div class="branch-desc">${desc}</div></div>`;
                      }).join('')}
                    </div>

                    <div class="tass-box">
                      <div style="color:#a855f7; font-weight:900; font-size:15px; margin-bottom:10px;">✈️ Воздушно-космические силы</div>
                      ${vksList.map(([title, desc]) => {
                        stepCounter++;
                        return `<div class="branch-card tass-step tass-hidden" data-hstep="${stepCounter}" style="border-left-color:#a855f7;"><b style="color:#ffffff; font-size:13.5px;">• ${title}</b><div class="branch-desc">${desc}</div></div>`;
                      }).join('')}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <div class="tass-box" style="text-align:center; font-weight:900; color:#facc15; border-color:#facc15; margin-bottom:12px;">ОТДЕЛЬНЫЕ РОДА ВОЙСК И ТЫЛ</div>
                ${rodaList.map(([title, desc]) => {
                  stepCounter++;
                  return `<div class="branch-card tass-step tass-hidden" data-hstep="${stepCounter}" style="border-left-color:#facc15;"><b style="color:#facc15; font-size:14px;">★ ${title}</b><div class="branch-desc">${desc}</div></div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      `;

      function refreshHier() {
        stage.querySelectorAll('[data-hstep]').forEach(el => {
          el.classList.toggle('tass-hidden', Number(el.dataset.hstep) > cur);
        });
        const cnt = document.getElementById('hier-counter');
        if (cnt) cnt.innerText = cur >= stepCounter ? `СХЕМА ПОЛНОСТЬЮ РАСКРЫТА (${stepCounter}/${stepCounter})` : `КЛИК ${cur} / ${stepCounter} • Нажмите мышкой по схеме для следующего блока`;
      }

      const nextAction = () => { if (cur < stepCounter) { cur++; refreshHier(); } };
      document.getElementById('hier-click-zone').onclick = (e) => { if (!e.target.closest('button')) nextAction(); };
      document.getElementById('hier-next-btn').onclick = nextAction;
      document.getElementById('hier-all-btn').onclick = () => { cur = stepCounter; refreshHier(); };
      document.getElementById('hier-rst-btn').onclick = () => { cur = 0; refreshHier(); };
    };

    // --- ВКЛАДКА 2: ВСЕ ВОЕННЫЕ ОКРУГА И ФЛОТЫ РОССИИ (ПО КЛИКУ) ---
    window.structureTabs.districts = function(stage) {
      const itemsList = [
        ['Московский военный округ (МВО)', 'Штаб: г. Москва', 'Обеспечивает военную безопасность центрального промышленного района, столицы государства и западного стратегического направления.'],
        ['Ленинградский военный округ (ЛВО)', 'Штаб: г. Санкт-Петербург', 'Прикрывает северо-западные рубежи Российской Федерации, Балтийский регион и сухопутные границы на северном направлении.'],
        ['Южный военный округ (ЮВО)', 'Штаб: г. Ростов-на-Дону', 'Отвечает за оборону южных рубежей России, Северного Кавказа, Черноморского и Каспийского регионов.'],
        ['Центральный военный округ (ЦВО)', 'Штаб: г. Екатеринбург', 'Крупнейший по территории военный округ, охватывающий Поволжье, Урал, Сибирь и центральноазиатское стратегическое направление.'],
        ['Восточный военный округ (ВВО)', 'Штаб: г. Хабаровск', 'Обеспечивает оборону Дальнего Востока, Забайкалья, Курильских островов и тихоокеанского побережья России.'],
        ['Северный флот (СФ)', 'Главная база: г. Североморск', 'Межвидовое стратегическое объединение, защищающее Арктическую зону РФ, Северный морской путь и подводные ракетоносцы стратегического назначения.'],
        ['Тихоокеанский флот (ТОФ)', 'Главная база: г. Владивосток', 'Обеспечивает военно-морское присутствие и безопасность России в Азиатско-Тихоокеанском регионе и на Камчатке.'],
        ['Черноморский флот (ЧФ)', 'Главная база: г. Севастополь', 'Защищает южные морские рубежи Российской Федерации в акваториях Чёрного и Азовского морей.'],
        ['Балтийский флот (БФ)', 'Главная база: г. Балтийск (Калининградская обл.)', 'Обеспечивает безопасность Калининградского особого района и судоходства в Балтийском море.'],
        ['Каспийская флотилия (КФл)', 'Главная база: г. Каспийск', 'Охраняет государственные интересы и морские рубежи России в Каспийском регионе.']
      ];

      let cur = 0;
      stage.innerHTML = `
        <div class="tass-wrap" id="dist-click-zone" style="cursor:pointer;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid #183d66; padding-bottom:14px; margin-bottom:18px;">
            <span id="dist-counter" style="color:#facc15; font-weight:900; font-size:13.5px;">КЛИК 0 / ${itemsList.length} • Нажимайте мышкой для открытия округов и флотов</span>
            <div style="display:flex; gap:8px;">
              <button id="dist-next-btn" class="btn-go" style="width:auto; padding:8px 18px;">▶ Следующий округ</button>
              <button id="dist-all-btn" class="ui-btn" style="padding:8px 14px;">Показать все</button>
              <button id="dist-rst-btn" class="ui-btn" style="padding:8px 14px;">Сброс ↻</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:14px;">
            ${itemsList.map(([name, hq, desc], i) => `
              <div class="tass-box tass-step tass-hidden" data-dstep="${i + 1}" style="border-left:4px solid ${i < 5 ? '#00b4ff' : '#38bdf8'};">
                <div style="color:#facc15; font-size:11.5px; font-weight:800;">${hq}</div>
                <div style="color:#ffffff; font-size:16px; font-weight:900; margin:4px 0 8px;">${name}</div>
                <div style="color:#b8d4f0; font-size:13px; line-height:1.5;">${desc}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      function refreshDist() {
        stage.querySelectorAll('[data-dstep]').forEach(el => {
          el.classList.toggle('tass-hidden', Number(el.dataset.dstep) > cur);
        });
        document.getElementById('dist-counter').innerText = `КЛИК ${cur} / ${itemsList.length} • Военно-административное деление РФ`;
      }

      const nextD = () => { if (cur < itemsList.length) { cur++; refreshDist(); } };
      document.getElementById('dist-click-zone').onclick = (e) => { if (!e.target.closest('button')) nextD(); };
      document.getElementById('dist-next-btn').onclick = nextD;
      document.getElementById('dist-all-btn').onclick = () => { cur = itemsList.length; refreshDist(); };
      document.getElementById('dist-rst-btn').onclick = () => { cur = 0; refreshDist(); };
    };
  })();
} catch (err) { console.error(err); }
;try {
  (function initFullStructureAndRanksPart2() {
    window.structureTabs = window.structureTabs || {};

    // --- ВКЛАДКА 3: ВСЕ ФОРМИРОВАНИЯ ОТ ОТДЕЛЕНИЯ ДО ВЕРХОВНОГО ГЛАВНОКОМАНДУЮЩЕГО (ПО КЛИКУ) ---
    window.structureTabs.units = function(stage) {
      const units = [
        ['Отделение / Экипаж / Расчёт', '9–13 человек', 'Младший сержант, сержант', 'Старшина 1-й или 2-й статьи', 10],
        ['Взвод / Боевая часть корабля (БЧ)', '9–45 человек', 'Мл. лейтенант, лейтенант, ст. лейтенант', 'Мл. лейтенант, лейтенант, ст. лейтенант', 18],
        ['Рота / Батарея / Эскадрилья (отд.)', '18–200 человек', 'Мл. лейтенант, лейтенант, ст. лейтенант, капитан', 'Лейтенант, ст. лейтенант, капитан-лейтенант', 28],
        ['Батальон / Дивизион / Корабль 3–4 ранга', '250–950 человек', 'Майор, подполковник', 'Капитан 3-го или 2-го ранга', 42],
        ['Полк / Корабль 1–2 ранга', '900–2 000 человек', 'Майор, подполковник, полковник', 'Капитан 2-го или 1-го ранга', 58],
        ['Бригада / Бригада кораблей', '2 000–8 000 человек', 'Полковник, генерал-майор', 'Капитан 1-го ранга, контр-адмирал', 78],
        ['Дивизия / Дивизия кораблей', '12 000–24 000 человек', 'Генерал-майор', 'Контр-адмирал', 105],
        ['Корпус (Армейский) / Эскадра', 'до 100 000 человек', 'Генерал-майор, генерал-лейтенант', 'Контр-адмирал, вице-адмирал', 135],
        ['Армия (Общевойсковая / Танковая / Воздушная) / Флотилия', 'до 150 000+ человек', 'Генерал-лейтенант, генерал-полковник', 'Вице-адмирал', 165],
        ['Военный округ / Флот / Фронт', 'Сотни тысяч человек', 'Генерал-полковник, генерал армии', 'Адмирал, адмирал флота', 195],
        ['Генеральный штаб / Министерство обороны РФ', 'Все Вооружённые Силы', 'Генерал армии (Начальник ГШ / Министр обороны)', 'Адмирал флота', 225],
        ['Верховный Главнокомандующий ВС РФ', '2 209 130 человек (вся штатная численность)', 'Президент Российской Федерации', 'Президент Российской Федерации', 260]
      ];

      let cur = 0;
      stage.innerHTML = `
        <div class="tass-wrap" id="units-click-zone" style="cursor:pointer;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-bottom:1px solid #183d66; padding-bottom:14px; margin-bottom:16px;">
            <span id="units-counter" style="color:#facc15; font-weight:900; font-size:13.5px;">КЛИК 0 / ${units.length} • Нажимайте мышкой для пошагового раскрытия от Отделения до ВГК</span>
            <div style="display:flex; gap:8px;">
              <button id="units-next-btn" class="btn-go" style="width:auto; padding:8px 18px;">▶ Следующее звено</button>
              <button id="units-all-btn" class="ui-btn" style="padding:8px 14px;">Открыть всю таблицу</button>
              <button id="units-rst-btn" class="ui-btn" style="padding:8px 14px;">Сброс ↻</button>
            </div>
          </div>

          <div style="overflow-x:auto;">
            <table class="specs-table" style="width:100%; font-size:13.5px;">
              <tr style="background:#0d1f36; color:#facc15;">
                <th>Формирование (Тактическая единица)</th>
                <th>Штатная численность</th>
                <th>Войсковое командование</th>
                <th>Корабельное командование</th>
              </tr>
              ${units.map(([name, cnt, armyCmd, navyCmd, barW], idx) => `
                <tr class="tass-step tass-hidden" data-ustep="${idx + 1}" style="${idx === units.length - 1 ? 'background:rgba(250,204,21,0.12);' : ''}">
                  <td><b style="color:${idx >= 9 ? '#facc15' : '#ffffff'};">${name}</b></td>
                  <td><span class="tass-bar" style="width:${barW}px;"></span><b style="color:#00b4ff;">${cnt}</b></td>
                  <td>${armyCmd}</td>
                  <td>${navyCmd}</td>
                </tr>
              `).join('')}
            </table>
          </div>

          <div class="tass-box tass-step tass-hidden" data-ustep="${units.length}" style="margin-top:16px; border-left:4px solid #facc15;">
            <b style="color:#facc15;">Предельный возраст пребывания на военной службе в мирное время:</b>
            <span style="color:#ffffff; margin-left:10px;"><b>50–65 лет</b> — для мужчин (в зависимости от воинского звания) • <b>45 лет</b> — для женщин.</span>
          </div>
        </div>
      `;

      function refreshUnits() {
        stage.querySelectorAll('[data-ustep]').forEach(el => {
          el.classList.toggle('tass-hidden', Number(el.dataset.ustep) > cur);
        });
        document.getElementById('units-counter').innerText = `КЛИК ${cur} / ${units.length} • Иерархия формирований ВС РФ`;
      }

      const nextU = () => { if (cur < units.length) { cur++; refreshUnits(); } };
      document.getElementById('units-click-zone').onclick = (e) => { if (!e.target.closest('button')) nextU(); };
      document.getElementById('units-next-btn').onclick = nextU;
      document.getElementById('units-all-btn').onclick = () => { cur = units.length; refreshUnits(); };
      document.getElementById('units-rst-btn').onclick = () => { cur = 0; refreshUnits(); };
    };

    // --- ВКЛАДКА 4: ВОИНСКИЕ ЗВАНИЯ РФ (ВОЙСКОВЫЕ И КОРАБЕЛЬНЫЕ С ВИЗУАЛЬНЫМИ ПОГОНАМИ) ---
    function renderPogonSVG(type, isNavy = false) {
      const bg = isNavy ? '#08111e' : '#1b2b1e';
      const border = isNavy ? '#facc15' : '#c0392b';
      const gold = '#facc15';

      const star = (cx, cy, r = 5.5) =>
        `<polygon points="${cx},${cy - r} ${cx + r * 0.3},${cy - r * 0.3} ${cx + r},${cy - r * 0.25} ${cx + r * 0.45},${cy + r * 0.2} ${cx + r * 0.65},${cy + r * 0.9} ${cx},${cy + r * 0.48} ${cx - r * 0.65},${cy + r * 0.9} ${cx - r * 0.45},${cy + r * 0.2} ${cx - r},${cy - r * 0.25} ${cx - r * 0.3},${cy - r * 0.3}" fill="${gold}" stroke="#78350f" stroke-width="0.6"/>`;

      let inner = '';
      if (type === 'private') inner = '';
      else if (type === 'efr') inner = `<rect x="8" y="42" width="28" height="5" fill="${gold}"/>`;
      else if (type === 'ml_serg') inner = `<rect x="8" y="36" width="28" height="4" fill="${gold}"/><rect x="8" y="44" width="28" height="4" fill="${gold}"/>`;
      else if (type === 'serg') inner = `<rect x="8" y="32" width="28" height="4" fill="${gold}"/><rect x="8" y="39" width="28" height="4" fill="${gold}"/><rect x="8" y="46" width="28" height="4" fill="${gold}"/>`;
      else if (type === 'st_serg') inner = `<rect x="8" y="26" width="28" height="10" fill="${gold}"/>`;
      else if (type === 'starshina') inner = `<rect x="17" y="18" width="10" height="68" fill="${gold}"/><rect x="8" y="22" width="28" height="6" fill="${gold}"/>`;
      else if (type === 'prap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="1.5" stroke-dasharray="3,2"/>${star(22, 38, 4.5)}${star(22, 62, 4.5)}`;
      else if (type === 'st_prap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="1.5" stroke-dasharray="3,2"/>${star(22, 28, 4.5)}${star(22, 48, 4.5)}${star(22, 68, 4.5)}`;
      else if (type === 'ml_lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(22, 54, 5)}`;
      else if (type === 'lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 58, 4.8)}${star(30, 58, 4.8)}`;
      else if (type === 'st_lt') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 62, 4.8)}${star(30, 62, 4.8)}${star(22, 42, 4.8)}`;
      else if (type === 'cap') inner = `<line x1="22" y1="16" x2="22" y2="88" stroke="${border}" stroke-width="2.2"/>${star(14, 64, 4.8)}${star(30, 64, 4.8)}${star(22, 46, 4.8)}${star(22, 28, 4.8)}`;
      else if (type === 'maj') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(22, 54, 6.5)}`;
      else if (type === 'podpol') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(14, 58, 6)}${star(30, 58, 6)}`;
      else if (type === 'polk') inner = `<line x1="16" y1="16" x2="16" y2="88" stroke="${border}" stroke-width="2"/><line x1="28" y1="16" x2="28" y2="88" stroke="${border}" stroke-width="2"/>${star(14, 62, 6)}${star(30, 62, 6)}${star(22, 40, 6)}`;
      else if (type === 'gen_maj') inner = `${star(22, 54, 7.5)}`;
      else if (type === 'gen_lt') inner = `${star(22, 38, 7.5)}${star(22, 64, 7.5)}`;
      else if (type === 'gen_polk') inner = `${star(22, 28, 7.2)}${star(22, 50, 7.2)}${star(22, 72, 7.2)}`;
      else if (type === 'gen_arm') inner = `${star(22, 48, 10.5)}`;
      else if (type === 'marshal') inner = `${star(22, 42, 11.5)}<circle cx="22" cy="70" r="7" fill="none" stroke="${gold}" stroke-width="1.8"/>`;

      return `
        <svg class="pogon-svg" viewBox="0 0 44 96">
          <polygon points="10,6 34,6 38,20 38,90 6,90 6,20" fill="${bg}" stroke="${border}" stroke-width="2"/>
          <circle cx="22" cy="13" r="3" fill="${gold}"/>
          ${inner}
        </svg>
      `;
    }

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
          <p style="color:#a8c4e0; font-size:14px; margin:0 0 16px;">Полный перечень войсковых и корабельных воинских званий Вооружённых Сил Российской Федерации (от солдат и матросов до высших офицеров).</p>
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
                  <td style="padding:8px;">${renderPogonSVG(code, false)}</td>
                  <td><b style="color:#ffffff; font-size:14.5px;">${armyName}</b></td>
                  <td style="padding:8px;">${navyName === '—' ? '—' : renderPogonSVG(code, true)}</td>
                  <td><b style="color:#38bdf8; font-size:14.5px;">${navyName}</b></td>
                </tr>
              `).join('')}
            </table>
          </div>
        </div>
      `;
    };
  })();
} catch (err) { console.error(err); }

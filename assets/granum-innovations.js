/* ============================================================================
   GRANUM INNOVATIONS ENGINE (СНТ УжУ • 2027)
   1. Instagram Stories 1080x1920 PNG Card Generator ("Я йду на GRANUM")
   2. Interactive "Зерна єдності" Pomegranate Seeds Resolution Wall
   3. Speaker Nomination Modal (connected to DB & Cloud)
   4. Silky-smooth desktop card glare (zero idle shaking!)
   ============================================================================ */

(function () {
  /* ==================== 1. INTERACTIVE SEEDS OF UNITY WALL ==================== */
  const SEEDS_STORAGE_KEY = 'granum_unity_seeds_v2';

  const DEFAULT_SEEDS = [
    { id: 's1', name: 'Олена М.', nameEn: 'Olena M.', org: 'УжУ • Медичний', orgEn: 'UzhU • Medicine', idea: 'Доказова медицина починається зі студентської лабораторії.', ideaEn: 'Evidence-based medicine begins in the student laboratory.', color: 'ruby', x: 50, y: 42 },
    { id: 's2', name: 'Данило К.', nameEn: 'Danylo K.', org: 'КПІ • ІТ', orgEn: 'KPI • IT', idea: 'Штучний інтелект має підсилювати українську відбудову.', ideaEn: 'Artificial intelligence should empower Ukraine’s recovery.', color: 'gold', x: 37, y: 50 },
    { id: 's3', name: 'Марія С.', nameEn: 'Mariia S.', org: 'УжУ • Міжнародні відносини', orgEn: 'UzhU • International Relations', idea: 'Закарпаття — природний міст України до Європейського Союзу.', ideaEn: 'Transcarpathia is Ukraine’s natural bridge to the European Union.', color: 'garnet', x: 63, y: 50 },
    { id: 's4', name: 'Армен Г.', nameEn: 'Armen G.', org: 'Єреван • Гість форуму', orgEn: 'Yerevan • Forum Guest', idea: 'Спільна наука молоді будує довіру між країнами.', ideaEn: 'Collaborative youth research builds lasting trust between nations.', color: 'ruby', x: 43, y: 59 },
    { id: 's5', name: 'Софія В.', nameEn: 'Sofiia V.', org: 'ЛНУ • Філологія', orgEn: 'LNU • Philology', idea: 'Мова й культура тримають націю в епоху турбулентності.', ideaEn: 'Language and culture anchor a nation in times of turbulence.', color: 'gold', x: 57, y: 60 },
    { id: 's6', name: 'Богдан Р.', nameEn: 'Bohdan R.', org: 'УжУ • Project Arena', orgEn: 'UzhU • Project Arena', idea: 'Кожен сильний диплом може стати реальним стартапом.', ideaEn: 'Every strong thesis can grow into a real-world startup.', color: 'ruby', x: 31, y: 61 },
    { id: 's7', name: 'Іоана П.', nameEn: 'Ioana P.', org: 'Клуж-Напока • Румунія', orgEn: 'Cluj-Napoca • Romania', idea: 'Карпати єднають наші університети в один дослідницький простір.', ideaEn: 'The Carpathians unite our universities into one shared research space.', color: 'garnet', x: 69, y: 61 },
    { id: 's8', name: 'Максим Т.', nameEn: 'Maksym T.', org: 'УжУ • Фізика', orgEn: 'UzhU • Physics', idea: 'Чесна наука не боїться складних запитань.', ideaEn: 'Honest science is never afraid of hard questions.', color: 'ruby', x: 50, y: 70 },
    { id: 's9', name: 'Анна Л.', nameEn: 'Anna L.', org: 'УКУ • Соціологія', orgEn: 'UCU • Sociology', idea: 'Рішення громад мають спиратися на точні дані.', ideaEn: 'Community decisions must rest on reliable data.', color: 'gold', x: 39, y: 74 },
    { id: 's10', name: 'Тарас Д.', nameEn: 'Taras D.', org: 'УжУ • Туризм і медіа', orgEn: 'UzhU • Tourism & Media', idea: 'Сильний бренд регіону починається з якісних історій.', ideaEn: 'A strong regional brand begins with authentic stories.', color: 'garnet', x: 61, y: 74 },
    { id: 's11', name: 'Вікторія Н.', nameEn: 'Viktoriia N.', org: 'КНУ • Право', orgEn: 'KNU • Law', idea: 'Молодь — не завтрашній день держави, а її активне сьогодні.', ideaEn: 'Youth are not just the state’s tomorrow — we are its active today.', color: 'ruby', x: 50, y: 52 },
    { id: 's12', name: 'Ілля П.', nameEn: 'Illia P.', org: 'УжУ • Хімія', orgEn: 'UzhU • Chemistry', idea: 'Зелена хімія відкриває нове покоління безпечних матеріалів.', ideaEn: 'Green chemistry unlocks a new generation of safe materials.', color: 'garnet', x: 44, y: 36 },
    { id: 's13', name: 'Христина О.', nameEn: 'Khrystyna O.', org: 'УжУ • Психологія', orgEn: 'UzhU • Psychology', idea: 'Ментальна стійкість молоді — фундамент повоєнного відновлення.', ideaEn: 'Youth mental resilience is the foundation of post-war recovery.', color: 'ruby', x: 56, y: 36 },
    { id: 's14', name: 'Назар В.', nameEn: 'Nazar V.', org: 'Львів • Архітектура', orgEn: 'Lviv • Architecture', idea: 'Історичні міста живуть тоді, коли їх переосмислює молодь.', ideaEn: 'Historic cities thrive when reimagined by a new generation.', color: 'gold', x: 30, y: 53 },
    { id: 's15', name: 'Емілія К.', nameEn: 'Emilia K.', org: 'Кошице • Словаччина', orgEn: 'Košice • Slovakia', idea: 'Транскордонне партнерство студентів народжує спільну Європу.', ideaEn: 'Cross-border student partnerships build a shared Europe.', color: 'ruby', x: 70, y: 53 },
    { id: 's16', name: 'Роман Г.', nameEn: 'Roman H.', org: 'УжУ • Кібербезпека', orgEn: 'UzhU • Cybersecurity', idea: 'Цифровий захист країни творять молоді інженери вже сьогодні.', ideaEn: 'Young engineers are already building the nation’s digital defense.', color: 'garnet', x: 35, y: 68 },
    { id: 's17', name: 'Юлія С.', nameEn: 'Yuliia S.', org: 'ЧНУ • Журналістика', orgEn: 'CHNU • Journalism', idea: 'Фактчекінг і чесна журналістика — імунітет суспільства.', ideaEn: 'Fact-checking and honest journalism are society’s immune system.', color: 'ruby', x: 65, y: 68 },
    { id: 's18', name: 'Андрій Б.', nameEn: 'Andrii B.', org: 'УжУ • Економіка', orgEn: 'UzhU • Economics', idea: 'Інвестиції приходять туди, де є сильні ідеї та прозорі правила.', ideaEn: 'Investment flows where strong ideas meet transparent rules.', color: 'gold', x: 49, y: 80 },
    { id: 's19', name: 'Дарина З.', nameEn: 'Daryna Z.', org: 'КНУ • Біотехнології', orgEn: 'KNU • Biotechnology', idea: 'Міждисциплінарність — там, де народжуються прориви XXI століття.', ideaEn: 'Interdisciplinarity is where the breakthroughs of the 21st century are born.', color: 'ruby', x: 41, y: 47 },
    { id: 's20', name: 'Лукаш М.', nameEn: 'Lukáš M.', org: 'Дебрецен • Угорщина', orgEn: 'Debrecen • Hungary', idea: 'Науковий діалог без кордонів робить наш регіон сильнішим.', ideaEn: 'Scientific dialogue without borders makes our entire region stronger.', color: 'garnet', x: 59, y: 47 }
  ];

  // Safe interior coordinates inside the pomegranate silhouette (x%, y%)
  const SEED_SLOTS = [
    [33, 56], [67, 56], [46, 37], [55, 37], [30, 62], [70, 62],
    [43, 47], [57, 47], [36, 71], [63, 71], [50, 81], [44, 80],
    [56, 80], [38, 43], [62, 43], [32, 68], [68, 68], [48, 65]
  ];

  function loadSeeds() {
    try {
      const raw = localStorage.getItem(SEEDS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (e) {}
    return DEFAULT_SEEDS.slice();
  }

  function saveSeeds(arr) {
    try { localStorage.setItem(SEEDS_STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
  }

  let selectedSeedId = 's1';

  function renderUnityWall() {
    const stage = document.getElementById('unitySeedsStage');
    const preview = document.getElementById('unitySeedPreview');
    const counter = document.getElementById('unitySeedCounter');
    if (!stage) return;

    const seeds = loadSeeds();
    if (counter) counter.textContent = `${seeds.length} / 150`;

    const colorMap = {
      ruby: '#seed-ruby',
      garnet: '#seed-garnet',
      gold: '#seed-gold'
    };

    stage.innerHTML = seeds.map((s, idx) => {
      const isSelected = s.id === selectedSeedId;
      const rot = ((idx * 37) % 50) - 25;
      return `
        <button
          type="button"
          onclick="GranumInnovations.selectSeed('${s.id}')"
          aria-label="${(s.name || '').replace(/"/g, '')}"
          style="left:${s.x}%; top:${s.y}%; transform: translate(-50%, -50%) rotate(${rot}deg) scale(${isSelected ? 1.28 : 1});"
          class="absolute w-6 h-7 sm:w-7 sm:h-8 transition-transform duration-200 cursor-pointer focus:outline-none ${isSelected ? 'z-30 drop-shadow-[0_0_12px_rgba(229,193,88,0.85)]' : 'z-10 hover:scale-125'}"
        >
          <svg class="w-full h-full"><use href="${colorMap[s.color] || '#seed-ruby'}"/></svg>
        </button>
      `;
    }).join('');

    const active = seeds.find(s => s.id === selectedSeedId) || seeds[0];
    if (preview && active) {
      const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
      const esc = (window.GranumDB && window.GranumDB.escapeHtml) || (str => String(str || '').replace(/</g, '&lt;'));
      const def = DEFAULT_SEEDS.find(d => d.id === active.id);
      const dispName = isEn ? (active.nameEn || (def && def.nameEn) || active.name) : active.name;
      const dispOrg = isEn ? (active.orgEn || (def && def.orgEn) || active.org) : active.org;
      const dispIdea = isEn ? (active.ideaEn || (def && def.ideaEn) || active.idea) : active.idea;
      preview.innerHTML = `
        <div class="text-[10px] font-mono uppercase tracking-[0.18em] text-granum-brassLight font-bold">${esc(dispName)} • ${esc(dispOrg)}</div>
        <p class="font-serif italic text-base sm:text-lg text-white mt-1.5 leading-snug">${isEn ? `“${esc(dispIdea)}”` : `«${esc(dispIdea)}»`}</p>
      `;
    }
  }

  function selectSeed(id) {
    selectedSeedId = id;
    renderUnityWall();
  }

  function handleAddUnitySeed(e) {
    e.preventDefault();
    const nameEl = document.getElementById('seedAuthorName');
    const orgEl = document.getElementById('seedAuthorOrg');
    const ideaEl = document.getElementById('seedAuthorIdea');
    if (!nameEl || !ideaEl) return;

    const name = nameEl.value.trim();
    const org = (orgEl && orgEl.value.trim()) || 'Учасник GRANUM';
    const idea = ideaEl.value.trim();
    if (!name || !idea) return;

    const seeds = loadSeeds();
    const slotIdx = (seeds.length - DEFAULT_SEEDS.length) % SEED_SLOTS.length;
    const [x, y] = SEED_SLOTS[Math.max(0, slotIdx)];
    const colors = ['ruby', 'gold', 'garnet'];
    const newSeed = {
      id: 'seed_' + Date.now(),
      name: name.slice(0, 32),
      org: org.slice(0, 38),
      idea: idea.slice(0, 110),
      color: colors[seeds.length % colors.length],
      x: x + ((seeds.length % 3) - 1) * 1.5,
      y: y + ((seeds.length % 2) ? 1.2 : -1.2),
      createdAt: new Date().toISOString()
    };

    seeds.push(newSeed);
    saveSeeds(seeds);
    selectedSeedId = newSeed.id;
    renderUnityWall();

    if (window.GranumCloud && window.GranumCloud.isCloudReady()) {
      window.GranumCloud.pushRecord('granum_unity_seeds', newSeed);
    }

    e.target.reset();
    const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
    if (typeof showToast === 'function') {
      showToast(isEn
        ? 'Your seed has been added to the “Seeds of Unity” canvas!'
        : 'Ваше зернятко додано на полотно «Зерна єдності»!');
    }
  }

  /* ==================== 2. INSTAGRAM STORIES 1080×1920 PNG GENERATOR ==================== */
  const STORY_SECTIONS = {
    'bios-vitae': { name: 'BIOS & VITAE', subUk: 'Біологія та медицина', subEn: 'Biology & Medicine', accent: '#10B981', bg1: '#064E3B', bg2: '#041E16' },
    'quantum-code': { name: 'QUANTUM & CODE', subUk: 'Фізика, математика та ІТ', subEn: 'Physics, Math & IT', accent: '#60A5FA', bg1: '#153263', bg2: '#071429' },
    'logos-cultura': { name: 'LOGOS & CULTURA', subUk: 'Гуманітарні науки', subEn: 'Humanities', accent: '#FB7185', bg1: '#7D172B', bg2: '#2D0711' },
    'civitas-ius': { name: 'CIVITAS & IUS', subUk: 'Право, політика й економіка', subEn: 'Law, Policy & Economics', accent: '#C084FC', bg1: '#4D184A', bg2: '#1E081D' },
    'terra-vox': { name: 'TERRA & VOX', subUk: 'Туризм і комунікації', subEn: 'Tourism & Communications', accent: '#2DD4BF', bg1: '#0C5C5C', bg2: '#042626' },
    'project-arena': { name: 'PROJECT ARENA', subUk: 'Фінал Школи стартапів УжУ', subEn: 'UzhU Startup School Finals', accent: '#FFE082', bg1: '#B88914', bg2: '#3D2B04' }
  };

  function setStoryRole(role) {
    const input = document.getElementById('storyRole');
    if (input) input.value = role;
    document.querySelectorAll('[data-story-role]').forEach(btn => {
      const active = btn.getAttribute('data-story-role') === role;
      btn.classList.toggle('is-selected', active);
      const dot = btn.querySelector('span:last-child');
      if (dot) {
        dot.classList.toggle('bg-granum-brassLight', active);
        dot.classList.toggle('bg-white/25', !active);
      }
    });
    updateStoryPreview();
  }

  function setStorySection(sectionKey) {
    const input = document.getElementById('storySection');
    if (input) input.value = sectionKey;
    document.querySelectorAll('[data-story-section]').forEach(btn => {
      btn.classList.toggle('is-selected', btn.getAttribute('data-story-section') === sectionKey);
    });
    updateStoryPreview();
  }

  function toggleEventPill(checkbox) {
    const label = checkbox.closest('.story-event-pill');
    if (label) {
      label.classList.toggle('is-checked', checkbox.checked);
      const dot = label.querySelector('.story-check-dot');
      if (dot) {
        dot.textContent = checkbox.checked ? '✓' : '';
        dot.classList.toggle('brass-gradient', checkbox.checked);
        dot.classList.toggle('bg-white/15', !checkbox.checked);
      }
    }
    updateStoryPreview();
  }

  function getStoryState() {
    const name = (document.getElementById('storyName')?.value || '').trim();
    const role = document.getElementById('storyRole')?.value || 'speaker';
    const sectionKey = document.getElementById('storySection')?.value || 'bios-vitae';
    const events = Array.from(document.querySelectorAll('input[name="storyEvent"]:checked')).map(el => el.value);
    const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
    return { name, role, sectionKey, events, isEn };
  }

  function updateStoryPreview() {
    const card = document.getElementById('storyLiveCard');
    if (!card) return;
    const st = getStoryState();
    const sec = STORY_SECTIONS[st.sectionKey] || STORY_SECTIONS['bios-vitae'];

    const roleMap = {
      speaker: st.isEn ? 'RESEARCH SPEAKER' : 'ДОПОВІДАЧ ФОРУМУ',
      listener: st.isEn ? 'FORUM LISTENER' : 'СЛУХАЧ ФОРУМУ',
      arena: st.isEn ? 'OXFORD DEBATER' : 'УЧАСНИК ДЕБАТІВ',
      international: st.isEn ? 'INTERNATIONAL DELEGATE' : 'МІЖНАРОДНИЙ УЧАСНИК'
    };

    const eventLabels = {
      debates: st.isEn ? 'Oxford Debates' : 'Оксфордські дебати',
      bograch: 'Bograch Night',
      gala: st.isEn ? '“GRANUM” Gala' : 'Гала-вечір «GRANUM»'
    };

    card.style.background = `linear-gradient(155deg, ${sec.bg1} 0%, ${sec.bg2} 58%, #070E0B 100%)`;

    const elRole = document.getElementById('storyPrevRole');
    const elName = document.getElementById('storyPrevName');
    const elSec = document.getElementById('storyPrevSection');
    const elSub = document.getElementById('storyPrevSub');
    const elEvents = document.getElementById('storyPrevEvents');

    if (elRole) elRole.textContent = roleMap[st.role] || roleMap.speaker;
    if (elName) elName.textContent = st.name || (st.isEn ? 'YOUR NAME' : 'ВАШЕ ІМ’Я');
    if (elSec) elSec.textContent = sec.name;
    if (elSub) elSub.textContent = st.isEn ? sec.subEn : sec.subUk;
    if (elEvents) {
      elEvents.innerHTML = st.events.length
        ? st.events.map(ev => `<span class="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[9px] font-mono text-white/90">${eventLabels[ev] || ev}</span>`).join('')
        : `<span class="text-[9px] font-mono text-white/45">${st.isEn ? '3 Days in Uzhhorod' : '3 дні в Ужгороді'}</span>`;
    }
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawJewelSeed(ctx, x, y, scale, rotDeg, colorStart, colorEnd) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rotDeg * Math.PI) / 180);
    ctx.scale(scale, scale);

    const g = ctx.createRadialGradient(-5, -8, 2, 0, 2, 26);
    g.addColorStop(0, colorStart);
    g.addColorStop(1, colorEnd);

    ctx.beginPath();
    ctx.moveTo(0, -22);
    ctx.bezierCurveTo(14, -14, 20, 4, 15, 16);
    ctx.bezierCurveTo(10, 25, -10, 25, -15, 16);
    ctx.bezierCurveTo(-20, 4, -14, -14, 0, -22);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();

    // Glossy specular highlight
    ctx.beginPath();
    ctx.ellipse(-5, -6, 3.2, 7, -0.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.fill();

    ctx.restore();
  }

  function downloadStoryPng() {
    const st = getStoryState();
    const sec = STORY_SECTIONS[st.sectionKey] || STORY_SECTIONS['bios-vitae'];
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    // Rich Background Gradient
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, sec.bg1);
    bg.addColorStop(0.55, sec.bg2);
    bg.addColorStop(1, '#070E0B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Subtle Brass Ambient Radial
    const glow = ctx.createRadialGradient(540, 620, 40, 540, 620, 680);
    glow.addColorStop(0, 'rgba(201,162,39,0.16)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1080, 1920);

    // Editorial Frame Border
    drawRoundedRect(ctx, 56, 56, 968, 1808, 64);
    ctx.strokeStyle = 'rgba(201, 162, 39, 0.45)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Scattered Glossy Pomegranate Seeds on corners
    drawJewelSeed(ctx, 150, 210, 1.5, -24, '#FF6B95', '#6B0F1A');
    drawJewelSeed(ctx, 930, 270, 1.35, 22, '#FFF2BF', '#B88E1A');
    drawJewelSeed(ctx, 910, 1560, 1.6, -18, '#FF6B95', '#6B0F1A');
    drawJewelSeed(ctx, 165, 1620, 1.25, 28, '#FFF2BF', '#B88E1A');

    ctx.textAlign = 'center';

    // Top Eyebrow
    ctx.fillStyle = '#E5C158';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.isEn ? 'APRIL 1–3, 2027  •  UZHHOROD  •  UZHU SSS' : '1–3 КВІТНЯ 2027  •  УЖГОРОД  •  СНТ УЖУ', 540, 210);

    // Main Brand Title
    ctx.fillStyle = '#FAF6F0';
    ctx.font = '800 108px "Unbounded", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('GRANUM', 540, 360);

    // Subtitle
    ctx.fillStyle = 'rgba(250,246,240,0.75)';
    ctx.font = 'italic 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(st.isEn ? 'Many Seeds of Truth — One Common Foundation' : 'Різні зерна істин — одна спільна основа', 540, 430);

    // Center Luxury Card
    drawRoundedRect(ctx, 110, 560, 860, 760, 52);
    ctx.fillStyle = 'rgba(7, 14, 11, 0.62)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(229, 193, 88, 0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Exclusive "ONE OF 150 SEEDS • 2027" editorial pill
    drawRoundedRect(ctx, 270, 625, 540, 64, 32);
    ctx.fillStyle = '#6B0F1A';
    ctx.fill();
    ctx.fillStyle = '#E5C158';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.isEn ? 'ONE OF 150 SEEDS • 2027' : 'ОДНЕ ІЗ 150 ЗЕРЕН • 2027', 540, 667);

    // Role
    const roleMap = {
      speaker: st.isEn ? 'RESEARCH SPEAKER' : 'ДОПОВІДАЧ ФОРУМУ',
      listener: st.isEn ? 'FORUM LISTENER' : 'СЛУХАЧ ФОРУМУ',
      arena: st.isEn ? 'OXFORD DEBATER' : 'УЧАСНИК ДЕБАТІВ',
      international: st.isEn ? 'INTERNATIONAL DELEGATE' : 'МІЖНАРОДНИЙ УЧАСНИК'
    };
    ctx.fillStyle = 'rgba(250,246,240,0.68)';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(roleMap[st.role] || roleMap.speaker, 540, 765);

    // Participant Name
    ctx.fillStyle = '#FAF6F0';
    ctx.font = '800 58px "Unbounded", "Plus Jakarta Sans", sans-serif';
    const displayName = (st.name || (st.isEn ? 'YOUR NAME' : 'УЧАСНИК ФОРУМУ')).toUpperCase().slice(0, 22);
    ctx.fillText(displayName, 540, 860);

    // Divider line
    ctx.strokeStyle = 'rgba(201,162,39,0.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(340, 920);
    ctx.lineTo(740, 920);
    ctx.stroke();

    // Section Label
    ctx.fillStyle = sec.accent;
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.isEn ? 'MY SECTION' : 'МІЙ НАПРЯМ', 540, 990);

    ctx.fillStyle = '#FAF6F0';
    ctx.font = '800 52px "Unbounded", "Plus Jakarta Sans", sans-serif';
    ctx.fillText(sec.name, 540, 1068);

    ctx.fillStyle = 'rgba(250,246,240,0.78)';
    ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.isEn ? sec.subEn : sec.subUk, 540, 1126);

    // Selected Events Strip
    const eventLabels = {
      debates: st.isEn ? 'Oxford Debates' : 'Оксфордські дебати',
      bograch: 'Bograch Night',
      gala: st.isEn ? '“GRANUM” Gala' : 'Гала-вечір «GRANUM»'
    };
    const evText = st.events.length
      ? st.events.map(ev => eventLabels[ev] || ev).join('  •  ')
      : (st.isEn ? 'Science  •  Leadership  •  Transcarpathia' : 'Наука  •  Лідерство  •  Закарпаття');
    ctx.fillStyle = '#E5C158';
    ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(evText, 540, 1245);

    // Footer Handle & CTA
    ctx.fillStyle = '#FAF6F0';
    ctx.font = '800 40px "Unbounded", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('@granum_uzh', 540, 1630);

    ctx.fillStyle = 'rgba(250,246,240,0.65)';
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.isEn ? 'International Student Science & Leadership Forum' : 'Міжнародний студентський науково-лідерський форум', 540, 1690);

    const link = document.createElement('a');
    link.download = `GRANUM-2027-Story-${st.sectionKey}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    if (typeof showToast === 'function') {
      showToast(st.isEn
        ? 'Instagram Story card (1080×1920 PNG) downloaded! Tag @granum_uzh.'
        : 'Картку для Instagram Stories (1080×1920 PNG) завантажено! Позначайте @granum_uzh.');
    }
  }

  /* ==================== 3. SPEAKER NOMINATION MODAL ==================== */
  function ensureSpeakerModal() {
    if (document.getElementById('speakerNominationModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'speakerNominationModal';
    wrap.className = 'fixed inset-0 z-50 hidden';
    wrap.innerHTML = `
      <div class="fixed inset-0 bg-[#04100C]/85 modal-backdrop" onclick="GranumInnovations.closeSpeakerModal()"></div>
      <div class="modal-sheet-container fixed inset-0 overflow-y-auto flex items-center justify-center p-4">
        <div class="modal-sheet relative bg-[#FAF6F0] text-[#1A0B0F] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border-2 border-[#C9A227]/60 my-8">
          <div class="flex items-start justify-between gap-4 mb-5">
            <div>
              <span class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#064E3B] font-bold">Програма GRANUM 2027</span>
              <h3 class="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#500E1E] mt-1">Запропонувати спікера</h3>
            </div>
            <button type="button" onclick="GranumInnovations.closeSpeakerModal()" class="p-2 rounded-full hover:bg-black/5 text-[#574449]">✕</button>
          </div>
          <form onsubmit="GranumInnovations.handleSpeakerSubmit(event)" class="space-y-3.5 text-xs">
            <div>
              <label class="block font-bold text-[#500E1E] mb-1">Ім’я та прізвище спікера *</label>
              <input id="spkName" required placeholder="Ім’я експерта або науковця" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD4C0] focus:outline-none focus:border-[#064E3B]">
            </div>
            <div>
              <label class="block font-bold text-[#500E1E] mb-1">Організація, посада або науковий ступінь *</label>
              <input id="spkRole" required placeholder="Університет, компанія, аналітичний центр" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD4C0] focus:outline-none focus:border-[#064E3B]">
            </div>
            <div>
              <label class="block font-bold text-[#500E1E] mb-1">Пропонована тема або напрям</label>
              <input id="spkTopic" placeholder="Наприклад: Science Lab, Civic Hub або Keynote" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD4C0] focus:outline-none focus:border-[#064E3B]">
            </div>
            <div>
              <label class="block font-bold text-[#500E1E] mb-1">Ваш контакт (Email або Telegram) *</label>
              <input id="spkContact" required placeholder="@username або email@domain.ua" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#DFD4C0] focus:outline-none focus:border-[#064E3B]">
            </div>
            <div class="pt-3 flex justify-end gap-2.5">
              <button type="button" onclick="GranumInnovations.closeSpeakerModal()" class="px-5 py-2.5 rounded-full border border-[#DFD4C0] font-semibold text-[#574449]">Скасувати</button>
              <button type="submit" class="px-6 py-2.5 rounded-full burgundy-gradient text-white font-bold uppercase tracking-wider">Надіслати пропозицію</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);
    if (window.GranumI18n && window.GranumI18n.getLang() === 'en') {
      window.GranumI18n.apply(wrap);
    }
  }

  function openSpeakerModal() {
    ensureSpeakerModal();
    const m = document.getElementById('speakerNominationModal');
    if (m) {
      m.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeSpeakerModal() {
    const m = document.getElementById('speakerNominationModal');
    if (m) {
      m.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }

  function handleSpeakerSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('spkName').value.trim();
    const role = document.getElementById('spkRole').value.trim();
    const topic = document.getElementById('spkTopic').value.trim();
    const contact = document.getElementById('spkContact').value.trim();

    if (window.GranumDB) {
      window.GranumDB.addFeedback({
        name: `Спікер: ${name}`,
        email: contact,
        rating: 5,
        bestBlock: topic || 'Пропозиція спікера',
        debateVote: 'shape-policy',
        suggestion: `${role}${topic ? ' • Тема: ' + topic : ''}`
      });
    }
    if (window.GranumCloud && window.GranumCloud.isCloudReady()) {
      window.GranumCloud.pushRecord('granum_speakers', {
        id: 'spk_' + Date.now(),
        name, role, topic, contact,
        createdAt: new Date().toISOString()
      });
    }

    closeSpeakerModal();
    e.target.reset();
    const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
    if (typeof showToast === 'function') {
      showToast(isEn
        ? 'Thank you! Your speaker nomination has been received by the committee.'
        : 'Дякуємо! Пропозицію спікера передано програмному комітету GRANUM.');
    }
  }

  /* ==================== 4. SILKY DESKTOP CARD GLARE (NO SHAKING!) ==================== */
  function initEditorialGlare() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    document.querySelectorAll('.bento-card-hover').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }, { passive: true });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderUnityWall();
    updateStoryPreview();
    initEditorialGlare();
  });

  window.GranumInnovations = {
    renderUnityWall,
    selectSeed,
    handleAddUnitySeed,
    setStoryRole,
    setStorySection,
    toggleEventPill,
    updateStoryPreview,
    downloadStoryPng,
    openSpeakerModal,
    closeSpeakerModal,
    handleSpeakerSubmit
  };
})();

/* ============================================================================
   GRANUM DB & ROLE-BASED AUTH ENGINE (СНТ УжУ)
   Client-side persistent store (localStorage) + Cloud Webhook Sync (Excel/Sheets)
   ============================================================================ */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'granum_uzhnu_db_v3';
  const SESSION_KEY = 'granum_uzhnu_session_v3';

  const LABELS = {
    sections: {
      'bios-vitae': '1. BIOS / VITAE (Природничо-медична)',
      'quantum-code': '2. QUANTUM / CODE (Фізмат, ІТ та інженерія)',
      'logos-cultura': '3. LOGOS / CULTURA (Гуманітарна)',
      'civitas-ius': '4. CIVITAS / IUS (Право, політика й економіка)',
      'terra-vox': '5. TERRA / VOX (Туризм, комунікації та медіа)',
      'project-arena': 'PROJECT ARENA (Пітчинг стартапів і проєктів)'
    },
    sectionShort: {
      'bios-vitae': 'BIOS / VITAE',
      'quantum-code': 'QUANTUM / CODE',
      'logos-cultura': 'LOGOS / CULTURA',
      'civitas-ius': 'CIVITAS / IUS',
      'terra-vox': 'TERRA / VOX',
      'project-arena': 'PROJECT ARENA'
    },
    tracks: {
      'science-lab': 'Трек 1: Science Lab (Наука)',
      'civic-hub': 'Трек 2: Civic & Leadership Hub (Лідерство)'
    },
    excursions: {
      'legends': '«Легенди старого Ужгорода» (Замок + Скансен)',
      'fortress': '«Фортеця та карпатський крафт» (Невицький замок)',
      'university': '«Таємниці університету та міста» (Ботсад + Ґалаґов)'
    },
    roleTypes: {
      'speaker': 'Доповідач (тези + виступ)',
      'pitch': 'Учасник проєкту / Пітчинг',
      'listener': 'Слухач / Нетворкінг'
    },
    participantStatus: {
      'pending': 'На перевірці',
      'approved': 'Підтверджено',
      'rejected': 'Потребує доопрацювання'
    },
    partnerTiers: {
      'general': 'Генеральний партнер',
      'section': 'Партнер секції / треку',
      'gastro': 'Гастро / Бартер-партнер',
      'institutional': 'Інституційний / Грантовий партнер'
    },
    partnerStatus: {
      'new': 'Нова заявка',
      'negotiating': 'Переговори',
      'confirmed': 'Підтверджено'
    },
    debateVotes: {
      'beyond-politics': 'Наука має бути поза політикою',
      'shape-policy': 'Наука зобов\'язана формувати політичний порядок денний'
    }
  };

  /* Deterministic non-WebCrypto hash (safe on file:// and http://) */
  function hashPassword(pwd) {
    const str = 'granum2026::' + String(pwd || '');
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'gh_' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  /* XSS-safe HTML escaping */
  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeBadgeCode(num) {
    return 'GRN-2027-' + String(num).padStart(4, '0');
  }

  function buildSeedData() {
    const now = new Date();
    const iso = (hoursAgo) => new Date(now.getTime() - hoursAgo * 3600000).toISOString();

    return {
      version: 3,
      seq: 100,
      demoPurgedV4: true,
      demoPartnersPurgedV6: true,
      admins: [
        {
          id: 'adm_1',
          name: 'Оргкомітет СНТ УжУ',
          email: 'admin@granum.uzhnu.ua',
          position: 'Голова оргкомітету GRANUM',
          passwordHash: hashPassword('admin2026')
        }
      ],
      participants: [],
      partners: [],
      feedback: [
        {
          id: 'fb_301',
          name: 'Софія Мельник',
          email: 'sofia.melnyk@uzhnu.edu.ua',
          rating: 5,
          bestBlock: 'Трек 1: Science Lab + Гала-вечір у Філармонії',
          debateVote: 'shape-policy',
          suggestion: 'Додати більше практичних прикладів оформлення статей у Scopus для медиків.',
          createdAt: iso(12)
        },
        {
          id: 'fb_302',
          name: 'Данило Ковач',
          email: 'danylo.kovach@uzhnu.edu.ua',
          rating: 5,
          bestBlock: 'Секція QUANTUM & CODE + Bograch Night',
          debateVote: 'beyond-politics',
          suggestion: 'Ідея «Битви казанів» між секціями — просто топ!',
          createdAt: iso(9)
        },
        {
          id: 'fb_303',
          name: 'Катерина Варга',
          email: 'k.varga@uzhnu.edu.ua',
          rating: 5,
          bestBlock: 'Трек 2: Civic Hub + PROJECT ARENA',
          debateVote: 'shape-policy',
          suggestion: 'Було б супер мати менторську сесію з грантрайтингу перед самим пітчингом.',
          createdAt: iso(6)
        },
        {
          id: 'fb_304',
          name: 'Анна Білей',
          email: 'anna.biley@ucu.edu.ua',
          rating: 4,
          bestBlock: 'Екскурсія «Таємниці університету та міста»',
          debateVote: 'shape-policy',
          suggestion: 'Обов\'язково залиште вегетаріанську опцію на Бограч-вечорі.',
          createdAt: iso(2)
        }
      ],
      webhook: {
        url: '',
        enabled: false,
        lastSync: null,
        logs: []
      }
    };
  }

  /* Керовані адміністратори з assets/granum-config.js → GranumConfig.admins.
     Якщо список непорожній, він повністю замінює стартового адміна. */
  function applyConfigAdmins(db) {
    const cfg = (global.GranumConfig && global.GranumConfig.admins) || [];
    if (!cfg.length) return db;
    db.admins = cfg
      .filter(a => a && a.email && a.password)
      .map((a, i) => ({
        id: 'adm_cfg_' + (i + 1),
        name: a.name || 'Оргкомітет СНТ УжУ',
        email: String(a.email).trim().toLowerCase(),
        position: a.position || 'Член оргкомітету GRANUM',
        passwordHash: hashPassword(a.password)
      }));
    return db;
  }

  function purgeDemoParticipants(db) {
    if (!db || db.demoPurgedV4) return false;
    const before = Array.isArray(db.participants) ? db.participants.length : 0;
    db.participants = (db.participants || []).filter(u => !/^usr_10[1-9]$/.test(String(u && u.id || '')));
    db.demoPurgedV4 = true;
    return before !== db.participants.length;
  }

  function purgeDemoPartners(db) {
    if (!db || db.demoPartnersPurgedV6) return false;
    const before = Array.isArray(db.partners) ? db.partners.length : 0;
    db.partners = (db.partners || []).filter(p => !/^prt_20[1-4]$/.test(String(p && p.id || '')));
    db.demoPartnersPurgedV6 = true;
    return before !== db.partners.length;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = applyConfigAdmins(buildSeedData());
        save(seeded);
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 3) {
        const seeded = applyConfigAdmins(buildSeedData());
        save(seeded);
        return seeded;
      }
      const changedParticipants = purgeDemoParticipants(parsed);
      const changedPartners = purgeDemoPartners(parsed);
      const result = applyConfigAdmins(parsed);
      if (changedParticipants || changedPartners) save(result);
      return result;
    } catch (err) {
      return applyConfigAdmins(buildSeedData());
    }
  }

  function save(db) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch (err) {
      console.warn('GranumDB save error:', err);
    }
  }

  function resetDemo() {
    const seeded = buildSeedData();
    save(seeded);
    logout();
    return seeded;
  }

  /* ================= CLOUD WEBHOOK SYNC (Google Sheets / Excel Online) ================= */
  async function syncToWebhook(sheetName, payload) {
    const db = load();
    if (!db.webhook || !db.webhook.enabled || !db.webhook.url) return false;
    const entry = {
      time: new Date().toISOString(),
      sheet: sheetName,
      status: 'sent'
    };
    try {
      await fetch(db.webhook.url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheet: sheetName, timestamp: entry.time, data: payload })
      });
      db.webhook.lastSync = entry.time;
      db.webhook.logs = [entry, ...(db.webhook.logs || [])].slice(0, 15);
      save(db);
      return true;
    } catch (err) {
      entry.status = 'error';
      db.webhook.logs = [entry, ...(db.webhook.logs || [])].slice(0, 15);
      save(db);
      return false;
    }
  }

  function saveWebhookConfig(url, enabled) {
    const db = load();
    db.webhook = {
      ...(db.webhook || {}),
      url: String(url || '').trim(),
      enabled: Boolean(enabled)
    };
    save(db);
    return db.webhook;
  }

  /* ================= AUTH & SESSIONS ================= */
  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function setSession(role, id) {
    const sess = { role, id, loginAt: new Date().toISOString() };
    localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    return sess;
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
  }

  function getCurrentUser() {
    const sess = getSession();
    if (!sess) return null;
    const db = load();
    if (sess.role === 'admin') {
      const a = db.admins.find(x => x.id === sess.id);
      return a ? { role: 'admin', data: a } : null;
    }
    if (sess.role === 'partner') {
      const p = db.partners.find(x => x.id === sess.id);
      return p ? { role: 'partner', data: p } : null;
    }
    if (sess.role === 'participant') {
      const u = db.participants.find(x => x.id === sess.id);
      return u ? { role: 'participant', data: u } : null;
    }
    return null;
  }

  const ADMIN_INVITE_HASH = hashPassword('GRANUM-SNT-2026');

  function isEmailTaken(db, cleanEmail) {
    return (
      db.admins.some(a => a.email.toLowerCase() === cleanEmail) ||
      db.partners.some(p => p.email.toLowerCase() === cleanEmail) ||
      db.participants.some(u => u.email.toLowerCase() === cleanEmail)
    );
  }

  function login(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const rawPwd = String(password || '');
    const pwdHash = hashPassword(rawPwd);
    const trimmedPwdHash = hashPassword(rawPwd.trim());
    const matchesPassword = (hash) => hash === pwdHash || hash === trimmedPwdHash;
    const db = load();

    const admin = db.admins.find(a => a.email.toLowerCase() === cleanEmail && matchesPassword(a.passwordHash));
    if (admin) {
      setSession('admin', admin.id);
      return { ok: true, role: 'admin', user: admin };
    }

    const partner = db.partners.find(p => p.email.toLowerCase() === cleanEmail && matchesPassword(p.passwordHash));
    if (partner) {
      setSession('partner', partner.id);
      return { ok: true, role: 'partner', user: partner };
    }

    const participant = db.participants.find(u => u.email.toLowerCase() === cleanEmail && matchesPassword(u.passwordHash));
    if (participant) {
      setSession('participant', participant.id);
      return { ok: true, role: 'participant', user: participant };
    }

    return { ok: false, error: 'Невірний email або пароль. Перевірте введені дані або пройдіть реєстрацію.' };
  }

  function registerAdmin(form) {
    const db = load();
    const cleanEmail = String(form.email || '').trim().toLowerCase();
    const invite = String(form.inviteCode || '').trim().toUpperCase();

    if (hashPassword(invite) !== ADMIN_INVITE_HASH) {
      return { ok: false, error: 'Невірний секретний код доступу оргкомітету СНТ УжУ.' };
    }
    if (!cleanEmail || !form.name) {
      return { ok: false, error: 'Заповніть ім\'я та email.' };
    }
    if (String(form.password || '').length < 6) {
      return { ok: false, error: 'Пароль адміністратора має містити щонайменше 6 символів.' };
    }
    if (isEmailTaken(db, cleanEmail)) {
      return { ok: false, error: 'Акаунт із таким email вже існує. Скористайтесь формою входу.' };
    }

    const record = {
      id: 'adm_' + Date.now(),
      name: String(form.name || '').trim(),
      position: String(form.position || 'Член оргкомітету СНТ УжУ').trim(),
      email: cleanEmail,
      passwordHash: hashPassword(form.password),
      createdAt: new Date().toISOString()
    };

    db.admins.push(record);
    save(db);
    setSession('admin', record.id);
    return { ok: true, record };
  }

  /* ================= CRUD: PARTICIPANTS ================= */
  function registerParticipant(form) {
    const db = load();
    const cleanEmail = String(form.email || '').trim().toLowerCase();
    if (isEmailTaken(db, cleanEmail)) {
      return { ok: false, error: 'Акаунт із таким email вже зареєстрований. Увійдіть за email та паролем.' };
    }

    db.seq = (db.seq || 108) + 1;
    const record = {
      id: 'usr_' + Date.now(),
      badgeCode: makeBadgeCode(db.seq),
      name: String(form.name || '').trim(),
      email: cleanEmail,
      phone: String(form.phone || '').trim(),
      passwordHash: hashPassword(form.password || 'granum2026'),
      university: String(form.university || '').trim(),
      roleType: form.roleType || 'speaker',
      track: form.track || 'science-lab',
      section: form.section || 'bios-vitae',
      topic: String(form.topic || '').trim(),
      excursion: form.excursion || 'legends',
      bograch: form.bograch !== false,
      dietary: String(form.dietary || 'Без обмежень').trim(),
      consentHR: Boolean(form.consentHR),
      status: 'pending',
      checkedIn: false,
      merchIssued: false,
      checklist: { theses: Boolean(form.topic), dresscode: false, bograch: form.bograch !== false, hotel: false },
      createdAt: new Date().toISOString()
    };

    db.participants.unshift(record);
    save(db);
    setSession('participant', record.id);
    syncToWebhook('Учасники', record);
    if (global.GranumCloud && global.GranumCloud.isCloudReady()) {
      global.GranumCloud.pushRecord('granum_participants', record);
    }
    return { ok: true, record };
  }

  function updateParticipant(id, patch) {
    const db = load();
    const idx = db.participants.findIndex(u => u.id === id);
    if (idx === -1) return null;
    db.participants[idx] = { ...db.participants[idx], ...patch };
    save(db);
    if (global.GranumCloud && global.GranumCloud.isCloudReady()) {
      global.GranumCloud.pushRecord('granum_participants', db.participants[idx]);
    }
    return db.participants[idx];
  }

  function deleteParticipant(id) {
    const db = load();
    db.participants = db.participants.filter(u => u.id !== id);
    save(db);
  }

  /* ================= CRUD: PARTNERS ================= */
  function registerPartner(form) {
    const db = load();
    const cleanEmail = String(form.email || '').trim().toLowerCase();
    if (isEmailTaken(db, cleanEmail)) {
      return { ok: false, error: 'Акаунт із таким email вже зареєстрований. Увійдіть за email та паролем.' };
    }

    const record = {
      id: 'prt_' + Date.now(),
      orgName: String(form.orgName || '').trim(),
      contactName: String(form.contactName || '').trim(),
      email: cleanEmail,
      phone: String(form.phone || '').trim(),
      passwordHash: hashPassword(form.password || 'partner2026'),
      tier: form.tier || 'section',
      targetSection: form.targetSection || 'all',
      interests: Array.isArray(form.interests) ? form.interests : [],
      workshopTopic: String(form.workshopTopic || '').trim(),
      juryMember: String(form.juryMember || '').trim(),
      prizeName: String(form.prizeName || '').trim(),
      brandAssetsUrl: String(form.brandAssetsUrl || '').trim(),
      status: 'new',
      createdAt: new Date().toISOString()
    };

    db.partners.unshift(record);
    save(db);
    setSession('partner', record.id);
    syncToWebhook('Партнери', record);
    if (global.GranumCloud && global.GranumCloud.isCloudReady()) {
      global.GranumCloud.pushRecord('granum_partners', record);
    }
    return { ok: true, record };
  }

  function updatePartner(id, patch) {
    const db = load();
    const idx = db.partners.findIndex(p => p.id === id);
    if (idx === -1) return null;
    db.partners[idx] = { ...db.partners[idx], ...patch };
    save(db);
    syncToWebhook('Партнери_Оновлення', db.partners[idx]);
    if (global.GranumCloud && global.GranumCloud.isCloudReady()) {
      global.GranumCloud.pushRecord('granum_partners', db.partners[idx]);
    }
    return db.partners[idx];
  }

  function deletePartner(id) {
    const db = load();
    db.partners = db.partners.filter(p => p.id !== id);
    save(db);
  }

  /* ================= CRUD: FEEDBACK & DEBATE POLL ================= */
  function addFeedback(form) {
    const db = load();
    const record = {
      id: 'fb_' + Date.now(),
      name: String(form.name || 'Анонімний учасник').trim(),
      email: String(form.email || '').trim(),
      rating: Number(form.rating || 5),
      bestBlock: String(form.bestBlock || '').trim(),
      debateVote: form.debateVote || 'shape-policy',
      suggestion: String(form.suggestion || '').trim(),
      createdAt: new Date().toISOString()
    };
    db.feedback.unshift(record);
    save(db);
    syncToWebhook('Анкетування_Відгуки', record);
    return record;
  }

  function deleteFeedback(id) {
    const db = load();
    db.feedback = db.feedback.filter(f => f.id !== id);
    save(db);
  }

  /* ================= IMPORT PARTICIPANTS FROM EXCEL ================= */
  function importParticipants(rows) {
    const db = load();
    let added = 0;
    rows.forEach(r => {
      const email = String(r.email || r.Email || '').trim().toLowerCase();
      const name = String(r.name || r['ПІБ'] || r['Ім\'я'] || '').trim();
      if (!name) return;
      if (email && db.participants.some(u => u.email.toLowerCase() === email)) return;

      db.seq = (db.seq || 108) + 1;
      db.participants.unshift({
        id: 'usr_' + Date.now() + '_' + added,
        badgeCode: r['Бейдж'] || makeBadgeCode(db.seq),
        name,
        email: email || `guest${db.seq}@granum.uzhnu.ua`,
        phone: String(r.phone || r['Телефон / Telegram'] || ''),
        passwordHash: hashPassword('granum2026'),
        university: String(r.university || r['ЗВО / Факультет'] || 'УжУ'),
        roleType: 'speaker',
        track: String(r['Трек Дня 1'] || '').includes('Civic') ? 'civic-hub' : 'science-lab',
        section: detectSectionKey(r.section || r['Секція Дня 2'] || ''),
        topic: String(r.topic || r['Тема доповіді / проєкту'] || ''),
        excursion: detectExcursionKey(r['Екскурсія Дня 3'] || ''),
        bograch: String(r['Bograch Night'] || 'Так').toLowerCase() !== 'ні',
        dietary: String(r['Харчування'] || 'Без обмежень'),
        consentHR: String(r['HR-згода'] || 'Так').toLowerCase() !== 'ні',
        status: 'approved',
        checkedIn: false,
        merchIssued: false,
        checklist: { theses: true, dresscode: false, bograch: true, hotel: false },
        createdAt: new Date().toISOString()
      });
      added++;
    });
    save(db);
    return added;
  }

  function detectSectionKey(str) {
    const s = String(str).toLowerCase();
    if (s.includes('quantum')) return 'quantum-code';
    if (s.includes('logos')) return 'logos-cultura';
    if (s.includes('civitas')) return 'civitas-ius';
    if (s.includes('terra') || s.includes('vox')) return 'terra-vox';
    if (s.includes('project') || s.includes('arena')) return 'project-arena';
    return 'bios-vitae';
  }

  function detectExcursionKey(str) {
    const s = String(str).toLowerCase();
    if (s.includes('фортец') || s.includes('невиц')) return 'fortress';
    if (s.includes('ботсад') || s.includes('таємниц')) return 'university';
    return 'legends';
  }

  /* ================= ANALYTICS ================= */
  function getStats() {
    const db = load();
    const participants = db.participants;
    const partners = db.partners;
    const feedback = db.feedback;

    const bySection = {};
    Object.keys(LABELS.sections).forEach(k => bySection[k] = 0);
    participants.forEach(u => { bySection[u.section] = (bySection[u.section] || 0) + 1; });

    const byExcursion = { legends: 0, fortress: 0, university: 0 };
    participants.forEach(u => { byExcursion[u.excursion] = (byExcursion[u.excursion] || 0) + 1; });

    const byTrack = { 'science-lab': 0, 'civic-hub': 0 };
    participants.forEach(u => { byTrack[u.track] = (byTrack[u.track] || 0) + 1; });

    const debate = { 'beyond-politics': 0, 'shape-policy': 0 };
    feedback.forEach(f => { debate[f.debateVote] = (debate[f.debateVote] || 0) + 1; });

    const avgRating = feedback.length
      ? (feedback.reduce((acc, f) => acc + Number(f.rating || 5), 0) / feedback.length).toFixed(1)
      : '5.0';

    return {
      totalParticipants: participants.length,
      approvedParticipants: participants.filter(u => u.status === 'approved').length,
      pendingParticipants: participants.filter(u => u.status === 'pending').length,
      checkedInCount: participants.filter(u => u.checkedIn).length,
      merchIssuedCount: participants.filter(u => u.merchIssued).length,
      bograchCount: participants.filter(u => u.bograch).length,
      hrConsentedCount: participants.filter(u => u.consentHR).length,
      totalPartners: partners.length,
      confirmedPartners: partners.filter(p => p.status === 'confirmed').length,
      totalFeedback: feedback.length,
      avgRating,
      bySection,
      byExcursion,
      byTrack,
      debate
    };
  }

  global.GranumDB = {
    LABELS,
    escapeHtml,
    load,
    save,
    loadDB: load,
    saveDB: save,
    resetDemo,
    getSession,
    getCurrentUser,
    login,
    registerAdmin,
    logout,
    registerParticipant,
    updateParticipant,
    deleteParticipant,
    registerPartner,
    updatePartner,
    deletePartner,
    addFeedback,
    deleteFeedback,
    importParticipants,
    saveWebhookConfig,
    syncToWebhook,
    getStats
  };
})(window);

/* ============================================================================
   GRANUM EXCEL (.XLSX) & GOOGLE SHEETS ENGINE (СНТ УжУ)
   Powered by SheetJS (XLSX) with automatic UTF-8 BOM CSV offline fallback
   ============================================================================ */

(function (global) {
  'use strict';

  function todayStamp() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  function formatDateUk(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleString('uk-UA', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
      });
    } catch (e) {
      return iso;
    }
  }

  function buildParticipantRows(participants) {
    const L = global.GranumDB.LABELS;
    return participants.map(u => ({
      'Бейдж': u.badgeCode,
      'ПІБ': u.name,
      'Email': u.email,
      'Телефон / Telegram': u.phone,
      'ЗВО / Факультет': u.university,
      'Формат участі': L.roleTypes[u.roleType] || u.roleType,
      'Трек Дня 1': L.tracks[u.track] || u.track,
      'Секція Дня 2': L.sections[u.section] || u.section,
      'Тема доповіді / проєкту': u.topic || '—',
      'Екскурсія Дня 3': L.excursions[u.excursion] || u.excursion,
      'Bograch Night': u.bograch ? 'Так' : 'Ні',
      'Харчування': u.dietary || 'Без обмежень',
      'HR-згода': u.consentHR ? 'Так' : 'Ні',
      'Статус заявки': L.participantStatus[u.status] || u.status,
      'Check-in': u.checkedIn ? 'Так' : 'Ні',
      'Мерч видано': u.merchIssued ? 'Так' : 'Ні',
      'Дата реєстрації': formatDateUk(u.createdAt)
    }));
  }

  function buildPartnerRows(partners) {
    const L = global.GranumDB.LABELS;
    return partners.map(p => ({
      'Компанія / Фонд': p.orgName,
      'Контактна особа': p.contactName,
      'Email': p.email,
      'Телефон / Telegram': p.phone,
      'Пакет партнерства': L.partnerTiers[p.tier] || p.tier,
      'Профільна секція': p.targetSection === 'all' ? 'Усі секції' : (L.sections[p.targetSection] || p.targetSection),
      'Інтереси / Інтеграції': (p.interests || []).join('; '),
      'Тема воркшопу': p.workshopTopic || '—',
      'Представник у журі': p.juryMember || '—',
      'Спецномінація Awards': p.prizeName || '—',
      'Статус': L.partnerStatus[p.status] || p.status,
      'Дата заявки': formatDateUk(p.createdAt)
    }));
  }

  function buildFeedbackRows(feedback) {
    const L = global.GranumDB.LABELS;
    return feedback.map(f => ({
      'Учасник': f.name,
      'Email': f.email || '—',
      'Оцінка (1-5)': f.rating,
      'Найцінніший блок': f.bestBlock || '—',
      'Голос в Оксфордських дебатах': L.debateVotes[f.debateVote] || f.debateVote,
      'Пропозиції / Відгук': f.suggestion || '—',
      'Дата': formatDateUk(f.createdAt)
    }));
  }

  function buildLogisticsRows(db, stats) {
    const L = global.GranumDB.LABELS;
    return [
      { 'Блок логістики': 'Екскурсія 1 (Піший)', 'Назва': L.excursions.legends, 'Кількість учасників': stats.byExcursion.legends },
      { 'Блок логістики': 'Екскурсія 2 (Автобус)', 'Назва': L.excursions.fortress, 'Кількість учасників': stats.byExcursion.fortress },
      { 'Блок логістики': 'Екскурсія 3 (Ботсад)', 'Назва': L.excursions.university, 'Кількість учасників': stats.byExcursion.university },
      { 'Блок логістики': 'Bograch Night (Боздоський парк)', 'Назва': 'Учасників на бограч', 'Кількість учасників': stats.bograchCount },
      { 'Блок логістики': 'Мерч-паки (Шопер + Блокнот + Пін)', 'Назва': 'Вже видано', 'Кількість учасників': stats.merchIssuedCount },
      { 'Блок логістики': 'Реєстрація (Check-in)', 'Назва': 'Присутні на локації', 'Кількість учасників': stats.checkedInCount }
    ];
  }

  function buildSummaryRows(stats) {
    const L = global.GranumDB.LABELS;
    return [
      { 'Показник': 'Усього зареєстровано учасників', 'Значення': stats.totalParticipants },
      { 'Показник': 'Цільовий масштаб форуму', 'Значення': 'До 150 відібраних учасників (1–3 квітня 2027)' },
      { 'Показник': 'Підтверджені заявки', 'Значення': stats.approvedParticipants },
      { 'Показник': 'Очікують перевірки', 'Значення': stats.pendingParticipants },
      { 'Показник': 'Трек 1: Science Lab', 'Значення': stats.byTrack['science-lab'] },
      { 'Показник': 'Трек 2: Civic & Leadership Hub', 'Значення': stats.byTrack['civic-hub'] },
      { 'Показник': L.sections['bios-vitae'], 'Значення': stats.bySection['bios-vitae'] },
      { 'Показник': L.sections['quantum-code'], 'Значення': stats.bySection['quantum-code'] },
      { 'Показник': L.sections['logos-cultura'], 'Значення': stats.bySection['logos-cultura'] },
      { 'Показник': L.sections['civitas-ius'], 'Значення': stats.bySection['civitas-ius'] },
      { 'Показник': L.sections['terra-vox'], 'Значення': stats.bySection['terra-vox'] },
      { 'Показник': L.sections['project-arena'], 'Значення': stats.bySection['project-arena'] },
      { 'Показник': 'Усього партнерів / спонсорів', 'Значення': stats.totalPartners },
      { 'Показник': 'Підтверджених партнерів', 'Значення': stats.confirmedPartners },
      { 'Показник': 'Учасників у HR-базі (зі згодою)', 'Значення': stats.hrConsentedCount },
      { 'Показник': 'Середня оцінка анкет (1-5)', 'Значення': stats.avgRating }
    ];
  }

  function autoFitColumns(rows) {
    if (!rows || !rows.length) return [];
    const keys = Object.keys(rows[0]);
    return keys.map(k => {
      const maxLen = Math.max(
        k.length,
        ...rows.map(r => String(r[k] == null ? '' : r[k]).length)
      );
      return { wch: Math.min(Math.max(maxLen + 3, 12), 48) };
    });
  }

  function makeSheet(rows) {
    const safeRows = rows.length ? rows : [{ 'Інформація': 'Немає записів' }];
    const ws = global.XLSX.utils.json_to_sheet(safeRows);
    ws['!cols'] = autoFitColumns(safeRows);
    return ws;
  }

  /* Native UTF-8 BOM CSV fallback (works even offline without CDN) */
  function downloadCsv(rows, filename) {
    const safeRows = rows.length ? rows : [{ 'Інформація': 'Немає записів' }];
    const headers = Object.keys(safeRows[0]);
    const escapeCell = (v) => {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return `"${s}"`;
    };
    const lines = [
      headers.map(escapeCell).join(';'),
      ...safeRows.map(r => headers.map(h => escapeCell(r[h])).join(';'))
    ];
    const bom = '\uFEFF';
    const blob = new Blob([bom + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename.replace(/\.xlsx$/i, '.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function exportFullWorkbook() {
    const db = global.GranumDB.load();
    const stats = global.GranumDB.getStats();
    const filename = `GRANUM_2026_Full_Database_${todayStamp()}.xlsx`;

    if (typeof global.XLSX === 'undefined') {
      downloadCsv(buildParticipantRows(db.participants), filename);
      if (global.showToast) global.showToast('Офлайн-режим: завантажено CSV-файл для Excel (UTF-8).');
      return;
    }

    const wb = global.XLSX.utils.book_new();
    global.XLSX.utils.book_append_sheet(wb, makeSheet(buildParticipantRows(db.participants)), 'Учасники');
    global.XLSX.utils.book_append_sheet(wb, makeSheet(buildPartnerRows(db.partners)), 'Партнери');
    global.XLSX.utils.book_append_sheet(wb, makeSheet(buildFeedbackRows(db.feedback)), 'Анкетування_Відгуки');
    global.XLSX.utils.book_append_sheet(wb, makeSheet(buildLogisticsRows(db, stats)), 'Екскурсії_та_Бограч');
    global.XLSX.utils.book_append_sheet(wb, makeSheet(buildSummaryRows(stats)), 'Зведена_Статистика');

    global.XLSX.writeFile(wb, filename);
    if (global.showToast) global.showToast(`Експортовано Excel (5 аркушів): ${filename}`);
  }

  function exportParticipantsExcel(onlyHRConsented) {
    const db = global.GranumDB.load();
    const list = onlyHRConsented
      ? db.participants.filter(u => u.consentHR)
      : db.participants;
    const rows = buildParticipantRows(list);
    const filename = onlyHRConsented
      ? `GRANUM_2026_HR_Talent_Pool_${todayStamp()}.xlsx`
      : `GRANUM_2026_Participants_${todayStamp()}.xlsx`;

    if (typeof global.XLSX === 'undefined') {
      downloadCsv(rows, filename);
      if (global.showToast) global.showToast('Завантажено CSV-таблицю учасників для Excel.');
      return;
    }

    const wb = global.XLSX.utils.book_new();
    global.XLSX.utils.book_append_sheet(wb, makeSheet(rows), onlyHRConsented ? 'HR_База_Талантів' : 'Учасники');
    global.XLSX.writeFile(wb, filename);
    if (global.showToast) global.showToast(`Збережено Excel: ${filename}`);
  }

  function exportPartnersExcel() {
    const db = global.GranumDB.load();
    const rows = buildPartnerRows(db.partners);
    const filename = `GRANUM_2026_Partners_${todayStamp()}.xlsx`;

    if (typeof global.XLSX === 'undefined') {
      downloadCsv(rows, filename);
      return;
    }

    const wb = global.XLSX.utils.book_new();
    global.XLSX.utils.book_append_sheet(wb, makeSheet(rows), 'Партнери');
    global.XLSX.writeFile(wb, filename);
    if (global.showToast) global.showToast(`Збережено Excel: ${filename}`);
  }

  function exportFeedbackExcel() {
    const db = global.GranumDB.load();
    const rows = buildFeedbackRows(db.feedback);
    const filename = `GRANUM_2026_Feedback_Debates_${todayStamp()}.xlsx`;

    if (typeof global.XLSX === 'undefined') {
      downloadCsv(rows, filename);
      return;
    }

    const wb = global.XLSX.utils.book_new();
    global.XLSX.utils.book_append_sheet(wb, makeSheet(rows), 'Анкетування');
    global.XLSX.writeFile(wb, filename);
    if (global.showToast) global.showToast(`Збережено Excel: ${filename}`);
  }

  function exportParticipantsCsv() {
    const db = global.GranumDB.load();
    downloadCsv(buildParticipantRows(db.participants), `GRANUM_2026_Participants_${todayStamp()}.csv`);
    if (global.showToast) global.showToast('Збережено CSV (UTF-8 BOM) — коректно відкриється в Excel!');
  }

  function importParticipantsFromFile(file, callback) {
    if (!file) return;
    if (typeof global.XLSX === 'undefined') {
      if (global.showToast) global.showToast('Для імпорту .xlsx потрібне підключення бібліотеки SheetJS (інтернет).');
      return;
    }
    const reader = new FileReader();
    reader.onload = function (e) {
      try {
        const data = new Uint8Array(e.target.result);
        const wb = global.XLSX.read(data, { type: 'array' });
        const firstSheet = wb.Sheets[wb.SheetNames[0]];
        const rows = global.XLSX.utils.sheet_to_json(firstSheet);
        const added = global.GranumDB.importParticipants(rows);
        if (callback) callback(added);
        if (global.showToast) global.showToast(`Імпортовано нових учасників з Excel: ${added}`);
      } catch (err) {
        if (global.showToast) global.showToast('Помилка читання Excel-файлу. Перевірте формат таблиці.');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  /* Ready-to-use Google Apps Script to connect live site forms -> Google Sheets / Excel */
  const GOOGLE_APPS_SCRIPT_CODE = `// Вставте цей код у Google Таблиці: Розширення → Apps Script → Розгорнути як Веб-додаток (Усі)
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var body = JSON.parse(e.postData.contents);
  var sheetName = body.sheet || 'Учасники';
  var sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);
  var data = body.data || {};
  var keys = Object.keys(data);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp'].concat(keys));
  }
  var row = [body.timestamp || new Date().toISOString()].concat(
    keys.map(function(k) {
      return typeof data[k] === 'object' ? JSON.stringify(data[k]) : data[k];
    })
  );
  sheet.appendRow(row);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

  global.GranumExcel = {
    exportFullWorkbook,
    exportParticipantsExcel,
    exportParticipantsCsv,
    exportPartnersExcel,
    exportFeedbackExcel,
    importParticipantsFromFile,
    GOOGLE_APPS_SCRIPT_CODE
  };
})(window);

/* ============================================================================
   GRANUM UI CONTROLLER — Mobile Navigation, Unified Forms & Modals (СНТ УжУ)
   ============================================================================ */

function showToast(msg) {
  let toast = document.getElementById('granumToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'granumToast';
    toast.className = 'fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#041610] text-[#FAF6F0] px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 transform translate-y-28 opacity-0 transition-all duration-300 pointer-events-none border border-[#C9A227]/70 max-w-sm';
    toast.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full bg-[#C9A227] shrink-0"></span>
      <span id="granumToastMsg" class="text-xs font-semibold leading-snug"></span>
    `;
    document.body.appendChild(toast);
  }
  const msgEl = document.getElementById('granumToastMsg');
  if (msgEl) {
    msgEl.innerText = (window.GranumI18n && window.GranumI18n.getLang() === 'en')
      ? window.GranumI18n.translateText(msg)
      : msg;
  }

  toast.classList.remove('translate-y-28', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');

  clearTimeout(window._granumToastTimer);
  window._granumToastTimer = setTimeout(() => {
    toast.classList.add('translate-y-28', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 4000);
}

function copyHex(hex, label) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(hex);
  }
  showToast(`Скопійовано ${label ? label + ' • ' : ''}${hex}`);
}

/* ================= PROGRAM DAY TABS ================= */
function switchProgramDay(dayNum) {
  [1, 2, 3].forEach(d => {
    const panel = document.getElementById(`program-day-${d}`);
    const tab = document.getElementById(`tab-day-${d}`);
    if (panel) {
      const show = d === dayNum;
      panel.classList.toggle('hidden', !show);
      if (show) {
        panel.classList.remove('day-panel-animate');
        void panel.offsetWidth;
        panel.classList.add('day-panel-animate');
      }
    }
    if (tab) {
      if (d === dayNum) {
        tab.classList.add('active-day');
        tab.classList.remove('bg-white', 'text-[#1E0A10]', 'text-granum-darkText');
      } else {
        tab.classList.remove('active-day');
        tab.classList.add('bg-white', 'text-[#1E0A10]');
      }
    }
  });
  if (window.lucide) lucide.createIcons();
}

/* ================= MOBILE MENU DRAWER ================= */
function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}

/* ================= UNIFIED MODALS INJECTION ================= */
function ensureModalsExist() {
  if (document.getElementById('granumSharedModalsRoot')) return;

  // Remove any legacy inline modal duplicates so unified DB-backed modals take over cleanly
  ['registrationModal', 'partnerModal', 'feedbackModal'].forEach(id => {
    const old = document.getElementById(id);
    if (old) old.remove();
  });

  const root = document.createElement('div');
  root.id = 'granumSharedModalsRoot';
  root.innerHTML = `
  <!-- ============ MODAL 1: PARTICIPANT REGISTRATION ============ -->
  <div id="registrationModal" class="fixed inset-0 z-50 bg-[#03120D]/85 modal-backdrop hidden flex items-center justify-center p-4 modal-sheet-container" onclick="if(event.target===this) closeRegistrationModal()">
    <div class="bg-[#FAF6F0] rounded-3xl max-w-2xl w-full p-5 sm:p-8 shadow-2xl border-2 border-[#C9A227]/60 max-h-[92vh] overflow-y-auto modal-sheet">
      <div class="flex items-start justify-between pb-4 border-b border-[#E1D6C2]">
        <div class="flex items-center gap-3">
          <img src="logo-icon.svg" alt="GRANUM" class="w-10 h-10 shrink-0">
          <div>
            <span class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#064E3B] font-bold">Анкета учасника + Особистий кабінет</span>
            <h3 class="font-granum text-2xl sm:text-3xl font-bold text-[#500E1E] leading-tight">Реєстрація на GRANUM</h3>
          </div>
        </div>
        <button type="button" onclick="closeRegistrationModal()" class="w-9 h-9 rounded-full hover:bg-[#F3EDE2] flex items-center justify-center text-[#5A4A4F]">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="unifiedRegForm" onsubmit="handleRegistrationSubmit(event)" class="mt-4 space-y-3.5 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Прізвище та ім'я *</label>
            <input id="regName" type="text" required placeholder="Олександр Коваль" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">ЗВО / Факультет / Курс *</label>
            <input id="regUniversity" type="text" required placeholder="УжУ, медичний факультет (4 курс)" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Email (логін) *</label>
            <input id="regEmail" type="email" required placeholder="name@uzhnu.edu.ua" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Телефон / Telegram *</label>
            <input id="regPhone" type="text" required placeholder="+380... / @username" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Пароль для кабінету *</label>
            <input id="regPassword" type="password" required minlength="4" placeholder="Мінімум 4 символи" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Трек Дня 1 (Четвер) *</label>
            <select id="regTrack" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2] font-semibold">
              <option value="science-lab">Трек 1: Science Lab (Наука)</option>
              <option value="civic-hub">Трек 2: Civic & Leadership Hub (Лідерство)</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Секція Дня 2 (П'ятниця) *</label>
            <select id="regSection" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2] font-semibold">
              <option value="bios-vitae">1. BIOS / VITAE (Природничо-медична)</option>
              <option value="quantum-code">2. QUANTUM / CODE (Фізмат, ІТ та інженерія)</option>
              <option value="logos-cultura">3. LOGOS / CULTURA (Гуманітарна)</option>
              <option value="civitas-ius">4. CIVITAS / IUS (Право, політика й економіка)</option>
              <option value="terra-vox">5. TERRA / VOX (Туризм, комунікації та медіа)</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Формат участі *</label>
            <select id="regRoleType" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
              <option value="speaker">Доповідач (тези + виступ 7 хв)</option>
              <option value="listener">Слухач / Учасник дискусій</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Екскурсія Дня 3 (Субота)</label>
            <select id="regExcursion" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
              <option value="legends">«Легенди старого Ужгорода» (Замок + Скансен)</option>
              <option value="fortress">«Фортеця та карпатський крафт» (Невицький замок)</option>
              <option value="university">«Таємниці університету та міста» (Ботсад + Ґалаґов)</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block font-bold text-[#500E1E] mb-1">Тема доповіді, тез або соціального проєкту</label>
          <input id="regTopic" type="text" placeholder="Орієнтовна назва вашого дослідження або ініціативи" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] focus:outline-none focus:border-[#064E3B]">
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-2xl bg-[#F3EDE2]/70 border border-[#E1D6C2]">
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input id="regBograch" type="checkbox" checked class="mt-0.5 accent-[#064E3B] w-4 h-4">
            <span class="leading-snug"><strong class="text-[#500E1E]">Йду на Bograch Night</strong> (День 2, вечір)</span>
          </label>
          <label class="flex items-start gap-2.5 cursor-pointer">
            <input id="regConsentHR" type="checkbox" checked class="mt-0.5 accent-[#6B0F1A] w-4 h-4">
            <span class="leading-snug"><strong class="text-[#500E1E]">Додати до HR-бази талантів</strong> для компаній-партнерів</span>
          </label>
        </div>

        <div>
          <label class="block font-bold text-[#500E1E] mb-1">Побажання щодо харчування (опційно)</label>
          <input id="regDietary" type="text" placeholder="Напр.: Без обмежень / Вегетаріанське / Без лактози" class="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E1D6C2]">
        </div>

        <div id="regErrorBox" class="hidden p-3 rounded-xl bg-rose-100 border border-rose-300 text-rose-900 font-semibold"></div>

        <div class="pt-3 border-t border-[#E1D6C2] flex flex-wrap items-center justify-between gap-3">
          <a href="cabinet.html" class="text-[11px] font-semibold text-[#064E3B] hover:underline">Вже маєте акаунт? Увійти ➜</a>
          <div class="flex items-center gap-2">
            <button type="button" onclick="closeRegistrationModal()" class="px-4 py-2.5 rounded-xl text-[#5A4A4F] hover:bg-[#F3EDE2] font-semibold">Скасувати</button>
            <button type="submit" class="px-6 py-2.5 rounded-full burgundy-gradient text-white font-bold shadow-burgundy-glow border border-[#C9A227]/50 hover:opacity-95 transition">
              Зареєструватися та увійти
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>

  <!-- ============ MODAL 2: PARTNER / SPONSOR REGISTRATION ============ -->
  <div id="partnerModal" class="fixed inset-0 z-50 bg-[#03120D]/85 modal-backdrop hidden flex items-center justify-center p-4 modal-sheet-container" onclick="if(event.target===this) closePartnerModal()">
    <div class="bg-[#FAF6F0] rounded-3xl max-w-xl w-full p-5 sm:p-8 shadow-2xl border-2 border-[#C9A227]/60 max-h-[92vh] overflow-y-auto modal-sheet">
      <div class="flex items-start justify-between pb-4 border-b border-[#E1D6C2]">
        <div>
          <span class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#6B0F1A] font-bold">Анкета партнера + Кабінет спонсора</span>
          <h3 class="font-granum text-2xl sm:text-3xl font-bold text-[#500E1E]">Стати партнером GRANUM</h3>
        </div>
        <button type="button" onclick="closePartnerModal()" class="w-9 h-9 rounded-full hover:bg-[#F3EDE2] flex items-center justify-center text-[#5A4A4F]">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="unifiedPartnerForm" onsubmit="handlePartnerSubmit(event)" class="mt-4 space-y-3.5 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Назва компанії / фонду *</label>
            <input id="partnerOrg" type="text" required placeholder="Назва організації" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Контактна особа *</label>
            <input id="partnerContact" type="text" required placeholder="Прізвище та ім'я" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Email (логін) *</label>
            <input id="partnerEmail" type="email" required placeholder="hr@company.ua" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Телефон / Telegram *</label>
            <input id="partnerPhone" type="text" required placeholder="+380..." class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Пароль кабінету *</label>
            <input id="partnerPassword" type="password" required minlength="4" placeholder="Мінімум 4 символи" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Пакет партнерства</label>
            <select id="partnerTier" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2] font-semibold">
              <option value="general">Генеральний партнер</option>
              <option value="section">Партнер треку або секції</option>
              <option value="gastro">Гастро / Бартер-партнер</option>
              <option value="institutional">Інституційний / Грантовий</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Цільова секція</label>
            <select id="partnerSection" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
              <option value="all">Усі секції форуму (5+1)</option>
              <option value="bios-vitae">1. BIOS / VITAE</option>
              <option value="quantum-code">2. QUANTUM / CODE</option>
              <option value="logos-cultura">3. LOGOS / CULTURA</option>
              <option value="civitas-ius">4. CIVITAS / IUS</option>
              <option value="terra-vox">5. TERRA / VOX</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block font-bold text-[#500E1E] mb-1.5">Цікаві формати інтеграції:</label>
          <div class="grid grid-cols-2 gap-2 p-3 rounded-xl bg-[#F3EDE2]/70 border border-[#E1D6C2]">
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="HR-база талантів" checked class="accent-[#064E3B]"> HR-база талантів</label>
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="Кейс-воркшоп" checked class="accent-[#064E3B]"> Кейс-воркшоп</label>
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="Місце в журі" class="accent-[#064E3B]"> Місце в журі</label>
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="Спонсорство Bograch Night" class="accent-[#6B0F1A]"> Bograch Night</label>
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="Номінація «GRANUM»" class="accent-[#6B0F1A]"> «GRANUM»</label>
            <label class="flex items-center gap-2"><input type="checkbox" name="pInterest" value="Бартер (кава/друк/готель)" class="accent-[#6B0F1A]"> Бартер-підтримка</label>
          </div>
        </div>

        <div id="partnerErrorBox" class="hidden p-3 rounded-xl bg-rose-100 border border-rose-300 text-rose-900 font-semibold"></div>

        <div class="pt-3 border-t border-[#E1D6C2] flex items-center justify-between gap-2">
          <a href="cabinet.html" class="text-[11px] font-semibold text-[#064E3B] hover:underline">Вхід для партнерів ➜</a>
          <div class="flex gap-2">
            <button type="button" onclick="closePartnerModal()" class="px-4 py-2.5 rounded-xl text-[#5A4A4F] font-semibold">Скасувати</button>
            <button type="submit" class="px-6 py-2.5 rounded-full dark-emerald-gradient text-white font-bold border border-[#C9A227]/50 hover:opacity-95 transition">
              Створити кабінет партнера
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>

  <!-- ============ MODAL 3: FORUM FEEDBACK ============ -->
  <div id="feedbackModal" class="fixed inset-0 z-50 bg-[#03120D]/85 modal-backdrop hidden flex items-center justify-center p-4 modal-sheet-container" onclick="if(event.target===this) closeFeedbackModal()">
    <div class="bg-[#FAF6F0] rounded-3xl max-w-lg w-full p-5 sm:p-8 shadow-2xl border-2 border-[#C9A227]/60 max-h-[92vh] overflow-y-auto modal-sheet">
      <div class="flex items-start justify-between pb-4 border-b border-[#E1D6C2]">
        <div>
          <span class="text-[10px] font-mono uppercase tracking-[0.2em] text-[#064E3B] font-bold">Анкета учасника GRANUM</span>
          <h3 class="font-granum text-2xl sm:text-3xl font-bold text-[#500E1E]">Відгук про форум</h3>
        </div>
        <button type="button" onclick="closeFeedbackModal()" class="w-9 h-9 rounded-full hover:bg-[#F3EDE2] flex items-center justify-center text-[#5A4A4F]">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="unifiedFeedbackForm" onsubmit="handleFeedbackSubmit(event)" class="mt-4 space-y-3.5 text-xs">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Ваше ім'я *</label>
            <input id="fbName" type="text" required placeholder="Ім'я або псевдонім" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Email (опційно)</label>
            <input id="fbEmail" type="email" placeholder="name@uzhnu.edu.ua" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Оцінка програми (1–5)</label>
            <select id="fbRating" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2] font-bold">
              <option value="5">5 — Неймовірно!</option>
              <option value="4">4 — Дуже добре</option>
              <option value="3">3 — Добре</option>
              <option value="2">2 — Можна краще</option>
              <option value="1">1 — Потребує змін</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-[#500E1E] mb-1">Що чекаєте найбільше?</label>
            <select id="fbBestBlock" class="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E1D6C2]">
              <option>Трек 1: Science Lab</option>
              <option>Трек 2: Civic & Leadership Hub</option>
              <option>Профільні секції Дня 2</option>
              <option>GRANUM Bograch Night (День 2)</option>
              <option>Гала-вечір «GRANUM» (День 3)</option>
              <option>Екскурсійний блок Дня 3</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block font-bold text-[#500E1E] mb-1">Ваші ідеї, питання спікерам або побажання</label>
          <textarea id="fbSuggestion" rows="3" placeholder="Напишіть, що зробить GRANUM ще крутішим..." class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E1D6C2] resize-none"></textarea>
        </div>

        <div class="pt-3 border-t border-[#E1D6C2] flex justify-end gap-2">
          <button type="button" onclick="closeFeedbackModal()" class="px-4 py-2.5 rounded-xl text-[#5A4A4F] font-semibold">Скасувати</button>
          <button type="submit" class="px-6 py-2.5 rounded-full brass-gradient text-[#1E0A10] font-bold hover:opacity-95 transition">
            Зберегти анкету в базу
          </button>
        </div>
      </form>
    </div>
  </div>`;

  document.body.appendChild(root);
  if (window.lucide) lucide.createIcons();
}

/* ================= MODAL CONTROLLERS ================= */
function openGoogleForm(formKey, fallbackLabel) {
  const forms = window.GranumConfig && window.GranumConfig.googleForms;
  const url = forms && forms[formKey];
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast(`Відкрито Google Форму: ${fallbackLabel || 'GRANUM'}`);
    return;
  }
  showToast(`Реєстрація «${fallbackLabel || formKey}» відкриється незабаром — стежте за @granum_uzh!`);
}

function openRegistrationModal(preselectedSection, preselectedTrack, forceLocalModal) {
  const gUrl = window.GranumConfig && window.GranumConfig.googleForms && window.GranumConfig.googleForms.participant;
  if (gUrl && !forceLocalModal) {
    window.open(gUrl, '_blank', 'noopener,noreferrer');
    showToast('Відкрито офіційну Google Форму реєстрації GRANUM!');
    return;
  }

  ensureModalsExist();
  const modal = document.getElementById('registrationModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const errBox = document.getElementById('regErrorBox');
  if (errBox) errBox.classList.add('hidden');

  if (preselectedSection) {
    const secSelect = document.getElementById('regSection');
    if (secSelect) secSelect.value = preselectedSection;
  }
  if (preselectedTrack) {
    const trackSelect = document.getElementById('regTrack');
    if (trackSelect) trackSelect.value = preselectedTrack;
  }
}

function closeRegistrationModal() {
  const modal = document.getElementById('registrationModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handleRegistrationSubmit(e) {
  e.preventDefault();
  if (!window.GranumDB) {
    closeRegistrationModal();
    showToast('Заявку прийнято!');
    return;
  }

  const res = window.GranumDB.registerParticipant({
    name: document.getElementById('regName').value,
    university: document.getElementById('regUniversity').value,
    email: document.getElementById('regEmail').value,
    phone: document.getElementById('regPhone').value,
    password: document.getElementById('regPassword').value,
    track: document.getElementById('regTrack').value,
    section: document.getElementById('regSection').value,
    roleType: document.getElementById('regRoleType').value,
    excursion: document.getElementById('regExcursion').value,
    topic: document.getElementById('regTopic').value,
    bograch: document.getElementById('regBograch').checked,
    consentHR: document.getElementById('regConsentHR').checked,
    dietary: document.getElementById('regDietary').value || 'Без обмежень'
  });

  if (!res.ok) {
    const errBox = document.getElementById('regErrorBox');
    if (errBox) {
      errBox.innerText = res.error;
      errBox.classList.remove('hidden');
    }
    return;
  }

  closeRegistrationModal();
  e.target.reset();
  renderHeaderAuthSlot();
  showToast(`Вітаємо, ${res.record.name}! Бейдж ${res.record.badgeCode} створено — переходимо в Особистий кабінет...`);
  setTimeout(() => {
    window.location.href = 'cabinet.html';
  }, 1100);
}

function openPartnerModal(tier) {
  ensureModalsExist();
  const modal = document.getElementById('partnerModal');
  if (!modal) return;
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';

  const errBox = document.getElementById('partnerErrorBox');
  if (errBox) errBox.classList.add('hidden');

  if (tier) {
    const tierSelect = document.getElementById('partnerTier');
    if (tierSelect) tierSelect.value = tier;
  }
}

function closePartnerModal() {
  const modal = document.getElementById('partnerModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handlePartnerSubmit(e) {
  e.preventDefault();
  if (!window.GranumDB) {
    closePartnerModal();
    showToast('Запит партнера надіслано!');
    return;
  }

  const interests = Array.from(document.querySelectorAll('input[name="pInterest"]:checked')).map(el => el.value);
  const res = window.GranumDB.registerPartner({
    orgName: document.getElementById('partnerOrg').value,
    contactName: document.getElementById('partnerContact').value,
    email: document.getElementById('partnerEmail').value,
    phone: document.getElementById('partnerPhone').value,
    password: document.getElementById('partnerPassword').value,
    tier: document.getElementById('partnerTier').value,
    targetSection: document.getElementById('partnerSection').value,
    interests
  });

  if (!res.ok) {
    const errBox = document.getElementById('partnerErrorBox');
    if (errBox) {
      errBox.innerText = res.error;
      errBox.classList.remove('hidden');
    }
    return;
  }

  closePartnerModal();
  e.target.reset();
  renderHeaderAuthSlot();
  showToast(`Кабінет партнера «${res.record.orgName}» створено! Відкриваємо кабінет...`);
  setTimeout(() => {
    window.location.href = 'cabinet.html';
  }, 1100);
}

function openFeedbackModal() {
  ensureModalsExist();
  const modal = document.getElementById('feedbackModal');
  if (!modal) return;

  // Auto-fill name/email if logged in
  if (window.GranumDB) {
    const cur = window.GranumDB.getCurrentUser();
    if (cur && cur.data) {
      const nameEl = document.getElementById('fbName');
      const emailEl = document.getElementById('fbEmail');
      if (nameEl && !nameEl.value) nameEl.value = cur.data.name || cur.data.contactName || '';
      if (emailEl && !emailEl.value) emailEl.value = cur.data.email || '';
    }
  }

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeFeedbackModal() {
  const modal = document.getElementById('feedbackModal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handleFeedbackSubmit(e) {
  e.preventDefault();
  if (!window.GranumDB) return;
  const debateEl = document.querySelector('input[name="fbDebate"]:checked');
  window.GranumDB.addFeedback({
    name: document.getElementById('fbName').value,
    email: document.getElementById('fbEmail').value,
    rating: document.getElementById('fbRating').value,
    bestBlock: document.getElementById('fbBestBlock').value,
    debateVote: debateEl ? debateEl.value : 'shape-policy',
    suggestion: document.getElementById('fbSuggestion').value
  });
  closeFeedbackModal();
  e.target.reset();
  showToast('Дякуємо! Ваш відгук збережено.');
  if (typeof window.onGranumDataChanged === 'function') {
    window.onGranumDataChanged();
  }
}

/* ================= HEADER AUTH BADGE & MOBILE BOTTOM BAR ================= */
function renderHeaderAuthSlot() {
  const slots = document.querySelectorAll('[data-auth-slot]');
  if (!slots.length || !window.GranumDB) return;
  const cur = window.GranumDB.getCurrentUser();
  const esc = window.GranumDB.escapeHtml;

  slots.forEach(slot => {
    if (!cur) {
      slot.innerHTML = `
        <a href="cabinet.html" class="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/15 transition">
          <i data-lucide="user-circle" class="w-4 h-4 text-[#E5C158]"></i>
          <span class="hidden sm:inline">Кабінет</span>
        </a>`;
    } else {
      const roleMeta = {
        admin: { label: 'Адмін', dot: 'bg-amber-400', title: 'Оргкомітет' },
        partner: { label: 'Партнер', dot: 'bg-rose-400', title: cur.data.orgName },
        participant: { label: 'Учасник', dot: 'bg-emerald-400', title: cur.data.name }
      }[cur.role];

      const shortName = esc((cur.data.name || cur.data.contactName || 'Кабінет').split(' ')[0]);
      slot.innerHTML = `
        <a href="cabinet.html" title="${esc(roleMeta.title)}" class="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-[#C9A227]/50 transition">
          <span class="w-2 h-2 rounded-full ${roleMeta.dot}"></span>
          <span class="hidden sm:inline">${shortName}</span>
          <span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-black/30 text-[#E5C158]">${roleMeta.label}</span>
        </a>`;
    }
  });
  if (window.GranumI18n && window.GranumI18n.getLang() === 'en') {
    slots.forEach(slot => window.GranumI18n.apply(slot));
  }
  if (window.lucide) lucide.createIcons();
}

function injectMobileBottomBar() {
  // Remove any legacy fixed bottom nav if present
  const old = document.getElementById('granumMobileBottomNav');
  if (old) old.remove();
  if (document.getElementById('granumMobileTopQuickNav')) return;

  const header = document.querySelector('header');
  if (!header) return;

  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isHome = page === '' || page === 'index.html';
  const isSection = ['bios-vitae.html', 'quantum-code.html', 'logos-cultura.html', 'civitas-ius.html', 'terra-vox.html', 'project-arena.html'].includes(page);
  const isCabinet = page === 'cabinet.html';

  const activeCls = 'app-tab-active text-[#E5C158]';
  const idleCls = 'text-white/75 border-white/10 hover:text-white';

  const nav = document.createElement('nav');
  nav.id = 'granumMobileTopQuickNav';
  nav.setAttribute('aria-label', 'Мобільна навігація');
  nav.className = 'mobile-top-quicknav lg:hidden sticky top-0 z-30 backdrop-blur-xl px-3 py-2';
  nav.innerHTML = `
    <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px] font-semibold whitespace-nowrap">
      <a href="index.html" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition shrink-0 ${isHome ? activeCls : idleCls}">
        <span>Головна</span>
      </a>
      <a href="index.html#portals" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition shrink-0 ${isSection ? activeCls : idleCls}">
        <span>Секції</span>
      </a>
      <a href="index.html#program" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition shrink-0 ${idleCls}">
        <span>Програма</span>
      </a>
      <a href="index.html#story-card" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition shrink-0 ${idleCls}">
        <span>Пропуск</span>
      </a>
      <a href="cabinet.html" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition shrink-0 ${isCabinet ? activeCls : idleCls}">
        <span>Кабінет</span>
      </a>
    </div>
  `;
  header.insertAdjacentElement('afterend', nav);
}

/* ================= NATIVE PWA MOBILE APP INSTALL ================= */
let _deferredInstallPrompt = null;

function initPwaAppMode() {
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(reg => {
      reg.update().catch(() => {});
    }).catch(() => {});
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _deferredInstallPrompt = e;
  });
}

function installGranumApp() {
  const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
  if (_deferredInstallPrompt) {
    _deferredInstallPrompt.prompt();
    _deferredInstallPrompt.userChoice.then(() => {
      _deferredInstallPrompt = null;
    });
    return;
  }

  let modal = document.getElementById('granumPwaModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'granumPwaModal';
    modal.className = 'fixed inset-0 z-50';
    modal.innerHTML = `
      <div class="fixed inset-0 bg-[#04100C]/85 modal-backdrop" onclick="document.getElementById('granumPwaModal').remove()"></div>
      <div class="modal-sheet-container fixed inset-0 flex items-center justify-center p-4">
        <div class="modal-sheet relative bg-[#FAF6F0] text-[#1A0B0F] rounded-3xl max-w-sm w-full p-6 shadow-2xl border-2 border-[#C9A227]/60 space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <img src="logo-icon.svg" alt="GRANUM" class="w-11 h-11 rounded-2xl">
              <div>
                <div class="font-display text-sm font-extrabold uppercase text-[#500E1E]">GRANUM App</div>
                <div class="text-[11px] text-[#574449]">${isEn ? 'Add to Home Screen' : 'Додати на головний екран'}</div>
              </div>
            </div>
            <button type="button" onclick="document.getElementById('granumPwaModal').remove()" class="p-1.5 text-[#574449]">✕</button>
          </div>
          <div class="space-y-2.5 text-xs text-[#1A0B0F] leading-relaxed">
            <div class="p-3 rounded-xl bg-white border border-[#DFD4C0]">
              <strong>iPhone (Safari):</strong> ${isEn ? 'Tap the Share icon at the bottom → select “Add to Home Screen”.' : 'Натисніть іконку «Поділитися» внизу екрана → оберіть «На екран „Домой“».'}
            </div>
            <div class="p-3 rounded-xl bg-white border border-[#DFD4C0]">
              <strong>Android (Chrome):</strong> ${isEn ? 'Tap the ⋮ menu → select “Install app” or “Add to Home screen”.' : 'Натисніть меню ⋮ у правому верхньому куті → оберіть «Встановити застосунок».'}
            </div>
          </div>
          <button type="button" onclick="document.getElementById('granumPwaModal').remove()" class="w-full py-3 rounded-full burgundy-gradient text-white text-xs font-bold uppercase tracking-wider">
            ${isEn ? 'Got it' : 'Зрозуміло'}
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }
}

/* ================= CINEMATIC DYNAMICS & INTERACTIONS ================= */
function initScrollProgressBar() {
  if (document.getElementById('granumScrollProgress')) return;
  const bar = document.createElement('div');
  bar.id = 'granumScrollProgress';
  bar.className = 'granum-scroll-progress';
  document.body.appendChild(bar);

  const update = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    bar.style.width = pct + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initPageTransitions() {
  // Restore cleanly if user clicks Back button (bfcache)
  window.addEventListener('pageshow', () => {
    document.body.classList.remove('granum-page-leaving');
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || link.hasAttribute('download') || link.target === '_blank') {
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Same-page hash jump check
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    if (href.startsWith(currentPage + '#')) return;

    e.preventDefault();
    document.body.classList.add('granum-page-leaving');
    setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
}

function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  targets.forEach(el => io.observe(el));
}

function initPortalSpotlights() {
  const cards = document.querySelectorAll('.portal-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });
}

function initHeroParticles() {
  if (document.body.classList.contains('granum-editorial')) return;
  const hero = document.querySelector('.hero-velvet, .hero-velvet-burgundy');
  if (!hero || hero.querySelector('.hero-particles')) return;

  const wrap = document.createElement('div');
  wrap.className = 'hero-particles';
  const specs = [
    { x: '8%', y: '18%', s: 4, c: '#E5C158', d: '11s', dx: '18px', dy: '-26px', op: 0.5 },
    { x: '18%', y: '72%', s: 5, c: '#E63963', d: '14s', dx: '-16px', dy: '-20px', op: 0.4 },
    { x: '28%', y: '32%', s: 3, c: '#FAF6F0', d: '9s', dx: '12px', dy: '-18px', op: 0.35 },
    { x: '42%', y: '14%', s: 4, c: '#C9A227', d: '13s', dx: '-14px', dy: '22px', op: 0.45 },
    { x: '52%', y: '62%', s: 6, c: '#C22047', d: '16s', dx: '20px', dy: '-28px', op: 0.35 },
    { x: '64%', y: '22%', s: 3.5, c: '#34D399', d: '12s', dx: '-18px', dy: '-16px', op: 0.38 },
    { x: '76%', y: '78%', s: 4.5, c: '#E5C158', d: '15s', dx: '14px', dy: '-24px', op: 0.45 },
    { x: '88%', y: '28%', s: 5, c: '#E63963', d: '11s', dx: '-20px', dy: '18px', op: 0.4 },
    { x: '93%', y: '64%', s: 3.5, c: '#FAF6F0', d: '10s', dx: '-12px', dy: '-22px', op: 0.32 },
    { x: '12%', y: '48%', s: 3, c: '#34D399', d: '13s', dx: '16px', dy: '18px', op: 0.35 }
  ];
  wrap.innerHTML = specs.map(p =>
    `<span class="hero-particle" style="left:${p.x};top:${p.y};width:${p.s}px;height:${p.s}px;background:${p.c};box-shadow:0 0 ${p.s * 3}px ${p.c};--dur:${p.d};--dx:${p.dx};--dy:${p.dy};--op:${p.op};"></span>`
  ).join('');
  hero.insertBefore(wrap, hero.firstChild);
}

function bindConfigSocials() {
  const cfg = window.GranumConfig && window.GranumConfig.socials;
  if (!cfg) return;
  document.querySelectorAll('[data-social="instagram"]').forEach(el => {
    if (cfg.instagram) el.setAttribute('href', cfg.instagram);
    const lbl = el.querySelector('[data-social-handle]');
    if (lbl && cfg.instagramHandle) lbl.textContent = cfg.instagramHandle;
  });
  document.querySelectorAll('[data-social="threads"]').forEach(el => {
    if (cfg.threads) el.setAttribute('href', cfg.threads);
    const lbl = el.querySelector('[data-social-handle]');
    if (lbl && cfg.threadsHandle) lbl.textContent = cfg.threadsHandle;
  });
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

function switchPersona(key) {
  const keys = ['speaker', 'international', 'guest'];
  keys.forEach(k => {
    const tab = document.getElementById('persona-tab-' + k);
    const panel = document.getElementById('persona-panel-' + k);
    const dot = document.getElementById('persona-dot-' + k);
    if (!tab || !panel) return;
    const isActive = k === key;
    panel.classList.toggle('hidden', !isActive);
    tab.classList.toggle('is-active', isActive);
    if (dot) {
      dot.textContent = isActive ? '[ • ]' : '[   ]';
      dot.classList.toggle('text-[#E5C158]', isActive);
      dot.classList.toggle('text-white/40', !isActive);
    }
    if (!tab.classList.contains('editorial-quiz-row')) {
      if (isActive) {
        tab.classList.remove('border-granum-border', 'bg-granum-cream/60');
        tab.classList.add('border-granum-emeraldScience', 'bg-granum-emeraldTint/80');
      } else {
        tab.classList.remove('border-granum-emeraldScience', 'bg-granum-emeraldTint/80');
        tab.classList.add('border-granum-border', 'bg-granum-cream/60');
      }
    }
  });
}

function filterBentoCards(category) {
  const track = document.getElementById('bentoSectionTrack');
  if (!track) return;
  document.querySelectorAll('[data-bento-filter]').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-bento-filter') === category);
  });
  track.querySelectorAll('[data-bento-cat]').forEach(card => {
    const cats = (card.getAttribute('data-bento-cat') || '').split(' ');
    const show = category === 'all' || cats.includes(category);
    card.classList.toggle('hidden', !show);
  });
  track.scrollTo({ left: 0, behavior: 'smooth' });
}

function scrollBentoCarousel(dir) {
  const track = document.getElementById('bentoSectionTrack');
  if (!track) return;
  const step = Math.min(420, Math.round(track.clientWidth * 0.85));
  track.scrollBy({ left: dir * step, behavior: 'smooth' });
}

function copyEnglishInviteLink() {
  let enUrl = '';
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', 'en');
    url.hash = '';
    enUrl = url.toString();
  } catch (e) {
    enUrl = window.location.href.split('?')[0].split('#')[0] + '?lang=en';
  }

  const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
  const successMsg = isEn
    ? 'English invite link (?lang=en) copied to clipboard!'
    : 'EN-посилання (?lang=en) скопійовано! Можете надсилати іноземним партнерам.';

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(enUrl).then(() => showToast(successMsg)).catch(() => {
      prompt(isEn ? 'Copy English invite link:' : 'Скопіюйте EN-посилання:', enUrl);
    });
  } else {
    prompt(isEn ? 'Copy English invite link:' : 'Скопіюйте EN-посилання:', enUrl);
  }
}

/* Interactive Bilingual Quotes on Scattered Pomegranate Seeds (.granum-seed) */
const GRANUM_SEED_QUOTES = [
  {
    text: '«Різні зерна істин — одна спільна основа. Одне зерно — це ідея, разом ми утворюємо цілісний плід.»',
    author: 'Філософія GRANUM',
    textEn: '“Many seeds of truth — one common foundation. A single seed is an idea; together we form a whole fruit.”',
    authorEn: 'GRANUM Philosophy'
  },
  {
    text: '«Де кожна дисципліна та культура — окреме зерно пізнання.»',
    author: 'СНТ УжУ • GRANUM 2027',
    textEn: '“Where every discipline and culture is a distinct seed of knowledge.”',
    authorEn: 'UzhU SSS • GRANUM 2027'
  },
  {
    text: '«Пізнаєш істину — увійде тоді у кров твою сонце.»',
    author: 'Григорій Сковорода',
    textEn: '“Once you come to know the truth, the sun will enter your very blood.”',
    authorEn: 'Hryhorii Skovoroda'
  },
  {
    text: '«Лиш той не знає сумніву, хто нічого не шукає, а істина відкривається сміливим дослідникам.»',
    author: 'Іван Франко',
    textEn: '“Only those who seek nothing know no doubt; truth reveals itself to courageous researchers.”',
    authorEn: 'Ivan Franko'
  },
  {
    text: '«Хто визволиться сам, той буде вільний; хто визволить іншого — здобуде спільну силу.»',
    author: 'Леся Українка',
    textEn: '“Those who free themselves shall be free; those who empower others forge shared strength.”',
    authorEn: 'Lesya Ukrainka'
  },
  {
    text: '«І в науці, і в суспільстві перемагає не найгучніший, а той, хто тримає докази й гідність.»',
    author: 'Ліна Костенко',
    textEn: '“Both in science and in society, victory belongs not to the loudest voice, but to those who uphold evidence and dignity.”',
    authorEn: 'Lina Kostenko'
  },
  {
    text: '«Учітесь, читайте, і чужому научайтесь, й свого не цурайтесь.»',
    author: 'Тарас Шевченко',
    textEn: '“Learn, read, embrace the wisdom of others, and never forsake your own.”',
    authorEn: 'Taras Shevchenko'
  },
  {
    text: '«Сильна наука без чесної політики не змінює країну; чесна політика без науки — діє всліпу.»',
    author: 'GRANUM • Ужгород',
    textEn: '“Strong science without honest policy cannot transform a nation; honest policy without science acts blindly.”',
    authorEn: 'GRANUM • Uzhhorod'
  },
  {
    text: '«Найвища форма лідерства — перетворити індивідуальне відкриття на користь для громади.»',
    author: 'Трек Civic & Leadership Hub',
    textEn: '“The highest form of leadership is turning an individual discovery into lasting value for the community.”',
    authorEn: 'Civic & Leadership Hub'
  },
  {
    text: '«Коріння освіти буває гірким, проте її плоди — солодкі, як стиглі зерна граната.»',
    author: 'Арістотель',
    textEn: '“The roots of education are bitter, but its fruit is as sweet as ripe pomegranate seeds.”',
    authorEn: 'Aristotle'
  },
  {
    text: '«Не для школи, а для життя ми вчимося.»',
    author: 'Сенека',
    textEn: '“We learn not for school, but for life.”',
    authorEn: 'Seneca'
  },
  {
    text: '«Майбутнє належить тим, хто вміє поєднувати фундаментальні знання з дією.»',
    author: 'Борис Патон',
    textEn: '“The future belongs to those who know how to unite fundamental knowledge with decisive action.”',
    authorEn: 'Borys Paton'
  },
  {
    text: '«Ми відповідаємо не лише за те, що знаємо, а й за те, що наважилися змінити.»',
    author: 'Василь Стус',
    textEn: '“We are responsible not only for what we know, but also for what we dare to change.”',
    authorEn: 'Vasyl Stus'
  },
  {
    text: '«Ужгород і Карпати завжди були перехрестям культур — тут народжується діалог без кордонів.»',
    author: 'Форум GRANUM • СНТ УжУ',
    textEn: '“Uzhhorod and the Carpathians have always been a crossroads of cultures — where dialogue without borders is born.”',
    authorEn: 'GRANUM Forum • UzhU SSS'
  }
];

let _seedQuoteIdx = -1;

function showSeedQuote(seedEl, keepSameIndex) {
  const isEn = window.GranumI18n && window.GranumI18n.getLang() === 'en';
  let card = document.getElementById('granumSeedQuoteCard');
  if (!card) {
    card = document.createElement('div');
    card.id = 'granumSeedQuoteCard';
    card.setAttribute('data-no-i18n', '');
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-label', isEn ? 'GRANUM Seed Quote' : 'Цитата зернятка GRANUM');
    card.className = 'fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 sm:w-[390px] z-[75] rounded-3xl p-5 sm:p-6 text-[#FAF6F0] border border-[#C9A227]/55 shadow-2xl transition-all duration-200';
    card.style.background = 'linear-gradient(155deg, rgba(80, 14, 30, 0.97) 0%, rgba(7, 28, 21, 0.97) 100%)';
    card.style.backdropFilter = 'blur(16px)';
    document.body.appendChild(card);
  }

  if (!keepSameIndex || _seedQuoteIdx < 0) {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * GRANUM_SEED_QUOTES.length);
    } while (nextIdx === _seedQuoteIdx && GRANUM_SEED_QUOTES.length > 1);
    _seedQuoteIdx = nextIdx;
  }
  const q = GRANUM_SEED_QUOTES[_seedQuoteIdx];
  const quoteText = isEn ? (q.textEn || q.text) : q.text;
  const quoteAuthor = isEn ? (q.authorEn || q.author) : q.author;

  card.innerHTML = `
    <div class="flex items-start justify-between gap-3 mb-2.5">
      <div class="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#E5C158] font-bold">
        <span class="w-2 h-2 rounded-full bg-[#E5C158]"></span>
        <span>${isEn ? 'Seed of Truth • GRANUM' : 'Зернятко істини • GRANUM'}</span>
      </div>
      <button type="button" onclick="closeSeedQuote()" aria-label="${isEn ? 'Close quote' : 'Закрити цитату'}" class="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center text-sm leading-none transition cursor-pointer">×</button>
    </div>
    <p class="font-serif italic text-base sm:text-lg leading-snug text-[#FAF6F0]">${quoteText}</p>
    <div class="mt-3.5 pt-3 border-t border-white/15 flex items-center justify-between gap-3">
      <span class="text-[11px] font-mono text-[#E5C158]/90 font-semibold">— ${quoteAuthor}</span>
      <button type="button" onclick="showSeedQuote()" class="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C9A227] hover:text-[#1E0A10] text-[10px] font-mono uppercase tracking-wider font-bold text-[#FAF6F0] transition cursor-pointer shrink-0">
        ${isEn ? 'Another quote' : 'Ще цитата'}
      </button>
    </div>
  `;
  card.classList.remove('hidden', 'opacity-0', 'translate-y-2');
}

function refreshSeedQuoteLang() {
  const card = document.getElementById('granumSeedQuoteCard');
  if (card && !card.classList.contains('hidden')) {
    showSeedQuote(null, true);
  }
}

function closeSeedQuote() {
  const card = document.getElementById('granumSeedQuoteCard');
  if (card) card.classList.add('hidden');
}

function initInteractiveSeedQuotes() {
  const seeds = document.querySelectorAll('.granum-seed');
  if (!seeds.length) return;
  seeds.forEach(seed => {
    seed.setAttribute('role', 'button');
    seed.setAttribute('tabindex', '0');
    seed.setAttribute('title', 'Натисніть, щоб відкрити цитату');
    seed.setAttribute('aria-label', 'Відкрити цитату GRANUM');
    seed.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      showSeedQuote(seed);
    });
    seed.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        showSeedQuote(seed);
      }
    });
  });

  document.addEventListener('click', (e) => {
    const card = document.getElementById('granumSeedQuoteCard');
    if (!card || card.classList.contains('hidden')) return;
    if (card.contains(e.target) || (e.target.closest && e.target.closest('.granum-seed'))) return;
    closeSeedQuote();
  });
}

/* Global Keyboard Shortcut & Init */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSeedQuote();
    closeRegistrationModal();
    closePartnerModal();
    closeFeedbackModal();
    if (typeof closeAdminRegModal === 'function') closeAdminRegModal();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  ensureModalsExist();
  renderHeaderAuthSlot();
  injectMobileBottomBar();
  initPwaAppMode();
  initScrollProgressBar();
  initPageTransitions();
  initScrollReveal();
  initPortalSpotlights();
  initHeroParticles();
  initInteractiveSeedQuotes();
  bindConfigSocials();
  if (window.GranumI18n) {
    window.GranumI18n.init();
    if (window.GranumI18n.getLang() === 'en') {
      if (document.getElementById('persona-tab-international')) {
        switchPersona('international');
      }
      if (window.GranumInnovations && typeof window.GranumInnovations.renderUnityWall === 'function') {
        window.GranumInnovations.renderUnityWall();
      }
    }
  }
  if (window.lucide) lucide.createIcons();
});

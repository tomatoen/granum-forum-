/* ============================================================================
   GRANUM CENTRAL CONFIG (СНТ УжУ • 1–3 квітня 2027)
   Вставте сюди посилання на Google Форми, Instagram та Threads —
   усі кнопки та посилання на всіх сторінках сайту оновляться автоматично!
   ============================================================================ */

window.GranumConfig = {
  event: {
    name: 'GRANUM',
    subtitle: 'Міжнародний студентський науково-лідерський форум',
    organizer: 'Студентське наукове товариство (СНТ) УжУ',
    dates: '1–3 квітня 2027',
    city: 'м. Ужгород',
    scale: 'До 150 учасників',
    year: '2027'
  },

  /* Окремі Google Форми (підключені реальні посилання GRANUM 2027) */
  googleForms: {
    participant: 'https://docs.google.com/forms/d/e/1FAIpQLSfoiWmTVZNNljL0CqIolFL2Yf-YKjAn8CTCLMoyepFNNLLuFg/viewform', // 1. Основна реєстрація на Granum Forum
    debates: '',                                                                                                         // Дебати скасовано
    nashaFaita: '',                                                                                                      // 3. «Наша Файта» (скоро)
    bograch: 'https://docs.google.com/forms/d/e/1FAIpQLSe1fjmjQzbtZdwysUB8yzFjcNTn4J5ix2sjJ8iXEtk2PJ14sw/viewform',     // 4. Реєстрація на зустріч Бограч
    excursion: '',                                                                                                       // 5. Суботня екскурсія (скоро)
    gala: 'https://docs.google.com/forms/d/e/1FAIpQLSdf__f3GjSrBJLkyixik3jBCXo6AU310il7Xc4rMPRPX2FQkA/viewform',        // 6. Реєстрація на Гала-вечір
    partner: '',
    feedback: ''
  },

  /* Офіційні соцмережі GRANUM */
  socials: {
    instagram: 'https://www.instagram.com/granum_uzh?lqvp=MXJ0N2d5NnJucG5q',
    instagramHandle: '@granum_uzh',
    threads: 'https://www.threads.com/@granum_uzh?igshid=NTc4MTIwNjQ2YQ==',
    threadsHandle: '@granum_uzh',
    telegram: '',
    email: 'snt@uzhnu.edu.ua'
  },

  /* Адміністратори оргкомітету (вхід у cabinet.html → Email + пароль).
     Формат: { name, email, position, password }. Заповнюється після отримання пошт. */
  admins: [
    { name: "Олена Керецман", email: "keretsman.olena@gmail.com", position: "Член оргкомітету GRANUM", password: "Karpaty-4181-Smarahd?" },
    { name: "Тамара Новак", email: "novak.tamara@student.uzhnu.edu.ua", position: "Член оргкомітету GRANUM", password: "Smarahd-6093-Latun*" },
    { name: "Варужан Саргсян", email: "sarhsian.varuzhan@student.uzhnu.edu.ua", position: "Член оргкомітету GRANUM", password: "Zerno-7429-Karpaty" }
  ],

  /* Хмарна база Firebase Firestore для входу з різних пристроїв (вставте apiKey та projectId) */
  firebase: {
    apiKey: '',
    projectId: '',
    authDomain: ''
  }
};

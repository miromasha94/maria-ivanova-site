/* Two formats for psychologists. Loaded from the existing shared Tilda asset. */
(function () {
  'use strict';
  const currentScript = document.currentScript;
  const assetBase = new URL('.', currentScript.src);
  const template = "<section class=\"mi-formats\" aria-labelledby=\"%TITLE_ID%\">\n <div class=\"mi-formats__inner\">\n  <p class=\"mi-formats__eyebrow\">Психологам · (Не)психолог в блоге</p>\n  <h2 id=\"%TITLE_ID%\">Ваш способ двигаться<br>в блоге</h2>\n  <p class=\"mi-formats__intro\">Для психологов, которые хотят развивать блог, понятнее рассказывать о своей работе и находить клиентов. Можно двигаться вместе со мной и группой — или самостоятельно, с лекцией и рабочей тетрадью.</p>\n  <div class=\"mi-formats__grid\">\n   <article class=\"mi-formats__card\">\n    <p class=\"mi-formats__tag\">Самостоятельно · в своём темпе</p>\n    <h3>Лекция<br>и рабочая тетрадь</h3>\n    <p>Если вы хотите самостоятельно собрать систему продвижения и выбрать действия, которые подходят вашей практике и ресурсу.</p>\n    <ul><li>Лекция с объяснениями, примерами и упражнениями.</li><li>Рабочая тетрадь: 29 страниц, 7 разделов, вопросы и чек-листы.</li><li>Telegram-бот, который помогает пройти тетрадь по шагам и собрать личную карточку.</li></ul>\n    <p class=\"mi-formats__note\">Без живых встреч и личной обратной связи Марии.</p>\n    <p class=\"mi-formats__price\">1 900 ₽ / 20 €</p>\n    <div class=\"mi-formats__action\"><a class=\"mi-formats__button\" href=\"%WORKBOOK_URL%\">Подробнее о лекции и тетради →</a></div>\n   </article>\n   <article class=\"mi-formats__card mi-formats__card--group\">\n    <p class=\"mi-formats__tag\">Вместе со мной · с обратной связью</p>\n    <h3>Группа<br>«(Не)психолог в блоге»</h3>\n    <p>Если вам важны живые встречи, поддержка и возможность разбирать свой блог вместе со мной.</p>\n    <ul><li>Совместная работа над позиционированием, контентом и продвижением.</li><li>Обратная связь по вашим задачам и публикациям.</li><li>Поддержка группы в процессе изменений.</li></ul>\n    <p class=\"mi-formats__note\">Программа, условия и информация о наборе — на странице группы.</p>\n    <div class=\"mi-formats__action\"><a class=\"mi-formats__button\" href=\"%GROUP_URL%\">Подробнее о группе →</a></div>\n   </article>\n  </div>\n </div>\n</section>\n";
  function ensureStyle(name) {
    const href = new URL(name, assetBase).href;
    const existing = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).find(link => link.href === href);
    if (existing && existing.sheet) return Promise.resolve();
    const link = existing || document.createElement('link');
    const ready = new Promise(resolve => { link.addEventListener('load', resolve, {once: true}); link.addEventListener('error', resolve, {once: true}); });
    if (!existing) { link.rel = 'stylesheet'; link.href = href; document.head.appendChild(link); }
    return ready;
  }
  function makeChooser(id, group, workbook) {
    return template.replaceAll('%TITLE_ID%', id).replaceAll('%GROUP_URL%', group).replaceAll('%WORKBOOK_URL%', workbook);
  }
  function init() {
    const main = document.querySelector('main');
    const groupHero = main && main.querySelector('.hero:not(.workbook-hero)');
    const isGroupPage = Boolean(main && groupHero && main.querySelector('.psychologists-program'));
    const homeSection = document.querySelector('#psychologists');
    const isHomePage = Boolean(homeSection && !isGroupPage);
    if (!isHomePage && !isGroupPage) return;
    const official = /^(www\.)?ivanovamashu\.ru$/.test(location.hostname);
    const groupPage = official ? '/psychologists' : 'psychologists.html';
    const workbookPage = official ? '/workbook' : 'workbook.html';
    if (isGroupPage) {
      // Лекция и тетрадь теперь на отдельной странице: старые ссылки #self-study ведём туда.
      if (location.hash === '#self-study' || location.hash === '#workbook-buy') { location.replace(workbookPage); return; }
      if (!document.getElementById('psychologists-group')) groupHero.id = 'psychologists-group';
      return;
    }
    ensureStyle('psychologists-formats.css');
    if (!homeSection.querySelector('.mi-formats')) {
      homeSection.classList.add('mi-formats-home-host');
      homeSection.innerHTML = makeChooser('mi-formats-home-title', groupPage, workbookPage);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true}); else init();
})();


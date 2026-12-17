document.addEventListener('DOMContentLoaded',()=>{
  const fitHeading=document.querySelector('.psychologists-fit h2 em');
  if(fitHeading) fitHeading.textContent='если вам это знакомо';
  const program=document.querySelector('.psychologists-weeks');
  if(program) program.innerHTML=`
    <article class="psychologists-week"><span>01</span><div><h3>Идентификация и границы</h3><p>Разбираемся со страхом оценки и определяем, о чём вы как специалист. Исследуем ваши темы в блоге, для кого вы, границу между искренностью и «обнажёнкой», этику в контенте.</p><p><b>Результат:</b> понятное позиционирование и меньше тревоги о том, «что скажут коллеги или родственники».</p></div></article>
    <article class="psychologists-week"><span>02</span><div><h3>Упаковка профиля и смысловые хайлайты</h3><p>Собираем профиль так, чтобы клиент понимал, кто вы, как работаете и как к вам записаться, за несколько секунд. Проектируем путь от просмотра контента до записи на консультацию.</p><p><b>Результат:</b> готовая структура профиля и понятная простая воронка записи.</p></div></article>
    <article class="psychologists-week"><span>03</span><div><h3>Форматы и контент без надрыва</h3><p>Учимся говорить о профессиональном живым языком, ищем комфортный стиль, разбираем карусели, Reels и работу с ИИ. Собираем реалистичный контент-план из вашего текущего ресурса.</p><p><b>Результат:</b> первые готовые материалы и понятная связка форматов.</p></div></article>
    <article class="psychologists-week"><span>04</span><div><h3>Продвижение и клиенты</h3><p>Обсуждаем алгоритмы Instagram, этичное продвижение и продажи. Собираем стратегию привлечения своей аудитории и записи на консультации.</p><p><b>Результат:</b> план действий на ближайший месяц.</p></div></article>
    <article class="psychologists-week"><span>05</span><div><h3>Единая система и итоги</h3><p>Соединяем позиционирование, профиль, контент, продвижение и путь клиента в работающую систему блога. Подводим итоги и собираем план, который вы сможете поддерживать дальше.</p><p><b>Результат:</b> целостная стратегия, контент-план и понимание, как продолжать проявляться и набирать клиентов после группы.</p></div></article>`;

  /* Поток с 13 апреля 2027: 5 встреч, 3 видеоурока, 2 подкаста */
  const START='Следующий поток — с 13 апреля · 5 встреч · по вторникам · 16:00–18:00 по Испании · 17:00–19:00 МСК';
  document.querySelectorAll('.psychologists-start').forEach(el=>{if(!el.closest('.workbook-hero'))el.textContent=START;});
  document.querySelectorAll('#psychologists-group .psychologists-price, .hero:not(.workbook-hero) .psychologists-price').forEach(el=>{el.textContent='19 900 ₽ до 1 апреля · далее 24 900 ₽';});
  const programTop=document.querySelector('.psychologists-program-top');
  if(programTop){const h=programTop.querySelector('h2');if(h)h.innerHTML='Программа<br><em>из 5 встреч</em>';const p=programTop.querySelector('p');if(p)p.textContent='Пять встреч раз в неделю, видеоуроки и подкасты между встречами и моя включённость в контент каждого участника на протяжении всего потока.';}
  const included=[...document.querySelectorAll('.psychologists-included')].find(el=>!el.closest('.workbook-page,#self-study'));
  if(included)included.innerHTML=`<article><span>01</span><div><h3>5 живых встреч</h3><p>Встречаемся раз в неделю, чтобы разбирать ваши задачи, пробовать новое и собирать устойчивую систему.</p></div></article><article><span>02</span><div><h3>3 видеоурока</h3><p>Короткие уроки с опорой на практику: можно смотреть в своём темпе и возвращаться к материалу во время работы.</p></div></article><article><span>03</span><div><h3>2 подкаста</h3><p>Дополнительные выпуски, которые можно слушать между встречами, чтобы глубже погрузиться в тему.</p></div></article><article><span>04</span><div><h3>Включённость на весь поток</h3><p>Я остаюсь рядом с контентом каждого участника: помогаю увидеть, что работает, и находить следующий шаг.</p></div></article><article><span>05</span><div><h3>Камерная группа</h3><p>До 10 психологов — достаточно пространства, чтобы быть замеченным и получить обратную связь.</p></div></article>`;
  const resultEm=[...document.querySelectorAll('.psychologists-result h2')].find(h=>/2 месяца/.test(h.textContent));
  if(resultEm)resultEm.innerHTML='Что будет<br><em>после группы</em>';
  const signup=document.querySelector('#signup');
  if(signup){
    const prices=signup.querySelector('.psychologists-offer-prices');
    if(prices)prices.innerHTML='<div class="psychologists-early-price"><span>Стоимость участия</span><strong style="white-space:normal">19&nbsp;900&nbsp;₽ за 5 встреч</strong><small>при оплате до 1 апреля</small></div><div class="psychologists-full-price" style="margin-top:24px;margin-bottom:0"><span>При оплате со 2 апреля</span><s style="text-decoration:none;white-space:normal">24&nbsp;900&nbsp;₽</s></div>';
    const sched=signup.querySelector('.psychologists-offer-schedule');
    if(sched)sched.innerHTML='<strong>Старт потока — 13 апреля.</strong><span>5 встреч по вторникам · 16:00–18:00 по Испании · 17:00–19:00 МСК</span>';
  }
  const carousel=document.querySelector('.psychologists-carousel');
  if(!carousel)return;
  document.querySelectorAll('[data-carousel-direction]').forEach(button=>button.addEventListener('click',()=>{
    const card=carousel.querySelector('figure');
    const gap=parseFloat(getComputedStyle(carousel).gap)||0;
    const step=(card?.getBoundingClientRect().width||300)+gap;
    carousel.scrollBy({left:step*Number(button.dataset.carouselDirection),behavior:'smooth'});
  }));
});

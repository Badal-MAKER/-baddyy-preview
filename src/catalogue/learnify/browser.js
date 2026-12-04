export function runLearnify() {
  for (const root of document.querySelectorAll('[data-learnify]')) {
    if (root.dataset.ready) continue;
    root.dataset.ready = 'true';
    const one = name => root.querySelector('[data-lf-' + name + ']');
    const all = name => Array.from(root.querySelectorAll('[data-lf-' + name + ']'));
    const ru = root.lang === 'ru';
    const t = (en, russian) => ru ? russian : en;
    const search = one('search');
    const results = one('results');
    const resultItems = Array.from(results.querySelectorAll('a'));
    search.addEventListener('input', () => {
      const query = search.value.toLowerCase().trim();
      results.hidden = !query;
      for (const link of resultItems) link.hidden = !query || !link.textContent.toLowerCase().includes(query);
      one('no-results').hidden = resultItems.some(link => !link.hidden);
      search.setAttribute('aria-expanded', String(!results.hidden));
    });
    search.addEventListener('keydown', event => {
      if (event.key === 'Escape') { results.hidden = true; search.setAttribute('aria-expanded','false'); }
    });

    for (const tab of all('level-button')) {
      tab.addEventListener('click', () => {
        for (const other of all('level-button')) other.setAttribute('aria-pressed', String(other === tab));
        for (const row of all('level-panel')) row.hidden = row.dataset.lfLevelPanel !== tab.dataset.lfLevelButton;
      });
    }

    for (const button of all('course-level')) button.addEventListener('click', () => {
      for (const other of all('course-level')) other.setAttribute('aria-pressed',String(button===other));
      for (const course of all('course')) course.hidden = Boolean(button.dataset.lfCourseLevel && button.dataset.lfCourseLevel !== course.dataset.lfCourse);
    });
    for (const anchor of root.querySelectorAll('a[href^="#lf-"]')) anchor.addEventListener('click',event => {
      const target = root.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({block:'start'});
    });

    const expertise = one('expertise');
    const format = one('format');
    function filterMentors() {
      let total = 0;
      for (const card of all('mentor')) {
        card.hidden = Boolean(expertise.value && card.dataset.expertise !== expertise.value ||
          format.value && !card.dataset.formats.split(' ').includes(format.value));
        if (!card.hidden) total++;
      }
      one('mentor-status').textContent = t('Mentors shown: ', 'Найдено наставников: ') + total;
    }
    expertise?.addEventListener('change', filterMentors);
    format?.addEventListener('change', filterMentors);

    const seats = one('seats');
    if (seats) {
      const currency = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
      const update = () => {
        const min = Number(seats.min);
        const max = Number(seats.max);
        const valid = seats.value !== '' && seats.validity.valid;
        one('team-total').textContent = valid ? currency.format(seats.valueAsNumber * 19) : '—';
        one('enterprise-total').textContent = valid ? currency.format(seats.valueAsNumber * 29) : '—';
        one('seat-status').textContent = valid ? t('Monthly example for ', 'Пример за месяц для ') + seats.value + t(' learners', ' участников') :
          t('Enter a team size from ', 'Введите размер команды от ') + min + '–' + max;
      };
      for (const nudge of all('seat-step')) nudge.addEventListener('click', () => {
        seats.value = String(Math.max(Number(seats.min), Math.min(Number(seats.max), (seats.valueAsNumber || 25) + Number(nudge.dataset.lfSeatStep))));
        update();
      });
      seats.addEventListener('input', update);
      update();
    }

    for (const action of all('request')) action.addEventListener('click', () => {
      const status = one('request-status');
      status.textContent = t('Demo only. No request or payment was sent.', 'Демо. Заявка и оплата не отправлены.');
      status.focus();
    });

    const progress = one('progress');
    if (progress) {
      const key = 'learnify-demo-progress';
      let done = 2;
      try {
        const saved = localStorage.getItem(key);
        if (saved === '3') done = 3;
      } catch {
        // Sandboxed previews can still show progress during the current visit.
      }
      function renderProgress() {
        const complete = done === 3;
        progress.value = done;
        one('progress-label').textContent = Math.round(done / 3 * 100) + '% · ' + done + '/3';
        one('module-state').textContent = complete ? t('Completed','Завершён') : t('In progress','В процессе');
        one('complete').disabled = complete;
        one('certificate-lock').hidden = complete;
        one('certificate').hidden = !complete;
      }
      one('complete').addEventListener('click', () => {
        done = 3;
        try { localStorage.setItem(key,'3'); } catch { /* Optional storage */ }
        renderProgress();
      });
      renderProgress();
    }
  }
}

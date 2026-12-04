export function runClarity() {
  for (const root of document.querySelectorAll('[data-clarity]')) {
    if (root.dataset.ready) continue;
    root.dataset.ready = 'true';
    const get = name => root.querySelector('[data-' + name + ']');
    const ru = root.lang === 'ru';
    const t = (en, russian) => ru ? russian : en;
    const query = get('query');
    const location = get('location');
    const doctor = get('doctor');
    const options = Array.from(doctor.options).slice(1);
    const locale = ru ? 'ru-RU' : 'en-US';
    const dateFormat = new Intl.DateTimeFormat(locale, {weekday:'short', day:'numeric', month:'short'});
    const weekday = new Intl.DateTimeFormat(locale, {weekday:'short'});
    const times = ['09:00','09:40','10:20','11:00','14:30','15:10','16:00','17:20'];
    const dates = Array.from({length:6}, (_, index) => {
      const day = new Date();
      day.setDate(day.getDate() + index);
      return day;
    });
    let mode = 'clinic';
    let date = 0;
    let time = '';
    const button = (label, handler) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.textContent = label;
      node.addEventListener('click', handler);
      return node;
    };
    function filter() {
      const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const selected = doctor.value;
      const matches = options.filter(option =>
        (mode === 'video' ? option.dataset.video === 'true' : !location.value || option.dataset.location === location.value) &&
        words.every(word => option.dataset.search.toLowerCase().includes(word)));
      const visible = new Set(matches.map(option => option.value));
      root.querySelectorAll('[data-directory-item]').forEach(card => {
        card.hidden = !visible.has(card.dataset.directoryItem);
      });
      doctor.replaceChildren(doctor.options[0], ...matches);
      doctor.value = matches.some(option => option.value === selected) ? selected : (matches[0]?.value || '');
      get('search-result').textContent = matches.length
        ? t('Matching options: ', 'Найдено вариантов: ') + matches.length
        : t('No matches. Try a different search or location.', 'Совпадений нет. Измените запрос или район.');
      reset();
    }
    function reset() {
      time = '';
      get('booking-status').textContent = '';
      render();
    }
    function render() {
      const option = doctor.selectedOptions[0];
      const chosen = Boolean(doctor.value);
      get('doctor-name').textContent = chosen ? option.dataset.name : t('Select a clinician or service', 'Выберите специалиста или услугу');
      get('doctor-details').textContent = chosen ? option.dataset.details : '';
      const profile = get('profile-link');
      profile.hidden = !chosen;
      if (chosen) profile.href = option.dataset.profile;
      get('avatar').textContent = chosen ? option.dataset.initials : '+';
      get('dates').replaceChildren(...dates.map((day, index) => {
        const node = button('', () => { date = index; reset(); get('dates').children[index].focus(); });
        const label = document.createElement('span');
        label.textContent = weekday.format(day);
        node.append(label, String(day.getDate()));
        node.setAttribute('aria-label', dateFormat.format(day));
        node.setAttribute('aria-pressed', String(index === date));
        node.disabled = !chosen;
        return node;
      }));
      const slots = times.map((value, index) => {
        const node = button(value, () => { time = value; get('booking-status').textContent = ''; render(); get('slots').children[index].focus(); });
        node.disabled = !chosen || (index + date + options.indexOf(option) + (mode === 'video' ? 1 : 0)) % 3 === 0;
        node.setAttribute('aria-pressed', String(value === time));
        return node;
      });
      get('slots').replaceChildren(...slots);
      get('slot-count').textContent = t('Available demo times: ', 'Доступно тестовых слотов: ') + slots.filter(node => !node.disabled).length;
      const insured = get('coverage').value === 'insurance';
      const price = insured ? 0 : Number(option?.dataset.price || 120);
      get('estimate').textContent = chosen ? t('Demo estimate: ', 'Тестовая сумма: ') + '$' + price : '';
      get('confirm').disabled = !time || !chosen;
      get('confirm').textContent = time ? t('Confirm ', 'Подтвердить ') + dateFormat.format(dates[date]) + ', ' + time : t('Select a time', 'Выберите время');
    }
    root.querySelectorAll('a[href="#clarity-book"]').forEach(link => link.addEventListener('click', event => {
      event.preventDefault();
      root.querySelector('#clarity-book').scrollIntoView({block:'start'});
      if (!doctor.disabled) doctor.focus({preventScroll:true});
    }));
    query.addEventListener('input', filter);
    location.addEventListener('change', filter);
    doctor.addEventListener('change', reset);
    get('coverage').addEventListener('change', render);
    get('search').addEventListener('click', () => { filter(); doctor.focus(); });
    root.querySelectorAll('[data-tag]').forEach(node => node.addEventListener('click', () => { query.value = node.textContent; filter(); }));
    root.querySelectorAll('[data-mode]').forEach(node => node.addEventListener('click', () => {
      mode = node.dataset.mode;
      root.querySelectorAll('[data-mode]').forEach(tab => tab.setAttribute('aria-pressed', String(tab === node)));
      location.disabled = mode === 'video';
      filter();
    }));
    get('confirm').addEventListener('click', () => {
      get('booking-status').textContent = t('Demo confirmation only. No appointment was booked.', 'Демо-подтверждение. Запись в клинику не создана.');
    });
    get('accessibility').addEventListener('click', () => {
      const active = root.classList.toggle('clarity-large');
      get('accessibility').setAttribute('aria-pressed', String(active));
    });
    get('nurse').addEventListener('click', () => {
      const panel = get('chat');
      panel.hidden = !panel.hidden;
      get('nurse').setAttribute('aria-expanded', String(!panel.hidden));
    });
    const coverageTable = get('table-coverage');
    coverageTable?.addEventListener('change', () => {
      root.querySelectorAll('[data-table-price]').forEach(cell => {
        cell.textContent = '$' + (coverageTable.value === 'insurance' ? '0' : cell.dataset.tablePrice);
      });
    });
    const replies = {
      format:t('Choose In-clinic visit or Video visit to compare the demo options.','Выберите приём в клинике или видеовизит, чтобы сравнить демо-варианты.'),
      billing:t('Switch between insurance and self-pay to see the sample estimate.','Переключите страховку и самооплату, чтобы увидеть тестовую сумму.'),
      hours:t('The sample clinic hours are 07:00–22:00.','Тестовые часы работы клиники — 07:00–22:00.'),
    };
    root.querySelectorAll('[data-chat-topic]').forEach(node => node.addEventListener('click', () => {
      get('chat-answer').textContent = replies[node.dataset.chatTopic] || '';
    }));
    filter();
  }
}

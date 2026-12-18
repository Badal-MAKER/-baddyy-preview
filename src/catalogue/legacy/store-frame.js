// Демо магазина — статические страницы в iframe. Переход по ссылке внутри iframe по умолчанию добавляет запись
// в общую историю вкладки: после закрытия демо «Назад» проходил по невидимым страницам. Ссылки своего сайта
// открываются через location.replace — история вкладки не растёт, и демо закрывается обычным history.back().
export function keepFrameOutOfHistory(frame, beforeRouter = false) {
  try {
    const win = frame?.contentWindow;
    const doc = frame?.contentDocument;
    if (!win || !doc || doc.documentElement.dataset.siteHistory) return;
    doc.documentElement.dataset.siteHistory = 'replace';
    doc.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof win.Element ? event.target.closest('a[href]') : null;
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      const url = new URL(link.href, doc.baseURI);
      if (url.origin !== win.location.origin) return;
      event.preventDefault();
      win.location.replace(url.href);
    }, beforeRouter);
  } catch {}
}

import { g as getState, aE as importSite, aq as notify } from '../index-BIh05mbW.js';
import { ProjectArchiveError, readProjectArchive } from './project-archive.js';

const messages = {
  ru: {
    button: 'Импорт ZIP', working: 'Читаем ZIP…',
    invalid: 'Не удалось прочитать ZIP. Проверьте, что это целый архив Baddyy.',
    missing: 'В архиве нет редактируемого site.json.',
    ambiguous: 'В архиве несколько файлов проекта. Импортируйте нужный site.json отдельно.',
    size: 'ZIP должен быть не больше 64 МБ, а site.json — не больше 8 МБ.',
    browser: 'Браузер не умеет распаковать этот ZIP. Извлеките site.json и импортируйте его отдельно.'
  },
  en: {
    button: 'Import ZIP', working: 'Reading ZIP…',
    invalid: 'Could not read the ZIP. Check that it is a complete Baddyy archive.',
    missing: 'No editable site.json was found in the archive.',
    ambiguous: 'The ZIP contains several project files. Import the intended site.json separately.',
    size: 'The ZIP must be at most 64 MB and site.json at most 8 MB.',
    browser: 'This browser cannot unpack this ZIP. Extract site.json and import it separately.'
  }
};
const copy = () => messages[getState().lang === 'ru' ? 'ru' : 'en'];

export function installProjectArchiveImport() {
  const root = document.getElementById('root');
  if (!root) return;
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.zip,application/zip,application/x-zip-compressed';
  picker.hidden = true;
  document.body.append(picker);

  const button = document.createElement('button');
  button.type = 'button';
  let busy = false;
  function updateButton() {
    const label = busy ? copy().working : copy().button;
    if (button.textContent !== label) button.textContent = label;
    button.disabled = busy;
  }
  function mount() {
    const start = root.querySelector('#start-title')?.closest('section');
    const existing = [...(start?.querySelectorAll('button') ?? [])]
      .find(control => ['Импорт site.json', 'Import site.json'].includes(control.textContent.trim()));
    if (!existing) return;
    if (button.previousElementSibling !== existing) {
      button.className = existing.className;
      existing.after(button);
    }
    updateButton();
  }
  button.addEventListener('click', () => picker.click());
  picker.addEventListener('change', async () => {
    const file = picker.files?.[0];
    picker.value = '';
    if (!file || busy) return;
    busy = true;
    updateButton();
    try {
      if (file.size > 64 * 1024 * 1024) throw new ProjectArchiveError('size');
      const source = await readProjectArchive(new Uint8Array(await file.arrayBuffer()));
      const error = await importSite(source);
      if (error) notify(error);
    } catch (error) {
      const message = error instanceof ProjectArchiveError ? copy()[error.code] : null;
      notify(message || copy().invalid);
    } finally {
      busy = false;
      updateButton();
    }
  });
  new MutationObserver(mount).observe(root, { childList: true, subtree: true, characterData: true });
  mount();
}

installProjectArchiveImport();

import { g as getState, aq as notify, importPortableProject } from './core-api';
import { ProjectArchiveError, readProjectArchive } from './project-archive.js';
import { baseLang, localize } from '../app/i18n';

const messages = {
  ru: {
    button: 'Импорт проекта', working: 'Читаем файл…',
    invalid: 'Не удалось прочитать ZIP. Проверьте, что это целый архив Baddy site builder.',
    missing: 'В архиве нет редактируемого site.json.',
    ambiguous: 'В архиве несколько файлов проекта. Импортируйте нужный site.json отдельно.',
    size: 'ZIP должен быть не больше 64 МБ, а site.json — не больше 8 МБ.',
    browser: 'Браузер не умеет распаковать этот ZIP. Извлеките site.json и импортируйте его отдельно.'
  },
  en: {
    button: 'Import project', working: 'Reading file…',
    invalid: 'Could not read the ZIP. Check that it is a complete Baddy site builder archive.',
    missing: 'No editable site.json was found in the archive.',
    ambiguous: 'The ZIP contains several project files. Import the intended site.json separately.',
    size: 'The ZIP must be at most 64 MB and site.json at most 8 MB.',
    browser: 'This browser cannot unpack this ZIP. Extract site.json and import it separately.'
  }
};
const copy = () => localize(getState().lang, messages[baseLang(getState().lang)]);

function jsonImportButton(root) {
  const start = root.querySelector('#start-title')?.closest('section');
  return [...(start?.querySelectorAll('button') ?? [])]
    .find(control => ['Импорт site.json', 'Import site.json'].includes(control.textContent.trim()));
}

function handOffToJsonImport(root, source) {
  const control = jsonImportButton(root);
  const platform = getState().platform;
  if (!control || !platform || typeof platform.pickFile !== 'function') return false;
  const pickFile = platform.pickFile;
  let consumed = false;
  platform.pickFile = accept => {
    if (consumed || !accept.includes('application/json')) return pickFile.call(platform, accept);
    consumed = true;
    const bytes = new TextEncoder().encode(source);
    return Promise.resolve({ name: 'site.json', bytes });
  };
  try {
    control.click();
  } finally {
    platform.pickFile = pickFile;
  }
  return consumed;
}

async function readProjectFile(file) {
  if (file.size > 8 * 1024 * 1024) throw new ProjectArchiveError('size');
  return file.text();
}

export function installProjectArchiveImport() {
  const root = document.getElementById('root');
  if (!root) return;
  const picker = document.createElement('input');
  picker.type = 'file';
  picker.accept = '.zip,.json,application/json,application/zip,application/x-zip-compressed';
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
    const existing = jsonImportButton(root);
    if (!existing) return;
    if (button.previousElementSibling !== existing) {
      button.className = existing.className;
      existing.after(button);
      existing.hidden = true;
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
      if (/\.json$/i.test(file.name) || file.type === 'application/json') {
        const api = globalThis.BaddyyTransfer;
        const data = await api.load(file);
        if (data?.format === api.format) {
          await importPortableProject(api.parse(data));
        } else if (!handOffToJsonImport(root, await readProjectFile(file))) {
          notify(copy().invalid);
        }
      } else {
        const source = await readProjectArchive(new Uint8Array(await file.arrayBuffer()));
        if (!handOffToJsonImport(root, source)) notify(copy().invalid);
      }
    } catch (error) {
      const message = error instanceof ProjectArchiveError ? copy()[error.code] : null;
      notify(message || error.message || copy().invalid);
    } finally {
      busy = false;
      updateButton();
    }
  });
  new MutationObserver(mount).observe(root, { childList: true, subtree: true, characterData: true });
  mount();
}

installProjectArchiveImport();

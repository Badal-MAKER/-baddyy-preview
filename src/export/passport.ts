import type { ExportTarget, FileMap } from './files';

export interface ExportPassportOptions {
  target: ExportTarget;
  language: string;
  qaErrors: number;
  update?: boolean;
}

const targets = {
  html: {
    plan: 'Free',
    projectFile: 'src/site.json',
    requirements: {
      ru: 'Статический хостинг в корне домена. CSS уже собран.',
      en: 'Static hosting at the domain root. CSS is already compiled.'
    },
    forms: {
      ru: 'Без обработчика форма может открыть почтовое приложение. Серверная доставка требует настроенного endpoint.',
      en: 'Without an endpoint, a form may open the visitor’s email app. Server delivery requires a configured endpoint.'
    }
  },
  php: {
    plan: 'Pro',
    projectFile: 'data/site.json',
    requirements: {
      ru: 'PHP 8.1+. Для SQLite нужно PDO SQLite. Защитите data/ и сохраните её при обновлении.',
      en: 'PHP 8.1+. SQLite requires PDO SQLite. Protect data/ and keep it when updating.'
    },
    forms: {
      ru: 'Обработка заявок работает на сервере после настройки хостинга. Проверьте тестовую отправку перед публикацией.',
      en: 'The server handles submissions once hosting is configured. Test a submission before publishing.'
    }
  },
  next: {
    plan: 'Studio',
    projectFile: 'content/site.json',
    requirements: {
      ru: 'Node.js 20.9+ или Docker. Для хранения заявок и данных /admin нужен постоянный диск.',
      en: 'Node.js 20.9+ or Docker. Leads and /admin data require persistent storage.'
    },
    forms: {
      ru: 'Проверьте маршрут приёма заявок и настройку хранилища после запуска production-сборки.',
      en: 'Check the submission route and storage configuration after starting the production build.'
    }
  }
};

export function passportCopy(target: ExportTarget, language: string, update = false) {
  const config = targets[target];
  const lang = language === 'ru' ? 'ru' : 'en';
  const copy = {
    plan: config.plan,
    projectFile: config.projectFile,
    requirements: config.requirements[lang],
    forms: config.forms[lang]
  };
  if (update && target === 'php') {
    copy.requirements = lang === 'ru'
      ? 'Только для установленной PHP-версии этого же проекта. Сделайте резервную копию и сохраните data/config.php и живые данные.'
      : 'For an existing PHP deployment of this project only. Back up and preserve data/config.php and live data.';
  }
  return copy;
}

export function addExportPassport(files: FileMap, { target, language, qaErrors, update = false }: ExportPassportOptions) {
  const copy = passportCopy(target, language, update);
  const report = {
    schemaVersion: 1,
    target,
    archiveType: update ? 'update' : 'full',
    minimumPlan: copy.plan,
    launchRequirements: copy.requirements,
    formRequirements: copy.forms,
    projectFile: files.has(copy.projectFile) ? copy.projectFile : null,
    preflight: { editorQaErrors: qaErrors },
    files: [...files.keys(), 'export-report.json'].sort()
  };
  files.set('export-report.json', JSON.stringify(report, null, 2) + '\n');
  const readme = files.get('README.md');
  if (typeof readme === 'string') {
    const ru = language === 'ru';
    files.set('README.md', readme.trimEnd() + '\n\n' + [
      ru ? '## Паспорт экспорта' : '## Export passport',
      '',
      copy.requirements,
      copy.forms,
      ru ? 'Список файлов и результат проверки редактора: `export-report.json`.'
         : 'See `export-report.json` for the file list and editor QA result.'
    ].join('\n') + '\n');
  }
}

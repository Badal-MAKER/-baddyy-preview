/** Hosting guides and copy-paste redirect/HTTPS snippets for each export target. */
import type { DnsPlan, DomainCheck, HostingId } from './domain';

export type ExportKind = 'html' | 'php' | 'next';

export interface Step { ru: string; en: string }
export interface Snippet { file: string; lang: string; code: string }
export interface PublishGuide { steps: Step[]; snippets: Snippet[]; compatible: boolean; warning?: Step }

export const COMPATIBLE: Record<ExportKind, HostingId[]> = {
  html: ['static-generic', 'netlify', 'cloudflare-pages', 'github-pages', 'vercel', 'shared-php', 'vps'],
  php: ['shared-php', 'vps'],
  next: ['vercel', 'vps'],
};

function apacheRedirect(plan: DnsPlan): string {
  const target = plan.canonical.replace('https://', '');
  return `# HTTPS + canonical host (${target}) — add to the top of .htaccess
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^${target.replace(/\./g, '\\.')}$ [NC]
RewriteRule ^ https://${target}%{REQUEST_URI} [L,R=301]
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"`;
}

function nginxConf(check: DomainCheck, plan: DnsPlan, kind: ExportKind): string {
  const target = plan.canonical.replace('https://', '');
  const other = plan.redirectFrom;
  const body = kind === 'next'
    ? `  location / { proxy_pass http://127.0.0.1:3000; proxy_set_header Host $host; proxy_set_header X-Forwarded-For $remote_addr; proxy_set_header X-Forwarded-Proto https; }`
    : kind === 'php'
      ? `  root /var/www/site;\n  index index.php index.html;\n  location ~ ^/(data|inc)/ { deny all; }\n  location = /sitemap.xml { rewrite ^ /sitemap.php last; }\n  location / { try_files $uri $uri/ @items; }\n  location @items { rewrite ^/(?:([a-z]{2})/)?([a-z0-9-]+)/([a-z0-9-]+)/?$ /$1/$2/item.php?slug=$3 last; }\n  location ~ \\.php$ { include fastcgi_params; fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name; fastcgi_pass unix:/run/php/php8.3-fpm.sock; }`
      : `  root /var/www/site;\n  index index.html;\n  error_page 404 /404.html;\n  location / { try_files $uri $uri/ =404; }`;
  return `server { listen 80; server_name ${target}${other ? ' ' + other : ''}; return 301 https://${target}$request_uri; }
${other ? `server { listen 443 ssl http2; server_name ${other}; ssl_certificate /etc/letsencrypt/live/${check.apex}/fullchain.pem; ssl_certificate_key /etc/letsencrypt/live/${check.apex}/privkey.pem; return 301 https://${target}$request_uri; }\n` : ''}server {
  listen 443 ssl http2;
  server_name ${target};
  ssl_certificate /etc/letsencrypt/live/${check.apex}/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/${check.apex}/privkey.pem;
  add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
${body}
}
# Certificate: sudo certbot --nginx -d ${check.apex}${check.isSubdomain ? '' : ` -d ${check.www}`}`;
}

export function publishGuide(kind: ExportKind, hosting: HostingId, check: DomainCheck, plan: DnsPlan): PublishGuide {
  const compatible = COMPATIBLE[kind].includes(hosting);
  const target = plan.canonical;
  const snippets: Snippet[] = [];
  const steps: Step[] = [];
  const dns: Step = { ru: `В панели регистратора домена создайте DNS-записи из таблицы ниже и удалите старые A/AAAA/CNAME для этих имён.`, en: 'At your domain registrar create the DNS records from the table below and remove old A/AAAA/CNAME records for these names.' };
  switch (hosting) {
    case 'netlify':
    case 'cloudflare-pages':
    case 'vercel':
    case 'github-pages':
      steps.push(
        { ru: `Распакуйте ZIP и загрузите содержимое в ${hosting} (перетащите папку в панель или подключите Git-репозиторий).`, en: `Unzip and upload the contents to ${hosting} (drag the folder into the dashboard or connect a Git repository).` },
        { ru: `В настройках проекта добавьте домены ${check.apex}${check.isSubdomain ? '' : ` и ${check.www}`}; основным сделайте ${target.replace('https://', '')}.`, en: `In project settings add ${check.apex}${check.isSubdomain ? '' : ` and ${check.www}`}; make ${target.replace('https://', '')} primary.` },
        dns,
        { ru: 'Сертификат HTTPS выпускается автоматически (Let’s Encrypt) после проверки DNS — обычно 5–30 минут. Включите «Force HTTPS».', en: 'The HTTPS certificate is issued automatically (Let’s Encrypt) once DNS verifies — usually 5–30 minutes. Enable “Force HTTPS”.' },
      );
      if (hosting === 'netlify' || hosting === 'cloudflare-pages') snippets.push({ file: '_redirects', lang: 'text', code: plan.redirectFrom ? `https://${plan.redirectFrom}/* ${target}/:splat 301!` : '' });
      if (hosting === 'vercel' && kind !== 'next') snippets.push({ file: 'vercel.json', lang: 'json', code: JSON.stringify({ cleanUrls: false, trailingSlash: true }, null, 2) });
      break;
    case 'shared-php':
    case 'static-generic':
      steps.push(
        dns,
        { ru: 'Через файловый менеджер или FTP загрузите содержимое ZIP в корневую папку сайта (public_html / httpdocs).', en: 'Upload the ZIP contents to the web root (public_html / httpdocs) via the file manager or FTP.' },
        { ru: 'В панели хостинга включите бесплатный SSL (Let’s Encrypt / AutoSSL) для обоих имён.', en: 'Enable free SSL (Let’s Encrypt / AutoSSL) for both names in the hosting panel.' },
        { ru: 'Когда https:// открывается без предупреждений — добавьте правила редиректа ниже в начало .htaccess.', en: 'When https:// opens without warnings, add the redirect rules below to the top of .htaccess.' },
      );
      if (kind === 'php') steps.push({ ru: 'Убедитесь, что версия PHP ≥ 8.1 и папка data/ доступна PHP для записи. Откройте /admin/ и введите код установки.', en: 'Make sure PHP ≥ 8.1 and data/ is writable by PHP. Open /admin/ and enter the setup token.' });
      snippets.push({ file: '.htaccess', lang: 'apache', code: apacheRedirect(plan) });
      break;
    case 'vps':
      steps.push(
        dns,
        { ru: kind === 'next' ? 'Скопируйте проект на сервер, выполните npm install && npm run build и запустите npm start через systemd или Docker (Dockerfile в архиве). Папку data/ смонтируйте как постоянный том.' : 'Скопируйте файлы в /var/www/site.', en: kind === 'next' ? 'Copy the project, run npm install && npm run build and start it with systemd or Docker (Dockerfile included). Mount data/ as a persistent volume.' : 'Copy the files to /var/www/site.' },
        { ru: 'Установите nginx и certbot, вставьте конфигурацию ниже и выпустите сертификат.', en: 'Install nginx and certbot, paste the config below and issue the certificate.' },
      );
      snippets.push({ file: `/etc/nginx/sites-available/${check.apex}`, lang: 'nginx', code: nginxConf(check, plan, kind) });
      break;
  }
  return {
    steps,
    snippets: snippets.filter((s) => s.code),
    compatible,
    warning: compatible ? undefined : { ru: `Экспорт «${kind}» не работает на этом хостинге. Подходят: ${COMPATIBLE[kind].join(', ')}.`, en: `The "${kind}" export does not run on this hosting. Compatible: ${COMPATIBLE[kind].join(', ')}.` },
  };
}

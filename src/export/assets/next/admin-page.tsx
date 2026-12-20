import type { Metadata } from 'next';
import { currentUser, users } from '@/lib/auth';
import { catalogueOutdated, getSite, listBackups, readJson, type LogEntry } from '@/lib/content';
import { formLabels, integrations, LEAD_STATUSES, notifySummary, readAllLeads } from '@/lib/leads';
import { CONFIG } from '@/lib/config';
import type { LText, Section } from '@/lib/core/schema';
import * as A from './actions';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: `Admin · ${CONFIG.adminBrand}`, robots: { index: false, follow: false } };

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? '';

const RU = CONFIG.adminLocale === 'ru';
// Lead contract v1: notification delivery status.
const NOTIFY: Record<string, string> = { ok: RU ? 'Отправлено' : 'Sent', failed: RU ? 'Не доставлено' : 'Not delivered', off: RU ? 'Не настроено' : 'Not set up' };
const NOTIFY_BANNER = (n: number) => (RU ? `Уведомление не доставлено по заявкам: ${n}. Заявки сохранены здесь; проверьте «Интеграции» и почту формы.` : `Notification not delivered for ${n} request(s). The requests are saved here; check Integrations and the form e-mail.`);
const T = (en: string, ru: string) => (RU ? ru : en);
const RETRY: Record<string, string> = {
  ok: T('Notification sent again: delivered.', 'Уведомление отправлено повторно: доставлено.'),
  failed: T('Notification still not delivered. Check Integrations, the form e-mail and RESEND_API_KEY / RESEND_FROM on the server, then retry.', 'Уведомление снова не доставлено. Проверьте «Интеграции», почту формы и RESEND_API_KEY / RESEND_FROM на сервере и повторите.'),
  none: T('Nothing to retry for this request.', 'По этой заявке повторять нечего.'),
  rate: T('Too many retries. Try again in an hour.', 'Слишком много повторов. Попробуйте через час.'),
};
const STATUS: Record<string, string> = { new: T('New', 'Новая'), in_progress: T('In progress', 'В работе'), paid: T('Paid', 'Оплачен'), shipped: T('Shipped', 'Отправлен'), done: T('Done', 'Выполнена'), cancelled: T('Cancelled', 'Отменена') };
const NAV: Record<string, string[]> = {
  catalog: ['dashboard', 'collections', 'leads', 'pages', 'seo', 'integrations', 'users', 'backups', 'log'],
  blog: ['dashboard', 'collections', 'pages', 'seo', 'leads', 'integrations', 'users', 'backups', 'log'],
  landing: ['dashboard', 'pages', 'seo', 'leads', 'collections', 'integrations', 'users', 'backups', 'log'],
};
const ADMIN_ONLY = ['integrations', 'users', 'backups', 'log'];
const LABEL: Record<string, string> = {
  dashboard: T('Dashboard', 'Обзор'), pages: T('Texts', 'Тексты'), collections: T('Content', 'Контент'), seo: 'SEO',
  leads: CONFIG.adminPreset === 'catalog' ? T('Orders', 'Заказы') : T('Leads', 'Заявки'), integrations: T('Integrations & analytics', 'Интеграции и аналитика'),
  users: T('Users', 'Пользователи'), backups: T('Backups', 'Бэкапы'), log: T('Change log', 'Журнал изменений'),
};

/** Every localised text leaf of a section, with its path (for the Texts editor). */
function textLeaves(props: unknown, base = ''): { path: string; value: LText }[] {
  if (!props || typeof props !== 'object') return [];
  if (Array.isArray(props)) return props.flatMap((p, i) => textLeaves(p, base ? `${base}.${i}` : String(i)));
  const o = props as Record<string, unknown>;
  const vals = Object.entries(o);
  if (vals.length && vals.every(([k, v]) => /^[a-z]{2,3}(-[A-Z]{2})?$/.test(k) && typeof v === 'string')) return [{ path: base, value: o as LText }];
  if ('src' in o) return textLeaves(o.alt, `${base}.alt`);
  return vals.flatMap(([k, v]) => textLeaves(v, base ? `${base}.${k}` : k));
}

export default async function Admin({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  let p = one(sp.p) || 'dashboard';
  const err = one(sp.e);
  const ok = one(sp.ok);
  const user = await currentUser();
  const hasUsers = (await users()).length > 0;
  if (!hasUsers) p = 'setup';
  else if (!user) p = 'login';
  else if (ADMIN_ONLY.includes(p) && user.role !== 'admin') p = 'forbidden';
  const site = await getSite();
  const locales = site.meta.locales;
  const outdated = user?.role === 'admin' && await catalogueOutdated();

  const shell = (title: string, body: React.ReactNode) => (
    <div className="adm">
      {user ? (
        <header className="adm-top">
          <strong>{CONFIG.adminBrand}</strong><span className="muted">{site.meta.name}</span>
          <form action={A.logout} className="adm-right"><span className="muted">{user.login} · {user.role}</span> <button className="link">{T('Log out', 'Выйти')}</button></form>
        </header>
      ) : null}
      <div className="adm-wrap">
        {user ? (
          <nav className="adm-side">
            {(NAV[CONFIG.adminPreset] ?? NAV.landing!).filter((n) => !ADMIN_ONLY.includes(n) || user.role === 'admin').map((n) => <a key={n} href={`/admin?p=${n}`} aria-current={p === n ? 'page' : undefined}>{LABEL[n]}</a>)}
            <a href="/" target="_blank" rel="noopener">↗ Site</a>
          </nav>
        ) : null}
        <main className={user ? 'adm-main' : 'adm-main narrow'}>
          {ok ? <p className="flash" role="status">{T('Saved. A backup was created automatically.', 'Сохранено. Резервная копия создана автоматически.')}</p> : null}
          {err ? <p className="err" role="alert">{({ token: T('Invalid setup token.', 'Неверный код установки.'), auth: T('Wrong login or password.', 'Неверный логин или пароль.'), rate: T('Too many attempts. Try again in 15 minutes.', 'Слишком много попыток. Повторите через 15 минут.'), input: T('Check login (3–40 chars), password (12+) and role.', 'Проверьте логин (3–40 символов), пароль (12+) и роль.'), missing: T('Backup not found.', 'Бэкап не найден.') } as Record<string, string>)[err] ?? err}</p> : null}
          {outdated ? (
            <form action={A.catalogueApply} className="card notice">
              <p><strong>{T('A new catalogue version from the editor is available', 'Есть новая версия каталога из редактора')}</strong></p>
              <p className="muted">{T('A backup is made first. Leads, users and integrations are kept. Content edited in /admin (texts, prices, items, SEO) is replaced with the editor version.', 'Перед применением создаётся резервная копия. Заявки, пользователи и интеграции сохраняются. Содержимое, изменённое в /admin (тексты, цены, позиции, SEO), будет заменено версией из редактора.')}</p>
              <button>{T('Apply', 'Применить')}</button>
            </form>
          ) : null}
          <h1>{title}</h1>
          {body}
        </main>
      </div>
    </div>
  );

  switch (p) {
    case 'setup':
      return shell(T('Set up the admin', 'Настройка админки'), (
        <form action={A.setup}>
          <p className="muted">{T('Enter the one-time setup token shown in the editor after export, then create the administrator.', 'Введите одноразовый код установки, показанный в редакторе после экспорта, и создайте администратора.')}</p>
          <label htmlFor="token">Setup token</label><input id="token" name="token" required autoComplete="off" />
          <label htmlFor="login">{T('Login', 'Логин')}</label><input id="login" name="login" required autoComplete="username" />
          <label htmlFor="password">{T('Password (12+)', 'Пароль (12+)')}</label><input id="password" name="password" type="password" minLength={12} required autoComplete="new-password" />
          <button>{T('Create administrator', 'Создать администратора')}</button>
        </form>
      ));
    case 'login':
      return shell(T('Log in', 'Вход'), (
        <form action={A.login}>
          <label htmlFor="login">{T('Login', 'Логин')}</label><input id="login" name="login" required autoComplete="username" />
          <label htmlFor="password">{T('Password', 'Пароль')}</label><input id="password" name="password" type="password" required autoComplete="current-password" />
          <button>{T('Log in', 'Войти')}</button>
        </form>
      ));
    case 'forbidden':
      return shell('403', <p>{T('This section is available to administrators only.', 'Раздел доступен только администраторам.')}</p>);
    case 'pages': {
      const pageId = one(sp.page) || site.pages[0]!.id;
      const page = site.pages.find((x) => x.id === pageId) ?? site.pages[0]!;
      const sections: Section[] = [...(site.layout.header ? [site.layout.header] : []), ...page.sections, ...(site.layout.footer ? [site.layout.footer] : [])];
      return shell(LABEL.pages!, (
        <>
          <p>{site.pages.map((x) => <a key={x.id} className="pill" href={`/admin?p=pages&page=${x.id}`}>{'/' + x.slug}</a>)}</p>
          <form action={A.saveTexts}>
            <input type="hidden" name="page" value={page.id} />
            {sections.map((sec) => (
              <fieldset key={sec.id} className="card"><legend>{sec.type}</legend>
                {textLeaves(sec.props).map((leaf) => locales.map((l) => {
                  const name = `t|${sec.id}|${leaf.path}|${l}`;
                  const v = leaf.value[l] ?? '';
                  return (
                    <div key={name}>
                      <label htmlFor={name}>{leaf.path} <span className="muted">[{l}]</span></label>
                      {v.length > 90 || v.includes('\n') ? <textarea id={name} name={name} defaultValue={v} /> : <input id={name} name={name} defaultValue={v} />}
                    </div>
                  );
                }))}
              </fieldset>
            ))}
            <button>{T('Save', 'Сохранить')}</button>
          </form>
        </>
      ));
    }
    case 'seo':
      return shell('SEO', (
        <form action={A.saveSeo}>
          <table><thead><tr><th>Page</th><th>Title (30–60)</th><th>Description (120–160)</th><th>noindex</th></tr></thead><tbody>
            {site.pages.flatMap((pg) => locales.map((l, li) => (
              <tr key={pg.id + l}>
                <td>/{pg.slug} <span className="muted">{l}</span></td>
                <td><input aria-label={`Title ${pg.slug} ${l}`} name={`${pg.id}|${l}|title`} defaultValue={pg.title[l] ?? ''} maxLength={70} /></td>
                <td><textarea aria-label={`Description ${pg.slug} ${l}`} name={`${pg.id}|${l}|description`} defaultValue={pg.description[l] ?? ''} maxLength={170} /></td>
                <td>{li === 0 ? <input aria-label={`noindex ${pg.slug}`} type="checkbox" name={`${pg.id}|noindex`} defaultChecked={pg.noindex} /> : null}</td>
              </tr>
            )))}
          </tbody></table>
          <button>{T('Save', 'Сохранить')}</button>
        </form>
      ));
    case 'collections': {
      const cid = one(sp.c) || site.collections[0]?.id || '';
      const col = site.collections.find((c) => c.id === cid);
      if (!col) return shell(LABEL.collections!, <p className="muted">{T('No collections in this site.', 'В сайте нет коллекций.')}</p>);
      const editing = 'edit' in sp;
      const it = col.items.find((x) => x.id === one(sp.edit));
      const catField = col.fields.find((f) => f.key === 'category');
      return shell(LABEL.collections!, (
        <>
          <p>{site.collections.map((c) => <a key={c.id} className="pill" href={`/admin?p=collections&c=${c.id}`}>{c.label[site.meta.defaultLocale] ?? c.id}</a>)}</p>
          {editing ? (
            <form action={A.saveItem} className="card">
              <input type="hidden" name="collection" value={col.id} /><input type="hidden" name="id" value={it?.id ?? ''} />
              <label htmlFor="slug">Slug (URL)</label><input id="slug" name="slug" defaultValue={it?.slug ?? ''} pattern="[a-z0-9-]+" required />
              {col.fields.map((f) => {
                const v = it?.data[f.key];
                const label = (f.label[site.meta.defaultLocale] ?? f.key) + (f.required ? ' *' : '');
                if (f.type === 'image') {
                  const img = v as { src?: string; alt?: LText } | undefined;
                  return <div key={f.key}><label htmlFor={`i_${f.key}`}>{label} — path</label><input id={`i_${f.key}`} name={`f_${f.key}_src`} defaultValue={img?.src ?? ''} /><label htmlFor={`a_${f.key}`}>Alt</label><input id={`a_${f.key}`} name={`f_${f.key}_alt`} defaultValue={img?.alt?.[site.meta.defaultLocale] ?? ''} /></div>;
                }
                if (f.localized) return locales.map((l) => <div key={f.key + l}><label htmlFor={`x_${f.key}_${l}`}>{label} [{l}]</label>{f.type === 'richtext' ? <textarea id={`x_${f.key}_${l}`} name={`f_${f.key}_${l}`} rows={8} defaultValue={(v as LText | undefined)?.[l] ?? ''} /> : <input id={`x_${f.key}_${l}`} name={`f_${f.key}_${l}`} defaultValue={(v as LText | undefined)?.[l] ?? ''} />}</div>);
                if (f.type === 'select') return <div key={f.key}><label htmlFor={`x_${f.key}`}>{label}</label><select id={`x_${f.key}`} name={`f_${f.key}`} defaultValue={String(v ?? '')}><option value="" />{(f.options ?? []).map((o) => <option key={o}>{o}</option>)}</select></div>;
                if (f.type === 'boolean') return <label key={f.key}><input type="checkbox" name={`f_${f.key}`} defaultChecked={v === true} style={{ width: 'auto' }} /> {label}</label>;
                return <div key={f.key}><label htmlFor={`x_${f.key}`}>{label}</label><input id={`x_${f.key}`} name={`f_${f.key}`} defaultValue={v === undefined ? '' : String(v)} inputMode={f.type === 'number' ? 'decimal' : undefined} /></div>;
              })}
              <label htmlFor="pub">Date</label><input id="pub" name="publishedAt" type="date" defaultValue={(it?.publishedAt ?? new Date().toISOString()).slice(0, 10)} />
              <label htmlFor="st">{T('Status', 'Статус')}</label><select id="st" name="status" defaultValue={it?.draft ? 'draft' : 'published'}><option value="published">{T('Published', 'Опубликовано')}</option><option value="draft">{T('Draft', 'Черновик')}</option></select>
              <button>{T('Save', 'Сохранить')}</button> <a className="btn muted-btn" href={`/admin?p=collections&c=${col.id}`}>{T('Cancel', 'Отмена')}</a>
            </form>
          ) : (
            <>
              <a className="btn" href={`/admin?p=collections&c=${col.id}&edit=`}>+ {T('New', 'Создать')}</a>
              <table><thead><tr><th>Title</th>{catField ? <th>{T('Category', 'Рубрика')}</th> : null}<th>{T('Status', 'Статус')}</th><th>Date</th><th /></tr></thead><tbody>
                {col.items.map((x) => (
                  <tr key={x.id}>
                    <td><a href={`/admin?p=collections&c=${col.id}&edit=${x.id}`}>{(x.data.title as LText | undefined)?.[site.meta.defaultLocale] ?? x.slug}</a><div className="muted">/{col.id}/{x.slug}</div></td>
                    {catField ? <td>{String(x.data.category ?? '')}</td> : null}
                    <td><span className={x.draft ? 'pill draft' : 'pill'}>{x.draft ? T('Draft', 'Черновик') : T('Published', 'Опубликовано')}</span></td>
                    <td>{(x.publishedAt ?? '').slice(0, 10)}</td>
                    <td><form action={A.deleteItem}><input type="hidden" name="collection" value={col.id} /><input type="hidden" name="id" value={x.id} /><button className="danger">{T('Delete', 'Удалить')}</button></form></td>
                  </tr>
                ))}
              </tbody></table>
              <form action={A.saveCategories} className="card">
                <input type="hidden" name="collection" value={col.id} />
                <label htmlFor="cats">{T('Categories (one per line)', 'Рубрики (по одной в строке)')}</label>
                <textarea id="cats" name="categories" defaultValue={(catField?.options ?? []).join('\n')} />
                <button>{T('Save', 'Сохранить')}</button>
              </form>
            </>
          )}
        </>
      ));
    }
    case 'leads': {
      const leads = await readAllLeads();
      const filter = one(sp.status);
      const notifyFilter = one(sp.notify) === 'failed';
      const failed = leads.filter((l) => notifySummary(l.notify) === 'failed').length;
      const labels = Object.fromEntries(site.forms.map((f) => [f.id, formLabels(site, f.id, RU ? 'ru' : 'en')]));
      return shell(LABEL.leads!, (
        <>
          {RETRY[one(sp.retry)] ? <p className="flash" role="status">{RETRY[one(sp.retry)]}</p> : null}
          {failed ? <p className="card" role="status" style={{ borderColor: '#B91C1C' }}>{NOTIFY_BANNER(failed)}</p> : null}
          <p><a className="btn" href="/admin/leads.csv">{T('Export CSV', 'Выгрузить CSV')}</a> {LEAD_STATUSES.map((st) => <a key={st} className="pill" href={`/admin?p=leads&status=${st}`}>{STATUS[st]} ({leads.filter((l) => l.status === st).length})</a>)} <a className="pill" href="/admin?p=leads&notify=failed">{NOTIFY.failed} ({failed})</a></p>
          <table><thead><tr><th>Date</th><th>Form</th><th>Data</th><th>{T('Status', 'Статус')}</th><th>{T('Notification', 'Уведомление')}</th><th /></tr></thead><tbody>
            {leads.filter((l) => (!filter || l.status === filter) && (!notifyFilter || notifySummary(l.notify) === 'failed')).map((l) => (
              <tr key={l.id}>
                <td>{l.createdAt.slice(0, 16).replace('T', ' ')}</td><td>{l.form}</td>
                <td>{Object.entries(l.data).filter(([k]) => !k.startsWith('_')).map(([k, v]) => <div key={k}><span className="muted">{labels[l.form]?.[k] ?? k}:</span> {v}</div>)}</td>
                <td><form action={A.leadStatus}><input type="hidden" name="id" value={l.id} /><select name="status" aria-label="Status" defaultValue={l.status}>{LEAD_STATUSES.map((st) => <option key={st} value={st}>{STATUS[st]}</option>)}</select> <button className="small">OK</button></form></td>
                <td title={l.notify ? Object.entries(l.notify).map(([c, v]) => `${c}: ${NOTIFY[v]}`).join(', ') : ''}>{notifySummary(l.notify) ? NOTIFY[notifySummary(l.notify)] : '—'}{notifySummary(l.notify) === 'failed' ? <form action={A.retryLeadNotify}><input type="hidden" name="id" value={l.id} /><button className="small" data-notify-retry>{T('Retry sending', 'Повторить отправку')}</button></form> : null}</td>
                <td>{user!.role === 'admin' ? <form action={A.deleteLead}><input type="hidden" name="id" value={l.id} /><button className="danger">{T('Delete', 'Удалить')}</button></form> : null}</td>
              </tr>
            ))}
          </tbody></table>
        </>
      ));
    }
    case 'integrations': {
      const i = await integrations(site);
      return shell(LABEL.integrations!, (
        <form action={A.saveIntegrations} className="card">
          {one(sp.test) ? <p className="flash">Test: {one(sp.test)}</p> : null}
          <h2>Google</h2>
          <label htmlFor="ga">Google Analytics 4 — Measurement ID</label><input id="ga" name="gaId" defaultValue={i.gaId} placeholder="G-XXXXXXXXXX" />
          <label htmlFor="gtm">Google Tag Manager — Container ID</label><input id="gtm" name="gtmId" defaultValue={i.gtmId} placeholder="GTM-XXXXXXX" />
          <p className="muted">{T('Analytics sets cookies: add a cookie notice and update the privacy policy before enabling it.', 'Аналитика ставит cookie: добавьте уведомление и обновите политику конфиденциальности перед включением.')}</p>
          <h2>Telegram</h2>
          <label htmlFor="tt">Bot token (@BotFather)</label><input id="tt" name="telegramToken" defaultValue={i.telegramToken ? '••••••' : ''} autoComplete="off" />
          <label htmlFor="tc">Chat ID</label><input id="tc" name="telegramChat" defaultValue={i.telegramChat} />
          <h2>Webhook</h2>
          <label htmlFor="wh">HTTPS URL</label><input id="wh" name="webhookUrl" defaultValue={i.webhookUrl} placeholder="https://hooks.example.com/…" />
          <button>{T('Save', 'Сохранить')}</button> <button name="test" value="1" className="alt">{T('Save and send a test lead', 'Сохранить и отправить тест')}</button>
        </form>
      ));
    }
    case 'users': {
      const list = await users();
      return shell(LABEL.users!, (
        <>
          <table><thead><tr><th>Login</th><th>Role</th><th>Created</th><th /></tr></thead><tbody>
            {list.map((u) => (
              <tr key={u.login}><td>{u.login}</td><td>{u.role}</td><td>{u.created.slice(0, 10)}</td>
                <td><form action={A.manageUsers}><input type="hidden" name="login" value={u.login} /><input type="password" name="password" aria-label="New password" placeholder="New password (12+)" minLength={12} autoComplete="new-password" /> <button name="action" value="password" className="small">Set password</button>{u.login !== user!.login ? <> <button name="action" value="delete" className="danger">{T('Delete', 'Удалить')}</button></> : null}</form></td></tr>
            ))}
          </tbody></table>
          <form action={A.manageUsers} className="card">
            <input type="hidden" name="action" value="add" />
            <h2>{T('Add user', 'Добавить пользователя')}</h2>
            <label htmlFor="nl">Login</label><input id="nl" name="login" required pattern="[A-Za-z0-9._-]{3,40}" />
            <label htmlFor="np">Password (12+)</label><input id="np" name="password" type="password" minLength={12} required autoComplete="new-password" />
            <label htmlFor="nr">Role</label><select id="nr" name="role"><option value="editor">Editor — texts, content, SEO, leads</option><option value="admin">Admin — everything</option></select>
            <button>{T('Create', 'Создать')}</button>
          </form>
        </>
      ));
    }
    case 'backups': {
      const list = await listBackups();
      return shell(LABEL.backups!, (
        <>
          <form action={A.backups}><button name="action" value="create">{T('Create backup', 'Создать бэкап')}</button></form>
          <p className="muted">{T(`A backup is made before every change; the newest ${CONFIG.backupsKeep} are kept.`, `Бэкап создаётся перед каждым изменением; хранятся последние ${CONFIG.backupsKeep}.`)}</p>
          <table><tbody>{list.map((b) => <tr key={b}><td>{b}</td><td><form action={A.backups}><input type="hidden" name="name" value={b} /><button name="action" value="restore" className="small">{T('Restore', 'Восстановить')}</button></form></td></tr>)}</tbody></table>
        </>
      ));
    }
    case 'log': {
      const list = await readJson<LogEntry[]>('log.json', []);
      return shell(LABEL.log!, <table><thead><tr><th>When (UTC)</th><th>User</th><th>Action</th><th>Details</th></tr></thead><tbody>{list.slice(0, 200).map((e, i) => <tr key={i}><td>{e.at.slice(0, 19).replace('T', ' ')}</td><td>{e.user}</td><td>{e.action}</td><td>{e.detail}</td></tr>)}</tbody></table>);
    }
    default: {
      const leads = await readAllLeads();
      const list = await readJson<LogEntry[]>('log.json', []);
      const failed = leads.filter((l) => notifySummary(l.notify) === 'failed').length;
      return shell(LABEL.dashboard!, (
        <>
          {failed ? <p className="card" role="status" style={{ borderColor: '#B91C1C' }}><a href="/admin?p=leads&notify=failed">{NOTIFY_BANNER(failed)}</a></p> : null}
          <div className="grid">
            <div className="card"><div className="muted">{LABEL.leads} — {STATUS.new}</div><div className="stat">{leads.filter((l) => l.status === 'new').length}</div><a href="/admin?p=leads">→</a></div>
            <div className="card"><div className="muted">{LABEL.collections}</div><div className="stat">{site.collections.reduce((n, c) => n + c.items.length, 0)}</div><a href="/admin?p=collections">→</a></div>
            <div className="card"><div className="muted">{LABEL.backups}</div><div className="stat">{(await listBackups()).length}</div></div>
          </div>
          <h2>{LABEL.log}</h2>
          <table><tbody>{list.slice(0, 8).map((e, i) => <tr key={i}><td>{e.at.slice(0, 16).replace('T', ' ')}</td><td>{e.user}</td><td>{e.action} {e.detail}</td></tr>)}</tbody></table>
        </>
      ));
    }
  }
}

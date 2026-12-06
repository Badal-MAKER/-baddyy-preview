const y="modulepreload",k=function(c,d){return new URL(c,d).href},p={},w=function(d,l,u){let f=Promise.resolve();if(l&&l.length>0){let v=function(e){return Promise.all(e.map(o=>Promise.resolve(o).then(a=>({status:"fulfilled",value:a}),a=>({status:"rejected",reason:a}))))};const r=document.getElementsByTagName("link"),t=document.querySelector("meta[property=csp-nonce]"),h=t?.nonce||t?.getAttribute("nonce");f=v(l.map(e=>{if(e=k(e,u),e in p)return;p[e]=!0;const o=e.endsWith(".css"),a=o?'[rel="stylesheet"]':"";if(u)for(let i=r.length-1;i>=0;i--){const s=r[i];if(s.href===e&&(!o||s.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${e}"]${a}`))return;const n=document.createElement("link");if(n.rel=o?"stylesheet":y,o||(n.as="script"),n.crossOrigin="",n.href=e,h&&n.setAttribute("nonce",h),document.head.appendChild(n),o)return new Promise((i,s)=>{n.addEventListener("load",i),n.addEventListener("error",()=>s(new Error(`Unable to preload CSS for ${e}`)))})}))}function m(r){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=r,window.dispatchEvent(t),!t.defaultPrevented)throw r}return f.then(r=>{for(const t of r||[])t.status==="rejected"&&m(t.reason);return d().catch(m)})},b=`// Lead sender for templates with their own form scripts (lead contract v1,
// docs/LEAD-CONTRACT.md). The export marks the form with data-lead (form id from site.forms), data-lead-action
// (PHP api/form.php, Next /api/lead or the form's own endpoint) and data-lead-csrf ('php': token in the page,
// 'fetch': token from GET). The studio preview has no data-lead: siteLead returns null and the template keeps
// its demo flow.
//
// Retry key: every request carries _key. It is kept in sessionStorage until the server confirms the request, so a
// retry after a network failure (also after a reload) sends the same key and the server stores the lead only once.
// Resolves to {ok: true, duplicate: boolean}; rejects with Error('off') when the form has no endpoint.
//
// Static HTML export without an endpoint: the form is not connected. The visitor sees a notice in the form at once
// and its submit buttons are disabled, so no template shows a misleading "not sent, try again".
window.siteLead = window.siteLead || (function () {
  var loaded = Math.floor(Date.now() / 1000);
  var slot = function (id) { return 'wb-lead-key:' + location.pathname + ':' + id; };
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } },
    set: function (k, v) { try { if (v) sessionStorage.setItem(k, v); else sessionStorage.removeItem(k); } catch { /* storage blocked */ } },
  };
  var memory = {};
  var newKey = function () {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12);
  };
  var keyFor = function (id) {
    var k = store.get(slot(id)) || memory[id] || newKey();
    memory[id] = k; store.set(slot(id), k);
    return k;
  };
  var done = function (id) { delete memory[id]; store.set(slot(id), ''); };
  var OFF = {
    en: 'This form is not connected — please use the contact details on this page.',
    ru: 'Форма не подключена — свяжитесь по контактам на странице.',
    id: 'Formulir ini belum terhubung — silakan gunakan kontak yang tercantum di halaman ini.',
    zh: '此表单尚未接通——请通过本页上的联系方式与我们联系。',
  };
  var markOff = function () {
    var forms = document.querySelectorAll('form[data-lead]:not([data-lead-off])');
    for (var i = 0; i < forms.length; i++) {
      var form = forms[i];
      if (form.getAttribute('data-lead-action')) continue;
      form.setAttribute('data-lead-off', '');
      var lang = ((form.closest('[lang]') || document.documentElement).getAttribute('lang') || 'en').slice(0, 2).toLowerCase();
      var note = document.createElement('p');
      note.setAttribute('role', 'note');
      note.setAttribute('data-lead-off-note', '');
      note.textContent = OFF[lang] || OFF.en;
      form.insertBefore(note, form.firstChild);
      var buttons = form.querySelectorAll('button:not([type=button]), input[type=submit]');
      for (var j = 0; j < buttons.length; j++) buttons[j].disabled = true;
    }
  };
  if (typeof document !== 'undefined') {
    markOff();
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', markOff);
  }
  return function (form, fields) {
    var id = form && form.getAttribute('data-lead');
    if (!id) return null;
    var action = form.getAttribute('data-lead-action') || '';
    if (!action) return Promise.reject(new Error('off'));
    var hidden = function (name) { var el = form.querySelector('input[type=hidden][name="' + name + '"]'); return el ? el.value : ''; };
    var body = new FormData();
    Object.keys(fields || {}).forEach(function (key) { body.append(key, fields[key] == null ? '' : String(fields[key])); });
    body.append('_form', id);
    body.append('_ts', hidden('_ts') || String(loaded));
    body.append('_key', keyFor(id));
    var trap = form.querySelector('input[name="website"]');
    body.append('website', trap ? trap.value : '');
    var mode = form.getAttribute('data-lead-csrf') || '';
    var token = mode === 'php' ? Promise.resolve(hidden('_csrf'))
      : mode === 'fetch' ? fetch(action, { credentials: 'same-origin' }).then(function (r) { return r.json(); }).then(function (j) { return j.token; })
      : Promise.resolve('');
    return token.then(function (value) {
      var headers = { Accept: 'application/json' };
      if (value) { body.append('_csrf', value); headers['X-CSRF-Token'] = value; }
      return fetch(action, { method: 'POST', body: body, headers: headers, credentials: mode ? 'same-origin' : 'omit' });
    }).then(function (r) {
      return r.json().catch(function () { return { ok: r.ok }; }).then(function (j) {
        if (!r.ok || j.ok === false) throw new Error(j.error || 'error');
        done(id);
        return { ok: true, duplicate: !!j.duplicate };
      });
    });
  };
})();
`;export{w as _,b as l};

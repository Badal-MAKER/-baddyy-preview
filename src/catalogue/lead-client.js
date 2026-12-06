// webstudio Baddyy — lead sender for catalogue templates with their own form scripts (VOLUME, B2B projects, CRUMB & FIELD).
// The export marks the form with data-lead (form id from site.forms), data-lead-action (PHP api/form.php, Next /api/lead
// or the form's own endpoint) and data-lead-csrf ('php': token in the page, 'fetch': token from GET). The studio preview
// has no data-lead: baddyyLead returns null and the template keeps its demo flow.
window.baddyyLead = window.baddyyLead || (function () {
  var loaded = Math.floor(Date.now() / 1000);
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
        return j;
      });
    });
  };
})();

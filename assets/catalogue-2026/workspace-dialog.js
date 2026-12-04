import { g as getState } from "../index-BIh05mbW.js";

let chain = Promise.resolve();

function dialogFor(message, options) {
  return new Promise(resolve => {
    const lang = getState().lang;
    const ru = lang === 'ru';
    const dialog = document.createElement('dialog');
    dialog.className = 'baddyy-workspace-dialog baddyy-action-dialog';
    const form = document.createElement('form');
    form.method = 'dialog';
    const title = document.createElement('h2');
    title.id = 'workspace-action-title';
    title.textContent = message;
    dialog.setAttribute('aria-labelledby', title.id);
    form.append(title);
    let field;
    if (options.text) {
      field = document.createElement('input');
      field.type = 'text';
      field.required = true;
      field.maxLength = 120;
      field.autofocus = true;
      field.setAttribute('aria-label', message);
      form.append(field);
    }
    const actions = document.createElement('div');
    actions.className = 'baddyy-action-buttons';
    if (!options.notice) {
      const cancel = document.createElement('button');
      cancel.type = 'button';
      cancel.className = 'baddyy-workspace-close';
      cancel.textContent = ru ? 'Отмена' : 'Cancel';
      cancel.addEventListener('click', () => dialog.close());
      actions.append(cancel);
    }
    const accept = document.createElement('button');
    accept.type = 'submit';
    accept.value = 'accepted';
    accept.className = 'baddyy-workspace-choice';
    accept.textContent = ru ? (options.notice ? 'Закрыть' : 'Продолжить') : (options.notice ? 'Close' : 'Continue');
    actions.append(accept);
    form.append(actions);
    dialog.append(form);
    const previous = document.activeElement;
    dialog.addEventListener('close', () => {
      const accepted = dialog.returnValue === 'accepted';
      dialog.remove();
      if (previous?.isConnected) previous.focus({preventScroll:true});
      resolve(options.text ? accepted ? field.value.trim() : '' : accepted);
    }, {once:true});
    document.body.append(dialog);
    dialog.showModal();
  });
}

export function workspaceDialog(message, options = {}) {
  const result = chain.then(() => dialogFor(message, options));
  chain = result.catch(() => {});
  return result;
}

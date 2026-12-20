import { pick } from '../app/i18n';
export function DeleteProjectButton({runtime, jsx, Button, Dialog, project, lang, remove}) {
  const [open, setOpen] = runtime.useState(false);
  const [status, setStatus] = runtime.useState('idle');
  const pending = runtime.useRef(false);
  const text = (ru, en) => pick(lang, ru, en);
  const label = text('Удалить', 'Delete');

  const close = () => setOpen(false);

  async function confirmDelete() {
    if (pending.current) return;
    pending.current = true;
    setStatus('pending');
    try {
      await remove(project.id);
      setOpen(false);
      requestAnimationFrame(() => {
        (document.getElementById('baddyy-projects-heading') ||
          document.getElementById('start-title'))?.focus({preventScroll:true});
      });
    } catch (error) {
      setStatus(error?.name === 'TimeoutError' ? 'timeout' : 'error');
    } finally {
      pending.current = false;
    }
  }

  return jsx.jsxs(jsx.Fragment, {
    children: [
      jsx.jsx(Button, {
        size:'sm', variant:'ghost', className:'min-h-11', style:{touchAction:'manipulation'},
        onClick:() => {
          if (!pending.current) setStatus('idle');
          setOpen(true);
        },
        children:label,
      }),
      open && jsx.jsxs(Dialog, {
        title:text('Удалить проект?', 'Delete project?'),
        onClose:close,
        children:[
          jsx.jsx('p', {
            className:'break-words text-sm', 'data-project-delete':true,
            children:text(
              `Проект «${project.name}» и его сохранённые версии будут удалены с этого устройства.`,
              `“${project.name}” and its saved versions will be deleted from this device.`,
            ),
          }),
          (status === 'error' || status === 'timeout') && jsx.jsx('p', {
            role:'alert', className:'mt-3 text-sm font-semibold',
            children:status === 'timeout'
              ? text('Хранилище браузера не ответило. Проверьте список проектов или попробуйте ещё раз.',
                'Browser storage did not respond. Check your project list or try again.')
              : text('Не удалось удалить проект. Попробуйте ещё раз.', 'Could not delete the project. Try again.'),
          }),
          jsx.jsxs('div', {
            className:'mt-5 flex flex-wrap gap-2',
            children:[
              jsx.jsx(Button, {
                variant:'secondary', onClick:close,
                children:status === 'pending' ? text('Закрыть', 'Close') : text('Отмена', 'Cancel'),
              }),
              jsx.jsx(Button, {
                variant:'danger', disabled:status === 'pending', onClick:confirmDelete,
                children:status === 'pending' ? text('Удаляем…', 'Deleting…')
                  : status === 'timeout' ? text('Повторить удаление', 'Retry deletion') : label,
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

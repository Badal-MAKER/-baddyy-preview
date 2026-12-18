const indexKey = 'projects-index';
const projectKey = id => 'project-' + id;
const snapshotsKey = id => 'snapshots-' + id;

const STORAGE_TIMEOUT_MS = 4000;

function storageTimeout() {
  return new DOMException('Browser storage did not respond in time', 'TimeoutError');
}

export function createProjectStorage() {
  let connection;

  function open() {
    if (connection) return connection;
    let timer;
    const opening = new Promise((resolve, reject) => {
      const request = indexedDB.open('webstudio-baddyy', 1);
      let expired = false;
      timer = setTimeout(() => {
        expired = true;
        reject(storageTimeout());
      }, STORAGE_TIMEOUT_MS);
      request.onupgradeneeded = () => {
        if (expired) request.transaction.abort();
        else request.result.createObjectStore('kv');
      };
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        if (expired) {
          db.close();
          return;
        }
        const forget = () => {
          if (connection === opening) connection = undefined;
        };
        db.onclose = forget;
        db.onversionchange = () => {
          forget();
          db.close();
        };
        resolve(db);
      };
    });
    connection = opening;
    opening.then(
      () => clearTimeout(timer),
      () => {
        clearTimeout(timer);
        if (connection === opening) connection = undefined;
      },
    );
    return opening;
  }

  async function transaction(mode, run) {
    const opening = open();
    const db = await opening;
    return new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      let result;
      let failure;
      const timer = setTimeout(() => {
        const error = storageTimeout();
        if (connection === opening) connection = undefined;
        try {
          tx.abort();
        } catch {
          // The transaction may have finished before its event reached this tab.
        }
        db.close();
        reject(error);
      }, STORAGE_TIMEOUT_MS);
      tx.oncomplete = () => {
        clearTimeout(timer);
        resolve(result);
      };
      tx.onabort = () => {
        clearTimeout(timer);
        reject(failure ?? tx.error ?? new Error('Project storage transaction aborted'));
      };
      const store = tx.objectStore('kv');
      const finish = value => { result = value; };
      const read = (request, callback) => {
        request.onsuccess = () => guarded(() => callback(request.result));
      };
      function guarded(callback) {
        try {
          callback();
        } catch (error) {
          failure = error;
          tx.abort();
        }
      }
      guarded(() => run(store, read, finish));
    });
  }

  function withProjectIndex(store, read, work) {
    read(store.get(indexKey), value => {
      const projects = value === undefined ? [] : JSON.parse(value);
      if (!Array.isArray(projects) || projects.some(project => typeof project?.id !== 'string' || !project.id)) {
        throw new Error('Invalid project index');
      }
      read(store.getAllKeys(), keys => {
        if (value === undefined && keys.some(key => typeof key === 'string' && key.startsWith('project-'))) {
          throw new Error('Project index is missing');
        }
        const existing = new Set(keys);
        work(projects.filter(project => existing.has(projectKey(project.id))));
      });
    });
  }

  function changeProject(operation, id, changes = {}) {
    return transaction('readwrite', (store, read, finish) => {
      withProjectIndex(store, read, projects => {
        if (operation === 'create') {
          if (projects.length >= changes.limit) {
            finish({status:'limit', projects});
            return;
          }
          store.add(changes.body, projectKey(id));
          projects.unshift(changes.record);
        } else if (operation === 'delete') {
          store.delete(projectKey(id));
          store.delete(snapshotsKey(id));
          projects = projects.filter(project => project.id !== id);
        } else {
          const index = projects.findIndex(project => project.id === id);
          if (index === -1) {
            finish({status:'missing', projects});
            return;
          }
          const apply = () => {
            if (operation === 'save') {
              store.put(changes.body, projectKey(id));
              projects[index] = {...projects[index], ...changes.record};
            }
            if (changes.snapshotUpdate) store.put(changes.snapshotUpdate.snapshots, snapshotsKey(id));
            store.put(JSON.stringify(projects), indexKey);
            finish({status:'saved', projects});
          };
          read(store.get(projectKey(id)), body => {
            if (body !== changes.expectedBody) {
              finish({status:'conflict', projects});
            } else if (changes.snapshotUpdate) {
              read(store.get(snapshotsKey(id)), snapshots => {
                if ((snapshots ?? null) !== changes.snapshotUpdate.expectedSnapshots) finish({status:'conflict', projects});
                else apply();
              });
            } else apply();
          });
          return;
        }
        store.put(JSON.stringify(projects), indexKey);
        finish({status:'saved', projects});
      });
    });
  }

  return {
    get: key => transaction('readonly', (store, read, finish) => {
      read(store.get(key), value => finish(value ?? null));
    }).catch(() => null),
    set: (key, value) => transaction('readwrite', store => store.put(value, key)),
    remove: key => transaction('readwrite', store => store.delete(key)),
    keys: (prefix = '') => transaction('readonly', (store, read, finish) => {
      read(store.getAllKeys(), keys => finish(keys.filter(key => typeof key === 'string' && key.startsWith(prefix))));
    }),
    listProjects: () => transaction('readonly', (store, read, finish) => {
      withProjectIndex(store, read, finish);
    }),
    loadProject: id => transaction('readonly', (store, read, finish) => {
      read(store.get(projectKey(id)), body => {
        read(store.get(snapshotsKey(id)), snapshots => finish({body:body ?? null, snapshots:snapshots ?? null}));
      });
    }),
    createProject: (id, changes) => changeProject('create', id, changes),
    saveProject: (id, changes) => changeProject('save', id, changes),
    deleteProject: id => changeProject('delete', id),
    saveSnapshots: (id, expectedBody, snapshotUpdate) => changeProject('snapshots', id, {expectedBody, snapshotUpdate}),
  };
}

export function watchProjects(refresh) {
  const changes = typeof BroadcastChannel === 'function'
    ? new BroadcastChannel('baddyy-projects')
    : null;
  if (changes) changes.onmessage = refresh;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refresh();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) refresh();
  });
  return () => changes?.postMessage('changed');
}

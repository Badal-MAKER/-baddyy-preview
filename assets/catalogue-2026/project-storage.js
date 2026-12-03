const indexKey = 'projects-index';
const projectKey = id => 'project-' + id;
const snapshotsKey = id => 'snapshots-' + id;

export function createProjectStorage() {
  const database = new Promise((resolve, reject) => {
    const request = indexedDB.open('webstudio-baddyy', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('kv');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => db.close();
      resolve(db);
    };
  });

  async function transaction(mode, run) {
    const db = await database;
    return new Promise((resolve, reject) => {
      const tx = db.transaction('kv', mode);
      let result;
      let failure;
      tx.oncomplete = () => resolve(result);
      tx.onabort = () => reject(failure ?? tx.error ?? new Error('Project storage transaction aborted'));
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
      if (!Array.isArray(projects)) throw new Error('Invalid project index');
      read(store.getAllKeys(), keys => {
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
          if (operation === 'save') {
            store.put(changes.body, projectKey(id));
            projects[index] = {...projects[index], ...changes.record};
          }
          if (changes.snapshots !== undefined) {
            store.put(changes.snapshots, snapshotsKey(id));
          }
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
    listProjects: () => transaction('readonly', (store, read, finish) => {
      withProjectIndex(store, read, finish);
    }),
    createProject: (id, changes) => changeProject('create', id, changes),
    saveProject: (id, changes) => changeProject('save', id, changes),
    deleteProject: id => changeProject('delete', id),
    saveSnapshots: (id, snapshots) => changeProject('snapshots', id, {snapshots}),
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

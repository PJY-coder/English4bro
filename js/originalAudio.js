// IndexedDB Manager for User-Imported Official PEP / NCE1 Original MP3 Recordings
window.OriginalAudio = (function () {
  const DB_NAME = "blockcraft_original_audio_v1";
  const STORE_NAME = "tracks";
  let dbPromise = null;
  const metaCache = {}; // trackId -> { name, size, updatedAt }
  const urlCache = {};  // trackId -> objectURL

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) return resolve(null);
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function init() {
    try {
      const db = await openDb();
      if (!db) return;
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          (req.result || []).forEach(rec => {
            metaCache[rec.id] = { name: rec.name, size: rec.size, updatedAt: rec.updatedAt };
            if (rec.blob) {
              urlCache[rec.id] = URL.createObjectURL(rec.blob);
            }
          });
          resolve();
        };
        req.onerror = () => resolve();
      });
    } catch (e) {}
  }

  async function saveTrack(trackId, file) {
    const db = await openDb();
    if (!db) throw new Error("当前浏览器不支持本地录音存储");
    const rec = {
      id: trackId,
      name: file.name,
      size: file.size,
      updatedAt: new Date().toISOString().slice(0, 10),
      blob: file
    };
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(rec);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    if (urlCache[trackId]) {
      URL.revokeObjectURL(urlCache[trackId]);
    }
    urlCache[trackId] = URL.createObjectURL(file);
    metaCache[trackId] = { name: rec.name, size: rec.size, updatedAt: rec.updatedAt };
    return metaCache[trackId];
  }

  async function removeTrack(trackId) {
    const db = await openDb();
    if (!db) return;
    await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(trackId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    if (urlCache[trackId]) {
      URL.revokeObjectURL(urlCache[trackId]);
      delete urlCache[trackId];
    }
    delete metaCache[trackId];
  }

  function getMeta(trackId) {
    return metaCache[trackId] || null;
  }

  function getUrl(trackId) {
    return urlCache[trackId] || null;
  }

  function getAllMeta() {
    return Object.assign({}, metaCache);
  }

  // Kick off async cache load immediately
  init();

  return { init, saveTrack, removeTrack, getMeta, getUrl, getAllMeta };
})();

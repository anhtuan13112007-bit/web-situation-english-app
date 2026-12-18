const DB_NAME = 'wse_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'backgrounds';
const ACTIVE_VIDEO_KEY = 'active_video';

interface StoredVideoRecord {
  blob: Blob;
  name: string;
  type: string;
  size: number;
  updatedAt: number;
}

function openVideoDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };

      request.onsuccess = () => {
        resolve(request.result);
      };

      request.onerror = () => {
        resolve(null);
      };

      request.onblocked = () => {
        resolve(null);
      };
    } catch {
      resolve(null);
    }
  });
}

export async function saveVideoBackground(
  file: File
): Promise<{ savedToDb: boolean; fileName: string }> {
  const db = await openVideoDb();
  if (!db) {
    return { savedToDb: false, fileName: file.name };
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (savedToDb: boolean) => {
      if (settled) return;
      settled = true;
      try {
        db.close();
      } catch {
        // Ignore close errors
      }
      resolve({ savedToDb, fileName: file.name });
    };

    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: StoredVideoRecord = {
        blob: file,
        name: file.name,
        type: file.type,
        size: file.size,
        updatedAt: Date.now(),
      };

      const req = store.put(record, ACTIVE_VIDEO_KEY);
      req.onerror = () => finish(false);

      tx.oncomplete = () => finish(true);
      tx.onerror = () => finish(false);
      tx.onabort = () => finish(false);
    } catch {
      finish(false);
    }
  });
}

export async function loadVideoBackground(): Promise<{ blob: Blob; name: string } | null> {
  const db = await openVideoDb();
  if (!db) {
    return null;
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result: { blob: Blob; name: string } | null) => {
      if (settled) return;
      settled = true;
      try {
        db.close();
      } catch {
        // Ignore close errors
      }
      resolve(result);
    };

    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(ACTIVE_VIDEO_KEY);

      req.onsuccess = () => {
        const value = req.result as Partial<StoredVideoRecord> | undefined;
        if (value && value.blob instanceof Blob && typeof value.name === 'string') {
          finish({ blob: value.blob, name: value.name });
        } else {
          finish(null);
        }
      };

      req.onerror = () => finish(null);
      tx.onerror = () => finish(null);
      tx.onabort = () => finish(null);
    } catch {
      finish(null);
    }
  });
}

export async function clearVideoBackground(): Promise<void> {
  const db = await openVideoDb();
  if (!db) {
    return;
  }

  return new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      try {
        db.close();
      } catch {
        // Ignore close errors
      }
      resolve();
    };

    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(ACTIVE_VIDEO_KEY);

      req.onerror = () => finish();
      tx.oncomplete = () => finish();
      tx.onerror = () => finish();
      tx.onabort = () => finish();
    } catch {
      finish();
    }
  });
}

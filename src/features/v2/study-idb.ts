import type { StudyRecord } from "./study-records";

const STORE = "learning";
let database: Promise<IDBDatabase> | undefined;

function open() {
  database ??= new Promise<IDBDatabase>((resolve, reject) => {
    const pending = indexedDB.open("cti-conecta-v2", 1);
    pending.onupgradeneeded = () => {
      const store = pending.result.createObjectStore(STORE, { keyPath: ["scope", "kind", "key"] });
      store.createIndex("scope", "scope");
    };
    pending.onerror = () => reject(pending.error);
    pending.onblocked = () => reject(new Error("Armazenamento bloqueado"));
    pending.onsuccess = () => {
      const result = pending.result;
      result.onversionchange = () => {
        result.close();
        database = undefined;
      };
      resolve(result);
    };
  }).catch((error) => {
    database = undefined;
    throw error;
  });
  return database;
}

async function transaction<T>(mode: IDBTransactionMode, operation: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const request = operation(tx.objectStore(STORE));
    tx.oncomplete = () => resolve(request.result);
    tx.onabort = () => reject(tx.error ?? request.error);
  });
}

export function readStudyScope(scope: string) {
  return transaction<StudyRecord[]>("readonly", (store) => store.index("scope").getAll(scope));
}

export function saveStudyRow(row: StudyRecord) {
  return transaction("readwrite", (store) => store.put(row));
}

export async function clearStudyScope(scope: string) {
  const db = await open();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    const cursor = tx.objectStore(STORE).index("scope").openCursor(scope);
    cursor.onsuccess = () => {
      const row = cursor.result;
      if (row) {
        row.delete();
        row.continue();
      }
    };
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error);
  });
}

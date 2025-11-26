// src/db.js

export const openDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("chatDB", 1);

    request.onupgradeneeded = event => {
      const db = event.target.result;
      db.createObjectStore("messages", { keyPath: "id", autoIncrement: true });
    };

    request.onsuccess = event => resolve(event.target.result);
    request.onerror = event => reject(event.target.error);
  });
};

export const addMessage = async msg => {
  const db = await openDB();
  const tx = db.transaction("messages", "readwrite");
  const store = tx.objectStore("messages");
  store.add(msg);

  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
};

export const getAllMessages = async () => {
  const db = await openDB();
  const tx = db.transaction("messages", "readonly");
  const store = tx.objectStore("messages");

  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

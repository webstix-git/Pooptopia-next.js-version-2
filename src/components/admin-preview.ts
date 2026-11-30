"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "pooptopia-admin-preview";
const EVENT_NAME = "pooptopia-admin-preview";

function readPreview() {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function emitPreviewChange() {
  window.dispatchEvent(new Event(EVENT_NAME));
}

export function setAdminPreview(enabled: boolean) {
  try {
    if (enabled) window.sessionStorage.setItem(STORAGE_KEY, "1");
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage failures
  }
  emitPreviewChange();
}

function subscribe(onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onStoreChange();
  };
  window.addEventListener(EVENT_NAME, onStoreChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT_NAME, onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAdminPreview() {
  const preview = useSyncExternalStore(subscribe, readPreview, () => false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  return {
    preview: ready ? preview : false,
    setPreview: setAdminPreview,
  };
}

"use client";

import { useEffect, useSyncExternalStore } from "react";

const EVENT_NAME = "pooptopia-admin-session";
const STORAGE_KEY = "pooptopia-admin-logged-in";

let loggedIn = false;
let sessionReady = false;
let refreshPromise: Promise<boolean> | null = null;
let storageHydrated = false;

function emit() {
  window.dispatchEvent(new Event(EVENT_NAME));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT_NAME, onStoreChange);
  return () => window.removeEventListener(EVENT_NAME, onStoreChange);
}

function getLoggedInSnapshot() {
  return loggedIn;
}

function getReadySnapshot() {
  return sessionReady;
}

function readStoredLogin() {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function writeStoredLogin(value: boolean) {
  try {
    if (value) window.sessionStorage.setItem(STORAGE_KEY, "1");
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore storage failures
  }
}

function hydrateFromStorage() {
  if (storageHydrated || typeof window === "undefined") return;
  storageHydrated = true;
  if (sessionReady) return;
  if (readStoredLogin()) {
    loggedIn = true;
    sessionReady = true;
  }
}

export function setAdminLoggedIn(value: boolean) {
  loggedIn = value;
  sessionReady = true;
  storageHydrated = true;
  writeStoredLogin(value);
  emit();
}

export async function refreshAdminSession() {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const response = await fetch("/api/admin/session");
      const data = (await response.json()) as { loggedIn?: boolean };
      loggedIn = Boolean(data.loggedIn);
    } catch {
      loggedIn = false;
    }
    sessionReady = true;
    storageHydrated = true;
    writeStoredLogin(loggedIn);
    refreshPromise = null;
    emit();
    return loggedIn;
  })();

  return refreshPromise;
}

export function useAdminSession() {
  const isAdmin = useSyncExternalStore(subscribe, getLoggedInSnapshot, () => false);
  const ready = useSyncExternalStore(subscribe, getReadySnapshot, () => false);

  useEffect(() => {
    hydrateFromStorage();
    if (sessionReady) emit();
    void refreshAdminSession();
  }, []);

  return {
    isAdmin: ready ? isAdmin : false,
    ready,
    setLoggedIn: setAdminLoggedIn,
    refresh: refreshAdminSession,
  };
}

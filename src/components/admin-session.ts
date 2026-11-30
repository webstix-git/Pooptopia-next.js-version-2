"use client";

import { useEffect, useSyncExternalStore } from "react";

const EVENT_NAME = "pooptopia-admin-session";

let loggedIn = false;
let sessionReady = false;
let refreshPromise: Promise<boolean> | null = null;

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

export function setAdminLoggedIn(value: boolean) {
  loggedIn = value;
  sessionReady = true;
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
    void refreshAdminSession();
  }, []);

  return {
    isAdmin: ready ? isAdmin : false,
    ready,
    setLoggedIn: setAdminLoggedIn,
    refresh: refreshAdminSession,
  };
}

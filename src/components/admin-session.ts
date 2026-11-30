"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const EVENT_NAME = "pooptopia-admin-session";

let loggedIn = false;

function emit() {
  window.dispatchEvent(new Event(EVENT_NAME));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(EVENT_NAME, onStoreChange);
  return () => window.removeEventListener(EVENT_NAME, onStoreChange);
}

function getSnapshot() {
  return loggedIn;
}

export function setAdminLoggedIn(value: boolean) {
  loggedIn = value;
  emit();
}

export async function refreshAdminSession() {
  try {
    const response = await fetch("/api/admin/session");
    const data = (await response.json()) as { loggedIn?: boolean };
    loggedIn = Boolean(data.loggedIn);
  } catch {
    loggedIn = false;
  }
  emit();
  return loggedIn;
}

export function useAdminSession() {
  const isAdmin = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    void refreshAdminSession().finally(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return {
    isAdmin: ready ? isAdmin : false,
    ready,
    setLoggedIn: setAdminLoggedIn,
    refresh: refreshAdminSession,
  };
}

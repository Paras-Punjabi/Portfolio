"use client";
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useRef } from "react";

export type MessageType = {
  role: string;
  message: string;
};

const LOCAL_STORAGE_SYNC_EVENT = "parasbot-ls-sync";
const PENDING_TIMEOUT_MS = 45_000;

function sanitizeStoredMessages(
  raw: string | null,
  fallback: MessageType[]
): MessageType[] {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    const valid = parsed.filter(
      (item): item is MessageType =>
        Boolean(item) &&
        typeof item.role === "string" &&
        typeof item.message === "string" &&
        item.message !== "LOADING"
    );
    return valid.length > 0 ? valid : fallback;
  } catch {
    return fallback;
  }
}

function readPendingFlag(pendingKey: string): boolean {
  const raw = localStorage.getItem(pendingKey);
  if (!raw) return false;
  const ts = Number(raw);
  if (!Number.isFinite(ts) || Date.now() - ts > PENDING_TIMEOUT_MS) {
    localStorage.removeItem(pendingKey);
    return false;
  }
  return true;
}

const useLocalStorage = (key: string, initialValue: MessageType[] = []) => {
  const pendingKey = `${key}_pending`;
  const [data, setData] = useState<MessageType[]>(initialValue);
  const [isPending, setIsPending] = useState<boolean>(false);
  const lastRawRef = useRef<string | null>(null);
  const lastPendingRef = useRef<boolean>(false);

  const syncFromLS = () => {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      const serialized = JSON.stringify(initialValue);
      localStorage.setItem(key, serialized);
      if (lastRawRef.current !== serialized) {
        lastRawRef.current = serialized;
        setData(initialValue);
      }
    } else if (raw !== lastRawRef.current) {
      lastRawRef.current = raw;
      setData(sanitizeStoredMessages(raw, initialValue));
    }

    const pending = readPendingFlag(pendingKey);
    if (pending !== lastPendingRef.current) {
      lastPendingRef.current = pending;
      setIsPending(pending);
    }
  };

  useEffect(() => {
    syncFromLS();

    const handleStorage = (e: StorageEvent) => {
      if (e.key !== null && e.key !== key && e.key !== pendingKey) return;
      syncFromLS();
    };

    const handleCustomSync = (e: Event) => {
      const customEvent = e as CustomEvent<{ key?: string }>;
      if (
        customEvent.detail?.key === key ||
        customEvent.detail?.key === pendingKey
      ) {
        syncFromLS();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        syncFromLS();
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(LOCAL_STORAGE_SYNC_EVENT, handleCustomSync);
    window.addEventListener("focus", syncFromLS);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(LOCAL_STORAGE_SYNC_EVENT, handleCustomSync);
      window.removeEventListener("focus", syncFromLS);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [key]);

  const setDataInLS = (newData: MessageType[]) => {
    const cleanData = newData.filter((item) => item.message !== "LOADING");
    const serialized = JSON.stringify(cleanData);
    lastRawRef.current = serialized;
    localStorage.setItem(key, serialized);
    setData(cleanData);
    window.dispatchEvent(
      new CustomEvent(LOCAL_STORAGE_SYNC_EVENT, { detail: { key } })
    );
  };

  const appendMessageInLS = (message: MessageType) => {
    const latest = sanitizeStoredMessages(localStorage.getItem(key), initialValue);
    setDataInLS([...latest, message]);
  };

  const setPendingInLS = (pending: boolean) => {
    lastPendingRef.current = pending;
    setIsPending(pending);
    if (pending) {
      localStorage.setItem(pendingKey, String(Date.now()));
    } else {
      localStorage.removeItem(pendingKey);
    }
    window.dispatchEvent(
      new CustomEvent(LOCAL_STORAGE_SYNC_EVENT, { detail: { key: pendingKey } })
    );
  };

  return { data, isPending, setDataInLS, appendMessageInLS, setPendingInLS };
};

export default useLocalStorage;

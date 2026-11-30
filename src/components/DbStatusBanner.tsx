"use client";
import { useEffect, useState } from "react";

export function DbStatusBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/health", { cache: "no-store" })
      .then((r) => r.json())
      .then((data: { ok?: boolean }) => {
        if (active) setOffline(data.ok === false);
      })
      .catch(() => {
        if (active) setOffline(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!offline) return null;

  return (
    <div className="fixed bottom-20 left-0 right-0 z-40 px-3 md:bottom-0">
      <div className="mx-auto max-w-3xl border border-amber-500/40 bg-amber-950/90 px-4 py-3 text-center text-xs text-amber-200 rounded-sm">
        Database offline. Your saved data is safe; reconnect Supabase to show it again.
      </div>
    </div>
  );
}

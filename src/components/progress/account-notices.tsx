"use client";

import { useState, useSyncExternalStore } from "react";
import type { User } from "@/application/ports";
import { useProgress } from "./use-progress";

// Deliberately without the user id, which must not outlive the session on this device.
const WELCOME_KEY = "trilha-es:welcomed";

function alreadyWelcomed(): boolean {
  try {
    return localStorage.getItem(WELCOME_KEY) !== null;
  } catch {
    return true;
  }
}

function Welcome({ user }: { user: User }) {
  const [dismissed, setDismissed] = useState(false);
  const seen = useSyncExternalStore(
    () => () => {},
    alreadyWelcomed,
    () => true,
  );

  if (dismissed || seen) return null;

  function dismiss() {
    try {
      localStorage.setItem(WELCOME_KEY, "1");
    } catch {
      // Without storage the message simply shows again next visit.
    }
    setDismissed(true);
  }

  return (
    <div className="panel border-primary bg-primary-soft flex flex-wrap items-center gap-4 p-4">
      <p className="min-w-60 flex-1">
        Boas-vindas, {user.displayName}. O que você marcar como estudado agora fica
        salvo na sua conta e aparece em outros aparelhos.
      </p>
      <button type="button" className="button" onClick={dismiss}>
        Entendi
      </button>
    </div>
  );
}

export function AccountNotices() {
  const { user, error } = useProgress();

  return (
    <div className="mx-auto max-w-[96rem] px-4 sm:px-6">
      <div role="status">
        {user && (
          <div className="pt-4">
            <Welcome key={user.id} user={user} />
          </div>
        )}
      </div>
      <div aria-live="assertive">
        {error && (
          <p className="border-warn bg-warn-soft text-warn mt-4 rounded-lg border p-4">
            <strong>Algo não deu certo.</strong> {error}
          </p>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { getProgressService } from "@/composition/browser";
import { ConfirmDialog } from "../ui/confirm-dialog";
import { useProgress } from "./use-progress";

export function AccountMenu() {
  const { accountsEnabled, status, user } = useProgress();
  const [open, setOpen] = useState(false);
  const [confirmingDeletion, setConfirmingDeletion] = useState(false);

  if (!accountsEnabled) return null;

  if (!user) {
    if (status === "loading") return null;
    return (
      <button
        type="button"
        className="button button-band max-sm:px-3"
        onClick={() => getProgressService().signIn()}
      >
        <span>
          Entrar <span className="max-sm:sr-only">com Google</span>
        </span>
      </button>
    );
  }

  function signOut() {
    setOpen(false);
    void getProgressService().signOut();
  }

  function deleteAccount() {
    setConfirmingDeletion(false);
    setOpen(false);
    void getProgressService().deleteAccount();
  }

  return (
    <div
      className="relative"
      onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="button button-band max-w-24 sm:max-w-52"
        aria-expanded={open}
        aria-controls="account-panel"
        onClick={() => setOpen(!open)}
      >
        <span className="sr-only">Conta de </span>
        <span className="truncate">{user.displayName}</span>
      </button>
      {open && (
        <div
          id="account-panel"
          className="panel absolute right-0 z-30 mt-2 flex w-56 flex-col gap-2 p-3 shadow-lg"
        >
          <button type="button" className="button" onClick={signOut}>
            Sair
          </button>
          <button
            type="button"
            className="button"
            onClick={() => setConfirmingDeletion(true)}
          >
            Apagar conta
          </button>
          <Link
            href="/privacidade/"
            className="link text-sm"
            onClick={() => setOpen(false)}
          >
            O que guardamos
          </Link>
        </div>
      )}
      <ConfirmDialog
        open={confirmingDeletion}
        title="Apagar sua conta?"
        description="Sua conta e o progresso guardado nela são apagados de forma permanente. Não dá para desfazer."
        confirmLabel="Apagar conta"
        onConfirm={deleteAccount}
        onClose={() => setConfirmingDeletion(false)}
      />
    </div>
  );
}

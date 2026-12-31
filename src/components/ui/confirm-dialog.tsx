"use client";

import { useEffect, useId, useRef } from "react";

interface ConfirmDialogProps {
  readonly open: boolean;
  readonly title: string;
  readonly description: string;
  readonly confirmLabel: string;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
}

export function ConfirmDialog(props: ConfirmDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (props.open) ref.current?.showModal();
    else ref.current?.close();
  }, [props.open]);

  return (
    <dialog
      ref={ref}
      onClose={props.onClose}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="panel text-ink m-auto w-[min(28rem,calc(100%-2rem))] p-6 backdrop:bg-black/60"
    >
      <h2 id={titleId}>{props.title}</h2>
      <p id={descriptionId} className="text-ink-muted mt-3">
        {props.description}
      </p>
      <div className="mt-6 flex flex-wrap justify-end gap-2">
        <button type="button" className="button" onClick={props.onClose} autoFocus>
          Cancelar
        </button>
        <button
          type="button"
          className="button button-primary"
          onClick={props.onConfirm}
        >
          {props.confirmLabel}
        </button>
      </div>
    </dialog>
  );
}

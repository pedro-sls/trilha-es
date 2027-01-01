"use client";

import { useState, type ReactNode } from "react";

/** Asks for confirmation before showing a solution. */
export function SolutionReveal({ children }: { children: ReactNode }) {
  const [step, setStep] = useState<"hidden" | "confirming" | "shown">("hidden");

  if (step === "hidden") {
    return (
      <button type="button" className="button" onClick={() => setStep("confirming")}>
        Ver solução
      </button>
    );
  }
  if (step === "confirming") {
    return (
      <div
        role="group"
        aria-label="Confirmar solução"
        className="border-line w-full rounded-lg border p-3"
      >
        <p>
          Ver a solução agora? Tentar mais uma vez ou pedir uma dica costuma ensinar
          mais.
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            className="button"
            onClick={() => setStep("shown")}
            autoFocus
          >
            Mostrar solução
          </button>
          <button type="button" className="button" onClick={() => setStep("hidden")}>
            Continuar tentando
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full min-w-0">
      <h4 className="font-bold">Solução comentada</h4>
      {children}
    </div>
  );
}

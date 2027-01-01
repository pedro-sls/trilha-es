"use client";

import { useState, type FormEvent } from "react";
import type { QuizQuestion } from "@/domain/topic";
import { InlineHtml } from "../ui/inline-html";

/** Names the option even where the browser gives a formula no accessible name. */
function letterOf(index: number): string {
  return `${String.fromCharCode("a".charCodeAt(0) + index)})`;
}

function Question({ question, number }: { question: QuizQuestion; number: number }) {
  const [choice, setChoice] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const correct = choice === question.answerIndex;

  function check(event: FormEvent) {
    event.preventDefault();
    setChecked(choice !== null);
  }

  return (
    <form onSubmit={check} className="panel p-4">
      <fieldset>
        <legend className="font-semibold">
          {number}. <InlineHtml html={question.prompt} />
        </legend>
        <div className="mt-3 flex flex-col gap-1">
          {question.options.map((option, index) => (
            <label
              key={option}
              className="border-line has-checked:border-primary has-checked:bg-primary-soft flex min-h-11 items-center gap-3 rounded-lg border px-3 py-2"
            >
              <input
                type="radio"
                name={question.id}
                className="accent-primary size-4"
                checked={choice === index}
                onChange={() => {
                  setChoice(index);
                  setChecked(false);
                }}
              />
              <span>
                <span className="font-semibold">{letterOf(index)}</span>{" "}
                <InlineHtml html={option} />
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="button mt-3" disabled={choice === null}>
        Conferir resposta
      </button>
      <div role="status">
        {checked && (
          <p
            className={`mt-3 rounded-lg border p-3 ${correct ? "border-primary bg-primary-soft" : "border-warn bg-warn-soft"}`}
          >
            <strong>{correct ? "✓ Correto. " : "✗ Ainda não. "}</strong>
            {correct ? (
              <InlineHtml html={question.explanation} />
            ) : (
              "Releia o enunciado e tente outra opção."
            )}
          </p>
        )}
      </div>
    </form>
  );
}

export function Quiz({ questions }: { questions: readonly QuizQuestion[] }) {
  return (
    <div className="flex flex-col gap-4">
      {questions.map((question, index) => (
        <Question key={question.id} question={question} number={index + 1} />
      ))}
    </div>
  );
}

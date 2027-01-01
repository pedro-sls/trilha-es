"use client";

import { indentUnit, syntaxHighlighting } from "@codemirror/language";
import { Compartment, EditorState, type Extension } from "@codemirror/state";
import { classHighlighter } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { EditorView } from "@codemirror/view";
import { useEffect, useRef } from "react";
import type { CodeLanguage } from "@/domain/topic";

/** Each grammar is its own chunk, downloaded only for the exercises that use it. */
const GRAMMARS: Record<CodeLanguage, () => Promise<Extension>> = {
  python: async () => (await import("@codemirror/lang-python")).python(),
  javascript: async () => (await import("@codemirror/lang-javascript")).javascript(),
  html: async () => (await import("@codemirror/lang-html")).html(),
  sql: async () => (await import("@codemirror/lang-sql")).sql(),
};

interface CodeEditorProps {
  readonly language: CodeLanguage;
  /** Only read when the editor is created; change the `key` to replace the code. */
  readonly initialCode: string;
  readonly label: string;
  readonly describedBy: string;
  readonly onChange: (code: string) => void;
}

/*
 * Tab is deliberately left unbound so keyboard users can leave the editor.
 * Ctrl+] and Ctrl+[ indent and dedent.
 */
export default function CodeEditor(props: CodeEditorProps) {
  const host = useRef<HTMLDivElement>(null);
  const initial = useRef(props);

  useEffect(() => {
    const { language, initialCode, label, describedBy, onChange } = initial.current;
    const grammar = new Compartment();
    let disposed = false;
    const view = new EditorView({
      parent: host.current!,
      doc: initialCode,
      extensions: [
        basicSetup,
        grammar.of([]),
        indentUnit.of(language === "python" ? "    " : "  "),
        EditorState.tabSize.of(4),
        syntaxHighlighting(classHighlighter),
        EditorView.contentAttributes.of({
          "aria-label": label,
          "aria-describedby": describedBy,
        }),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) onChange(update.state.doc.toString());
        }),
      ],
    });
    // Without the grammar the editor still works, only unhighlighted.
    GRAMMARS[language]().then(
      (extension) => {
        if (!disposed) view.dispatch({ effects: grammar.reconfigure(extension) });
      },
      () => {},
    );
    return () => {
      disposed = true;
      view.destroy();
    };
  }, []);

  return <div ref={host} className="code-editor" />;
}

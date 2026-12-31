"use client";

import { python } from "@codemirror/lang-python";
import { indentUnit, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { classHighlighter } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { EditorView } from "@codemirror/view";
import { useEffect, useRef } from "react";

interface CodeEditorProps {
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
    const { initialCode, label, describedBy, onChange } = initial.current;
    const view = new EditorView({
      parent: host.current!,
      doc: initialCode,
      extensions: [
        basicSetup,
        python(),
        indentUnit.of("    "),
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
    return () => view.destroy();
  }, []);

  return <div ref={host} className="code-editor" />;
}

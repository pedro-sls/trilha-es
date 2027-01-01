import type { Execution } from "../report";
import { guardLoops } from "./loop-guard";
import type { Sandbox, SandboxRequest } from "./sandbox";

const SANDBOX_URL = "/sandbox/runner.html";
const PREVIEW_ERROR =
  '<p style="font-family:sans-serif">Não foi possível carregar a prévia. Recarregue a página.</p>';

type Reply =
  | { readonly type: "ready" }
  | { readonly id: string; readonly execution: Execution | null };

/**
 * `allow-scripts` alone gives the page an opaque origin: no storage, cookies or
 * channels of the site, no forms, popups or navigation of the top page.
 */
function createFrame(title: string): HTMLIFrameElement {
  const frame = document.createElement("iframe");
  frame.setAttribute("sandbox", "allow-scripts");
  frame.title = title;
  frame.src = SANDBOX_URL;
  return frame;
}

/** Sends the first message once the isolated page has loaded. */
function onLoad(frame: HTMLIFrameElement, send: (target: Window) => void): void {
  frame.addEventListener(
    "load",
    () => {
      // An opaque origin cannot be named, hence "*". Nothing secret is sent.
      if (frame.contentWindow) send(frame.contentWindow);
    },
    { once: true },
  );
}

/** A hidden frame, sized so that styles and layout can still be computed. */
export function openSandbox(): Sandbox {
  const frame = createFrame("Execução isolada");
  frame.setAttribute("aria-hidden", "true");
  frame.tabIndex = -1;
  frame.style.cssText =
    "position:fixed;left:-10000px;top:0;width:800px;height:600px;visibility:hidden";

  // Only the page that received the other end of the channel can answer on it.
  const { port1, port2 } = new MessageChannel();
  const id = crypto.randomUUID();
  const ready = Promise.withResolvers<void>();
  const result = Promise.withResolvers<Execution | null>();
  port1.onmessage = ({ data }: MessageEvent<Reply>) => {
    if ("type" in data) ready.resolve();
    else if (data.id === id) result.resolve(data.execution);
  };
  onLoad(frame, (target) => target.postMessage({ type: "connect" }, "*", [port2]));
  document.body.append(frame);

  return {
    ready: ready.promise,
    run(request: SandboxRequest) {
      port1.postMessage({ ...request, id });
      return result.promise;
    },
    close() {
      port1.close();
      frame.remove();
    },
  };
}

/** Shows the student's page inside `container`; returns how to remove it. */
export function showHtmlPreview(container: HTMLElement, source: string): () => void {
  const frame = createFrame("Prévia da sua página");
  frame.style.cssText = "width:100%;height:100%;border:0;background:#fff";
  // Without the guard an endless loop could freeze the tab, so show a notice.
  const guarded = guardLoops(source).catch((error: unknown) => {
    console.error("Could not prepare the HTML preview", error);
    return PREVIEW_ERROR;
  });
  onLoad(frame, async (target) => {
    target.postMessage({ type: "preview", source: await guarded }, "*");
  });
  container.replaceChildren(frame);
  return () => frame.remove();
}

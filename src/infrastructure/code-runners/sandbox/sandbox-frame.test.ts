// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { guardLoops } from "./loop-guard";
import { showHtmlPreview } from "./sandbox-frame";

vi.mock("./loop-guard", () => ({ guardLoops: vi.fn() }));

const PAGE = "<script>while (true) {}</script>";

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => vi.restoreAllMocks());

/** Shows the preview, lets the frame load and returns what was sent to it. */
async function sentToPreview(): Promise<string> {
  const container = document.body.appendChild(document.createElement("div"));
  const remove = showHtmlPreview(container, PAGE);
  const frame = container.querySelector("iframe")!;
  const send = vi.spyOn(frame.contentWindow!, "postMessage");
  frame.dispatchEvent(new Event("load"));
  await vi.waitFor(() => expect(send).toHaveBeenCalled());
  remove();
  return (send.mock.calls[0][0] as { source: string }).source;
}

describe("showHtmlPreview", () => {
  it("sends the guarded page", async () => {
    vi.mocked(guardLoops).mockResolvedValue("guarded");

    expect(await sentToPreview()).toBe("guarded");
  });

  it("shows a notice instead of an unguarded page when the guard fails", async () => {
    const cause = new Error("chunk not found");
    vi.mocked(guardLoops).mockRejectedValue(cause);

    const source = await sentToPreview();

    expect(source).toContain(
      "Não foi possível carregar a prévia. Recarregue a página.",
    );
    expect(source).not.toContain("while (true)");
    expect(console.error).toHaveBeenCalledWith(expect.any(String), cause);
  });
});

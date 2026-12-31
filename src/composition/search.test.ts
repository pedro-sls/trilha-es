import { afterEach, expect, it, vi } from "vitest";
import { loadSearch } from "./search";

afterEach(() => vi.unstubAllGlobals());

const index = [
  {
    id: "a",
    url: "/a/",
    title: "Funções",
    kind: "topic",
    disciplineName: "Base",
    text: "",
  },
];

it("retries after a failure and downloads the index only once", async () => {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValue(Response.json(index));
  vi.stubGlobal("fetch", fetch);

  await expect(loadSearch()).rejects.toThrow("503");
  const search = await loadSearch();
  await loadSearch();

  expect(search("funcoes")).toHaveLength(1);
  expect(fetch).toHaveBeenCalledTimes(2);
});

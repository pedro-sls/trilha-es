import { describe, expect, it } from "vitest";
import { keepNumeralsTogether } from "./discipline-name";

describe("keepNumeralsTogether", () => {
  it("glues only a trailing numeral to the word before it", () => {
    expect(keepNumeralsTogether("Programação para Web III")).toBe(
      "Programação para Web\u00a0III",
    );
    expect(keepNumeralsTogether("Redes de Computadores")).toBe("Redes de Computadores");
  });
});

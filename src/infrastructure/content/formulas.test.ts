import { describe, expect, it } from "vitest";
import { FormulaError, renderFormula } from "./formulas";

const SPACE = '<mspace width="0.1667em"></mspace>';

/** The visible MathML, with `_` where a thin space was added. */
function mathml(formula: string): string {
  return renderFormula(formula, false)
    .replace(/<annotation[\s\S]*<\/annotation>/, "")
    .replaceAll(SPACE, "_")
    .replaceAll("\u2061", "");
}

const text = (formula: string) => mathml(formula).replace(/<[^>]*>/g, "");

describe("renderFormula", () => {
  it.each([
    ["\\mathbb{R}", "ℝ"],
    ["\\mathbb{NZQC}", "ℕℤℚℂ"],
    ["\\mathbb{Ak1}", "𝔸𝕜𝟙"],
    ["\\mathcal{B}\\mathcal{A}", "ℬ𝒜"],
    ["\\mathbf{v1}", "𝐯𝟏"],
  ])("writes %s with Unicode letters", (formula, expected) => {
    expect(text(formula)).toBe(expected);
    expect(mathml(formula)).not.toContain("mathvariant");
  });

  it("keeps upright letters", () => {
    expect(mathml("\\mathrm{d}")).toContain('<mi mathvariant="normal">d</mi>');
  });

  it.each(["\\mathfrak{g}", "\\mathsf{A}", "\\boldsymbol{v}", "\\mathbf{\\alpha}"])(
    "refuses %s, which browsers would show without its style",
    (formula) => {
      expect(() => renderFormula(formula, false)).toThrow(FormulaError);
    },
  );

  it.each([
    ["\\operatorname{sen} x", "sen_x"],
    ["\\ln x", "ln_x"],
    ["2 \\cos x", "2_cos_x"],
    ["a \\sin \\theta", "a_sin_θ"],
    ["\\sin^2 x", "sin2_x"],
    ["x \\log_2 n", "x_log2_n"],
    ["\\sin \\cos x", "sin_cos_x"],
    ["(a) \\ln b", "(a)_ln_b"],
    ["\\int \\cos x", "∫_cos_x"],
  ])("separates the function name in %s", (formula, expected) => {
    expect(text(formula)).toBe(expected);
  });

  it.each([
    ["\\cos(x)", "cos(x)"],
    ["\\cos\\left(x\\right)", "cos(x)"],
    ["\\operatorname{sen}^2(x)", "sen2(x)"],
    ["\\max\\{a\\}", "max{a}"],
    ["1 + \\ln x", "1+ln_x"],
    ["-\\sin x", "−sin_x"],
  ])("adds no other space to %s", (formula, expected) => {
    expect(text(formula)).toBe(expected);
  });

  it("uses bars that stretch around a determinant or a norm", () => {
    expect(text("\\begin{vmatrix} a \\end{vmatrix}")).toBe("|a|");
    expect(text("\\left\\| v \\right\\|")).toBe("‖v‖");
    expect(text("a \\mid b")).toBe("a∣b");
  });

  it("does not repeat a space written by the author", () => {
    expect(mathml("\\operatorname{sen}\\,x")).not.toContain("_");
  });
});

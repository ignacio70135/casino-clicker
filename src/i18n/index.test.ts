import { test, expect } from "vitest";
import { translator, formatNumber } from "./index";
import es from "./es.json";
import en from "./en.json";
import type { Language } from "../core";

test("las claves de ambos idiomas coinciden", () => {
  expect(Object.keys(es).sort()).toEqual(Object.keys(en).sort());
});
test("t cambia de idioma en vivo", () => {
  let lang: Language = "es";
  const t = translator(() => lang);
  expect(t("money")).toBe("Dinero");
  lang = "en";
  expect(t("money")).toBe("Money");
});
test.each([
  [0, "0", "0"],
  [1000, "1.000", "1,000"],
  [999999, "999.999", "999,999"],
  [1e6, "1M", "1M"],
  [1500000, "1,5M", "1.5M"],
  [999999999, "999,99M", "999.99M"],
  [1e9, "1×10⁹", "1×10⁹"],
  [1.23e9, "1,23×10⁹", "1.23×10⁹"],
  [1e300, "1×10³⁰⁰", "1×10³⁰⁰"],
] as const)("formato de %s", (value, spanish, english) => {
  expect(formatNumber(value, "es")).toBe(spanish);
  expect(formatNumber(value, "en")).toBe(english);
});

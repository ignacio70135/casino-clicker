import es from "./es.json";
import en from "./en.json";
import type { Language } from "../core";

const messages = { es, en };
export type Key = keyof typeof es;
export function translator(language: () => Language) {
  return function t(key: Key) {
    return messages[language()][key];
  };
}

const locales = { es: "es-AR", en: "en-US" };
const superscripts = "⁰¹²³⁴⁵⁶⁷⁸⁹";
export function formatNumber(value: number, language: Language) {
  const locale = locales[language];
  if (Math.abs(value) < 1e6)
    return value.toLocaleString(locale, { maximumFractionDigits: 20 });
  if (Math.abs(value) < 1e9) {
    const millions = Math.trunc(value / 10000) / 100;
    return millions.toLocaleString(locale) + "M";
  }
  const [mantissa, exponent] = value.toExponential(2).split("e+");
  return (
    Number(mantissa).toLocaleString(locale) +
    "×10" +
    exponent.replace(/\d/g, (d) => superscripts[Number(d)])
  );
}

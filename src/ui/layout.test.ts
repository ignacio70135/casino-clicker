import { expect, test } from "vitest";
import { screenScale } from "./layout";
import es from "../i18n/es.json";
import en from "../i18n/en.json";

test.each([
  [1920, 1080, 1],
  [1280, 720, 2 / 3],
  [2560, 1080, 1],
  [960, 1080, 0.5],
  [3840, 2160, 2],
])("escala uniforme para %i × %i", (width, height, expected) => {
  expect(screenScale(width, height)).toBe(expected);
});

test("los dos idiomas cubren los mismos textos", () => {
  expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort());
});

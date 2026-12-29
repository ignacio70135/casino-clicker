import { expect, test } from "vitest";
import { screenScale } from "./layout";

test.each([
  [1920, 1080, 1],
  [1280, 720, 2 / 3],
  [2560, 1080, 1],
  [960, 1080, 0.5],
  [3840, 2160, 2],
])("escala uniforme para %i × %i", (width, height, expected) => {
  expect(screenScale(width, height)).toBe(expected);
});

export const screenWidth = 1920;
export const screenHeight = 1080;

export function screenScale(width: number, height: number) {
  return Math.min(width / screenWidth, height / screenHeight);
}

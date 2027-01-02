import { startGame } from "./ui/game";
import { drawScenes } from "./render/scenes";
import { screenHeight, screenScale, screenWidth } from "./ui/layout";
import "./ui/screen.css";

const screen = document.querySelector<HTMLElement>("#screen")!;
screen.style.width = screenWidth + "px";
screen.style.height = screenHeight + "px";
function resize() {
  screen.style.transform = `scale(${screenScale(innerWidth, innerHeight)})`;
}
resize();
window.addEventListener("resize", resize);

const tabs = screen.querySelectorAll<HTMLButtonElement>(".tabs button:enabled");
for (const tab of tabs) {
  tab.onclick = () => {
    for (const button of tabs)
      button.setAttribute("aria-pressed", String(button === tab));
  };
}

startGame(new URLSearchParams(location.search).get("debug") === "1");

await drawScenes(screen.querySelector("canvas")!);
screen.dataset.ready = "true";

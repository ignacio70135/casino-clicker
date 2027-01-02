import es from "./i18n/es.json";
import { drawScenes } from "./render/scenes";
import { screenHeight, screenScale, screenWidth } from "./ui/layout";
import "./ui/screen.css";

document.title = es.title;
const screen = document.querySelector<HTMLElement>("#screen")!;
screen.style.width = screenWidth + "px";
screen.style.height = screenHeight + "px";
function resize() {
  screen.style.transform = `scale(${screenScale(innerWidth, innerHeight)})`;
}
resize();
window.addEventListener("resize", resize);

screen.querySelector("header")!.setAttribute("aria-label", es.top);
for (const element of screen.querySelectorAll<HTMLElement>("[data-text]")) {
  element.textContent = es[element.dataset.text as keyof typeof es];
}
const tabs = screen.querySelectorAll<HTMLButtonElement>(".tabs button:enabled");
for (const tab of tabs) {
  tab.onclick = () => {
    for (const button of tabs)
      button.setAttribute("aria-pressed", String(button === tab));
  };
}

document.querySelector<HTMLElement>("#debug")!.hidden =
  new URLSearchParams(location.search).get("debug") !== "1";

await drawScenes(screen.querySelector("canvas")!);
screen.dataset.ready = "true";

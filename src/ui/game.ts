import { changeMoney, newGame } from "../core";
import { exportSave, importSave } from "../core/save";
import { simulation, nextSeed, type Speed } from "../core/simulation";
import { formatNumber, translator, type Key } from "../i18n";

const storageKey = "casino-clicker";
const seed = () => crypto.getRandomValues(new Uint32Array(1))[0];
const byId = (id: string) => document.getElementById(id)!;

export function startGame(debug: boolean) {
  let state = newGame(seed());
  let protectedSave = false;
  let message: Key | undefined;
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved !== null) state = importSave(saved);
  } catch {
    protectedSave = true;
  }

  const t = translator(() => state.language);
  const field = byId("save") as HTMLTextAreaElement;
  const speeds = document.querySelectorAll<HTMLButtonElement>("[data-speed]");
  const languages = ["es", "en"] as const;
  let loop = simulation(state, () => performance.now(), nextSeed);

  function status() {
    byId("status").textContent = protectedSave
      ? t("badLoad")
      : message
        ? t(message)
        : "";
  }
  function render() {
    document.documentElement.lang = state.language;
    document.title = t("title");
    document.querySelector("header")!.setAttribute("aria-label", t("top"));
    for (const element of document.querySelectorAll<HTMLElement>(
      "[data-text]",
    )) {
      element.textContent = t(element.dataset.text as Key);
    }
    field.placeholder = t("hint");
    byId("money").textContent = formatNumber(state.money, state.language);
    byId("rate").textContent = formatNumber(0, state.language);
    for (const lang of languages)
      byId(lang).setAttribute("aria-pressed", String(lang === state.language));
    status();
  }

  function save() {
    if (protectedSave) return;
    try {
      localStorage.setItem(storageKey, exportSave(state));
      if (message === "badWrite") message = undefined;
    } catch {
      message = "badWrite";
    }
    status();
  }
  function setSpeed(speed: Speed) {
    loop.setSpeed(speed);
    for (const button of speeds)
      button.setAttribute(
        "aria-pressed",
        String(Number(button.dataset.speed) === speed),
      );
  }
  function replace(next: typeof state, notice: Key) {
    state = next;
    loop = simulation(state, () => performance.now(), nextSeed);
    setSpeed(1);
    protectedSave = false;
    field.value = "";
    message = notice;
    save();
    render();
  }
  for (const lang of languages)
    byId(lang).onclick = () => {
      state.language = lang;
      save();
      render();
    };
  byId("export").onclick = () => {
    field.value = exportSave(state);
    field.select();
    message = "exported";
    status();
  };
  byId("import").onclick = () => {
    let next;
    try {
      next = importSave(field.value);
    } catch {
      message = "badImport";
      status();
      return;
    }
    if (confirm(t("confirmImport"))) replace(next, "imported");
  };

  byId("debug").hidden = !debug;
  byId("placeholder").hidden = debug;
  if (debug) {
    for (const action of ["thousand", "million", "multiply"] as const)
      byId(action).onclick = () => {
        changeMoney(state, action);
        save();
        render();
      };
    for (const button of speeds)
      button.onclick = () => setSpeed(Number(button.dataset.speed) as Speed);
    setSpeed(1);
    byId("erase").onclick = () => {
      if (confirm(t("confirmErase")))
        replace(newGame(seed(), state.language), "erased");
    };
  }
  render();
  window.setInterval(() => loop.advance(), 100);
  window.setInterval(save, 30_000);
  window.addEventListener("pagehide", save);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) save();
  });
}

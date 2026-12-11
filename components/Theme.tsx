"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const KEY = "rajnova_theme";
/** Runs before first paint (inlined in <head>) so there is no white flash in night mode. */
export const themeInit = `try{var t=localStorage.getItem("${KEY}");if(t!=="dark"&&t!=="light"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}`;

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => { setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light"); }, []);
  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem(KEY, next); } catch { /* storage blocked */ }
  };
  return (
    <button type="button" className="toolbtn" onClick={flip} aria-pressed={theme === "dark"} aria-label={theme === "dark" ? "Switch to day mode" : "Switch to night mode"} title={theme === "dark" ? "Day mode" : "Night mode"}>
      <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
    </button>
  );
}

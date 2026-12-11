import { LangToggle } from "./Lang";
import { ThemeToggle } from "./Theme";
import { SearchButton } from "./Search";

/** Search, language and night-mode buttons. Shown in the top bar (desktop) and the header (phones). */
export function Tools({ className = "" }: { className?: string }) {
  return <div className={`tools ${className}`}><SearchButton /><LangToggle /><ThemeToggle /></div>;
}

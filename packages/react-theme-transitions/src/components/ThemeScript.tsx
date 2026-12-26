interface ThemeScriptProps {
  storageKey?: string;
  defaultTheme?: "light" | "dark" | "system";
}

export function ThemeScript({
  storageKey = "theme",
  defaultTheme = "dark",
}: ThemeScriptProps) {
  const safeKey = JSON.stringify(storageKey).replace(/</g, "\\u003c");
  const safeDefault = JSON.stringify(defaultTheme);
  const systemFallback =
    defaultTheme === "system"
      ? "window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches"
      : defaultTheme === "dark";
  const systemDefault = `(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`;
  const script = `(function(){try{var key=${safeKey};var stored=localStorage.getItem(key);var theme=stored==="light"||stored==="dark"?stored:${defaultTheme === "system" ? systemDefault : safeDefault};document.documentElement.classList.toggle("dark",theme==="dark")}catch(e){document.documentElement.classList.toggle("dark",${systemFallback})}})();`;

  return (
    <script
      id="react-theme-transitions-theme-script"
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}

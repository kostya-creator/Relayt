import { useState, useEffect } from "react";

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    const root = document.documentElement;
    const isSystemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolvedDark = theme === "dark" || (theme === "system" && isSystemDark);

    root.classList.toggle("dark", resolvedDark);
    root.setAttribute("data-theme", resolvedDark ? "dark" : "light");
  }, [theme]);

  return [theme, setTheme];
};
import { useEffect, useState } from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "captionly:theme";

function getInitialTheme(): Theme {
  const stored = localStorage.getItem(STORAGE_KEY);

  return stored === "light" ? "light" : "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");

    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  }

  return { theme, toggleTheme };
}

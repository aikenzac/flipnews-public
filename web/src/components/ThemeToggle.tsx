import { useEffect, useState } from "react";

type ThemeId = "light" | "dark" | "pastel" | "retro" | "eighty" | "modern";

const THEMES: { id: ThemeId; label: string }[] = [
  { id: "light", label: "Clair" },
  { id: "dark", label: "Sombre" },
  { id: "pastel", label: "Pastel" },
  { id: "retro", label: "Rétro" },
  { id: "eighty", label: "Années 80" },
  { id: "modern", label: "Moderne" }
];

function applyTheme(theme: ThemeId) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") as ThemeId | null;
    const initial = saved && THEMES.find((t) => t.id === saved)
      ? saved
      : "light";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = e.target.value as ThemeId;
    setTheme(next);
    applyTheme(next);
  }

  return (
    <select
      value={theme}
      onChange={handleChange}
      style={{ padding: "0.25rem 0.5rem", fontSize: "0.8rem" }}
    >
      {THEMES.map((t) => (
        <option key={t.id} value={t.id}>
          {t.label}
        </option>
      ))}
    </select>
  );
}

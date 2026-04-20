import { useEffect, useState } from "react";
import { ToggleThemeContext } from "./ToggleThemeContext";
import { getItem, setItem } from "../../utils/localStorage";

export function ToggleThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState(() => {
    const item = getItem("theme");

    return (item as string) || "light";
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    setItem("theme", theme);

    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
  }, [theme]);

  return (
    <ToggleThemeContext value={{ toggleTheme, theme }}>
      {children}
    </ToggleThemeContext>
  );
}

import { createContext } from "react";

export const ToggleThemeContext = createContext({
  theme: "light",
  toggleTheme: () => {},
});
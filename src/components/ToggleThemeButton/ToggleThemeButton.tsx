import { useContext } from "react";
import { ToggleThemeContext } from "../../contexts/ToggleThemeContext/ToggleThemeContext";
import { MoonIcon, SunIcon } from "lucide-react";

function ToggleThemeButton() {
  const { toggleTheme, theme } = useContext(ToggleThemeContext);

  return (
    <button
      className="flex items-center justify-center fixed top-1 right-1.5 w-8 h-8 rounded-lg cursor-pointer"
      onClick={toggleTheme}
    >
      {theme === "light" ? (
        <SunIcon className="text-amber-300" />
      ) : (
        <MoonIcon className="text-stone-200" />
      )}
    </button>
  );
}

export default ToggleThemeButton;

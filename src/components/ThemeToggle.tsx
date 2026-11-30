
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {

  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
    >
      {theme === "light"
        ? "Switch to Dark Mode"
        : "Switch to Light Mode"}
    </button>
  );
}

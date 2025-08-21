import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div style={{ 
        background: theme === "light" ? "#fff" : "#333", 
        color: theme === "light" ? "#000" : "#fff", 
        minHeight: "100vh", padding: "20px"
      }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

function ThemeSwitcher() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div>
      <h2>Theme: {theme}</h2>
      <button onClick={toggleTheme}>Switch Theme</button>
    </div>
  );
}

export default function ThemeDemo() {
  return (
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>
  );
}

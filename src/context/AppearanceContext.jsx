import { createContext, useContext } from "react";
import { useTheme } from "../hooks/useTheme";
import { useRefuseGlass } from "../hooks/useRefuseGlass";
import { useAccentColor } from "../hooks/useAccentColor"

const AppearanceContext = createContext(null);

export const AppearanceProvider = ({ children }) => {
  const [theme, setTheme] = useTheme();
  const [refuseGlass, setRefuseGlass] = useRefuseGlass();
  const [accentColor, setAccentColor] = useAccentColor();

  return (
    <AppearanceContext.Provider value={{ theme, setTheme, refuseGlass, setRefuseGlass, accentColor, setAccentColor }}>
      {children}
    </AppearanceContext.Provider>
  );
};

export const useAppearance = () => useContext(AppearanceContext);
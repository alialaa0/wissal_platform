import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext({
  isLit: true,
  isDark: false,
  toggleLamp: () => {},
  setIsLit: () => {},
});

export function ThemeProvider({ children }) {
  // Lamp starts ON (warm daytime theme) by default
  const [isLit, setIsLit] = useState(true);

  const toggleLamp = useCallback(() => {
    setIsLit((prev) => !prev);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', !isLit);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isLit ? '#FAF6F2' : '#141210');
    }
  }, [isLit]);

  const value = useMemo(
    () => ({
      isLit,
      isDark: !isLit,
      toggleLamp,
      setIsLit,
    }),
    [isLit, toggleLamp]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

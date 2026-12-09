
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null)

export function ThemeProvider({children}) {
    const [theme, setTheme] = useState('dark')

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export function useTheme() {
    const ctx = useContext(ThemeContext);
    if (!ctx) {
        throw new Error('useTheme must be used inside of ThemeProvider')
    }
    return ctx;
}
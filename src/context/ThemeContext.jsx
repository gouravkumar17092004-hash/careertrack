
import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('careertrack-theme') === 'dark'
      ? 'dark'
      : 'light'
  })

  useEffect(() => {
    document.documentElement.classList.toggle(
      'dark',
      theme === 'dark'
    )

    localStorage.setItem(
      'careertrack-theme',
      theme
    )
  }, [theme])

  const toggleTheme = () => {
    setTheme(previous =>
      previous === 'light' ? 'dark' : 'light'
    )
  }

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}

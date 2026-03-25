import type { ThemeType } from "../types"

export interface ThemedButtonProps {
  theme?: ThemeType;
  toggleTheme: (e: React.MouseEvent) => void;
}

export default function ThemedButton({theme, toggleTheme}: ThemedButtonProps) {
  return (
    <>
      <button className={`btn ${theme}`} onClick={toggleTheme}>{theme}</button>
    </>
  )
}
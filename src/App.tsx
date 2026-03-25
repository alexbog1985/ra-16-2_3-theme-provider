import { useState } from 'react';
import './App.css'
import ThemedButton from "./components/ThemedButton.tsx";
import { withTheme } from './hoc/withTheme.tsx';
import type { ThemeType } from './types.ts';

const ButtonWithTheme = withTheme(ThemedButton);

function App() {
  const [theme, setTheme] = useState<ThemeType>('light');

  const toggleTheme = (e: React.MouseEvent) => {
    e.preventDefault();
    setTheme(theme === 'light' ? 'dark' : 'light' );
  }

  return (
    <>
      <ButtonWithTheme theme={theme} toggleTheme={toggleTheme} />
    </>
  )
}

export default App

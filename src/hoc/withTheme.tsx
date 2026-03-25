import type { ThemeType } from "../types"

export function withTheme<P extends {theme?: ThemeType}>(
  Component: React.ComponentType<P>,
): React.FC<P> {
  return function ComponentWithTheme(props) {
    const theme = props.theme ?? 'dark'
    return <Component {...props} theme={theme} />
  }
}
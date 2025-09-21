import { ThemeProvider } from '../ThemeProvider'
import { ThemeToggle } from '../ThemeToggle'

export default function ThemeToggleExample() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div className="p-8">
        <ThemeToggle />
      </div>
    </ThemeProvider>
  )
}
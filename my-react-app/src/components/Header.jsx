import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <a href="#top" className="brand" data-cursor="INDEX">
        KRYSTAL / 26
      </a>
      <nav className="nav-links">
        <a href="#about" data-cursor="READ">About</a>
        <a href="#works" data-cursor="EXPLORE">Works</a>
        <a href="#guestbook" data-cursor="SIGN">Guestbook</a>
        <button
          type="button"
          onClick={toggleTheme}
          className="theme-btn"
          data-cursor="THEME"
        >
          {theme === 'light' ? 'Dusk' : 'Light'}
        </button>
      </nav>
    </header>
  );
}
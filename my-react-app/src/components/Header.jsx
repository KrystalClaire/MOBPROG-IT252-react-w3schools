import React from 'react';
import headerStyles from './Header.module.css';
import { Link } from 'react-router-dom';

const Header = ({ darkMode, onToggleTheme }) => {
  return (
    <nav className={headerStyles.navbar}>
      <h2>Krystal Claire Alvarez | APC</h2>

      <div>
        <Link
          to="/"
          style={{ color: 'white', marginRight: '15px' }}
        >
          Projects
        </Link>

        <Link
          to="/contact"
          style={{ color: 'white', marginRight: '15px' }}
        >
          Contact
        </Link>

        <button onClick={onToggleTheme}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Header;

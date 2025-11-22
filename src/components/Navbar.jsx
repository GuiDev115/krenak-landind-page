import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          Povo Krenak
        </Link>
        
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <Link to="/" className="navbar-link" onClick={closeMenu}>Início</Link>
          </li>
          <li className="navbar-item">
            <Link to="/historia" className="navbar-link" onClick={closeMenu}>História</Link>
          </li>
          <li className="navbar-item">
            <Link to="/cultura" className="navbar-link" onClick={closeMenu}>Cultura</Link>
          </li>
          <li className="navbar-item">
            <Link to="/territorio" className="navbar-link" onClick={closeMenu}>Território</Link>
          </li>
          <li className="navbar-item">
            <Link to="/resistencia" className="navbar-link" onClick={closeMenu}>Resistência</Link>
          </li>
          <li className="navbar-item">
            <Link to="/referencias" className="navbar-link" onClick={closeMenu}>Referências</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

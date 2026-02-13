import { Link, useLocation } from 'react-router-dom';
import './Header.css';

function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">⚔️</div>
          <span className="logo-text">RHODES ISLAND</span>
        </Link>
        
        <nav className="nav-menu">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            Inicio
          </Link>
          <Link to="/operators" className={`nav-link ${isActive('/operators')}`}>
            Operadores
          </Link>
          <Link to="/contact" className={`nav-link ${isActive('/contact')}`}>
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;

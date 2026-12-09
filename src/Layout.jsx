import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCode, faBars, faXmark } from '@fortawesome/free-solid-svg-icons';
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const LINKS = [
  { to: '/Accueil', label: 'Accueil' },
  { to: '/AboutMe', label: 'À propos' },
  { to: '/About', label: 'Compétences' },
  { to: '/Portfolio', label: 'Portfolio' },
  { to: '/Contact', label: 'Contact' },
];

const SOCIALS = [
  { href: 'https://github.com/Mateo-BTZ', label: 'GitHub', icon: faGithub },
  {
    href: 'https://www.linkedin.com/in/mat%C3%A9o-balthazard-96a4021ab/',
    label: 'LinkedIn',
    icon: faLinkedin,
  },
];

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  // Referme le menu mobile à chaque changement de page
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Referme le menu mobile au clic extérieur ou avec la touche Échap
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onPointerDown = (e) => {
      const insideNav = navRef.current?.contains(e.target);
      const onToggle = toggleRef.current?.contains(e.target);
      if (!insideNav && !onToggle) setMenuOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="layout">
      <header className="site-header">
        <NavLink to="/Accueil" className="logo" aria-label="Retour à l'accueil">
          <FontAwesomeIcon icon={faCode} className="slow-spin" />
        </NavLink>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
        </button>
      </header>

      <nav
        ref={navRef}
        id="main-nav"
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        aria-label="Navigation principale"
      >
        <ul className="main-nav__links">
          {LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} className="nav-link">
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <ul className="socials">
          {SOCIALS.map(({ href, label, icon }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="social-link">
                <FontAwesomeIcon icon={icon} />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;

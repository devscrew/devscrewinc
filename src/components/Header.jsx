import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Header.scss';

// Importing JS config
import menuConfig from '../config/menuConfig.js';
import siteConfig from '../config/siteConfig.js';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openLevels, setOpenLevels] = useState({
    level1: null, // Top-level menu (e.g., "Services")
    level2: null, // Second-level menu (e.g., "NetSuite", "SuiteCommerce")
    level3: null  // Third-level menu (e.g., "Implementation", "Customization")
  });
  const [currentPath, setCurrentPath] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const closeAll = () => {
    setIsOpen(false);
    setOpenLevels({ level1: null, level2: null, level3: null });
  };

  // Close all menus when navigating
  useEffect(() => {
    setCurrentPath(location.pathname);
    setIsOpen(false);
    setOpenLevels({
      level1: null,
      level2: null,
      level3: null
    });
  }, [location.pathname]);

  // Close all menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const header = document.querySelector('.header');
      if (header && !header.contains(event.target)) {
        setIsOpen(false);
        setOpenLevels({
          level1: null,
          level2: null,
          level3: null
        });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Escape closes the menu
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeAll();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Handle menu hover for desktop - only for top-level items with children
  const handleMouseEnter = (path, level) => {
    // For desktop, we want to close any previously opened menus at this level and below
    setOpenLevels(prev => {
      let newLevels = { ...prev };

      if (level === 1) {
        // When hovering over top-level item, close everything below it
        newLevels.level1 = path;
        newLevels.level2 = null;
        newLevels.level3 = null;
      } else if (level === 2) {
        // When hovering over second-level item, close third-level items but keep parent open
        if (prev.level1 !== null) { // Only proceed if parent is open
          newLevels.level2 = path;
          newLevels.level3 = null;
        }
      } else if (level === 3) {
        // When hovering over third-level item, keep parent menu items open
        if (prev.level1 !== null && prev.level2 !== null) { // Only proceed if parents are open
          newLevels.level3 = path;
        }
      }

      return newLevels;
    });
  };

  // Handle menu hover leave for desktop - close submenu when mouse leaves dropdown
  const handleMouseLeave = (path, level) => {
    // For desktop, we want to close the submenu when leaving it
    // This will only be called on the dropdown container itself, not the toggle button
    setOpenLevels(prev => {
      let newLevels = { ...prev };

      // Only close if we're leaving a dropdown that's currently open
      if (level === 1 && prev.level1 === path) {
        newLevels.level1 = null;
        newLevels.level2 = null;
        newLevels.level3 = null;
      } else if (level === 2 && prev.level2 === path) {
        newLevels.level2 = null;
        newLevels.level3 = null;
      } else if (level === 3 && prev.level3 === path) {
        newLevels.level3 = null;
      }

      return newLevels;
    });
  };

  // Mobile tap: open/close a submenu at its own level, keeping its parents open
  const toggleMenu = (path, level) => {
    setOpenLevels(prev => {
      if (level === 1) {
        return prev.level1 === path
          ? { level1: null, level2: null, level3: null }
          : { level1: path, level2: null, level3: null };
      }
      if (level === 2) {
        return { ...prev, level2: prev.level2 === path ? null : path, level3: null };
      }
      return { ...prev, level3: prev.level3 === path ? null : path };
    });
  };

  // Function to check if a path is currently open at a specific level
  const isPathOpen = (path, level) => {
    if (level === 1) return openLevels.level1 === path;
    if (level === 2) return openLevels.level2 === path;
    if (level === 3) return openLevels.level3 === path;
    return false;
  };

  // Function to render nested menu items recursively
  const renderMenuItems = (items, level = 0) => {
    return items.map((item) => (
      <div key={item.path} className="nav-item">
        {item.submenu ? (
          <div
            className="dropdown-container"
            onMouseLeave={() => handleMouseLeave(item.path, level + 1)}
          >
            {/* For top-level items with children, use hover for desktop */}
            <button
              className={`nav-link dropdown-toggle ${isPathOpen(item.path, level + 1) ? 'active' : ''}`}
              onMouseEnter={(e) => {
                // Only apply hover behavior on desktop (min-width: 769px)
                const isDesktop = window.innerWidth >= 769;
                if (isDesktop) {
                  handleMouseEnter(item.path, level + 1);
                }
              }}
              onClick={(e) => {
                // Desktop: the submenu opens on hover, so a click goes to the page.
                // Mobile: a tap opens the submenu (it has its own overview link).
                const isDesktop = window.innerWidth >= 769;
                if (isDesktop) {
                  navigate(item.path);
                } else {
                  e.preventDefault();
                  toggleMenu(item.path, level + 1);
                }
              }}
              aria-expanded={isPathOpen(item.path, level + 1)}
              aria-controls={`dropdown-menu-${item.path}`}
            >
              {item.label}
            </button>
            <div
              id={`dropdown-menu-${item.path}`}
              className={`dropdown-menu ${isPathOpen(item.path, level + 1) ? 'open' : ''}`}
            >
              {/* Mobile only (hidden on desktop in Header.scss): link to the parent page itself */}
              <div className="nav-item dropdown-overview">
                <Link
                  to={item.path}
                  className={`nav-link ${currentPath === item.path ? 'active' : ''}`}
                  onClick={closeAll}
                >
                  {level === 0 ? `All ${item.label.toLowerCase()}` : 'Overview'}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
              {renderMenuItems(item.submenu, level + 1)}
            </div>
          </div>
        ) : (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${currentPath === item.path ? 'active' : ''}`}
            onClick={closeAll}
          >
            {item.label}
          </Link>
        )}
      </div>
    ));
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <div className="logo-icon">
            <img src={siteConfig.logo.src} alt={siteConfig.logo.alt} />
          </div>
          <Link to="/" className="logo-text">{siteConfig.name}</Link>
        </div>

        {/* Three bars; they turn into an X when the menu is open (styles in Header.scss) */}
        <button
          className={`mobile-menu-toggle ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header-nav ${isOpen ? 'open' : ''}`}>
          <div className="nav-links">
            {renderMenuItems(menuConfig.menu)}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;

import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiUser, FiLogIn, FiGlobe } from 'react-icons/fi';
import { useLanguage } from '../../../context/LanguageContext';
import { useAuth } from '../../../context/AuthContext';
import { ROUTES, LANGUAGES, type Language } from '../../../constants';
import { Button } from '../../ui/Button';
import styles from './Header.module.css';

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const { user, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isMenuOpen]);

  const navItems = [
    { path: ROUTES.HOME, label: t('nav.home') },
    { path: ROUTES.CATEGORIES, label: t('nav.categories') },
    { path: ROUTES.MASTERS, label: t('nav.masters') },
    { path: ROUTES.PROJECTS, label: t('nav.projects') },
    { path: ROUTES.ORDERS, label: t('nav.orders') },
    { path: ROUTES.HOW_IT_WORKS, label: t('nav.howItWorks') },
    { path: ROUTES.PRICING, label: t('nav.pricing') },
  ];

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsLangOpen(false);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link to={ROUTES.HOME} className={styles.logo}>
          <span className={styles.logoText}>ALLIANCE</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.active : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className={styles.actions}>
          {/* Language Selector */}
          <div className={styles.langSelector}>
            <button
              className={styles.langButton}
              onClick={() => setIsLangOpen(!isLangOpen)}
            >
              <FiGlobe />
              <span>{language.toUpperCase()}</span>
              <FiChevronDown className={`${styles.chevron} ${isLangOpen ? styles.open : ''}`} />
            </button>
            {isLangOpen && (
              <div className={styles.langDropdown}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    className={`${styles.langOption} ${language === lang.code ? styles.activeLang : ''}`}
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth Buttons */}
          {isAuthenticated && user ? (
            <Link to={ROUTES.DASHBOARD} className={styles.userButton}>
              <FiUser />
              <span>{user.firstName}</span>
            </Link>
          ) : (
            <div className={styles.authButtons}>
              <Button variant="ghost" size="small" as={Link} to="/login">
                <FiLogIn />
                {t('nav.login')}
              </Button>
              <Button variant="primary" size="small" as={Link} to="/register">
                {t('nav.register')}
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.mobileNavLink} ${isActive ? styles.active : ''}`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.mobileLang}>
          <span className={styles.mobileLangLabel}>{t('common.language')}:</span>
          <div className={styles.mobileLangButtons}>
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                className={`${styles.mobileLangButton} ${language === lang.code ? styles.activeLang : ''}`}
                onClick={() => handleLanguageChange(lang.code)}
              >
                {lang.code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.mobileAuth}>
          {isAuthenticated && user ? (
            <Button variant="primary" as={Link} to={ROUTES.DASHBOARD} onClick={() => setIsMenuOpen(false)}>
              <FiUser />
              {t('nav.dashboard')}
            </Button>
          ) : (
            <>
              <Button variant="outline" as={Link} to="/login" onClick={() => setIsMenuOpen(false)}>
                {t('nav.login')}
              </Button>
              <Button variant="primary" as={Link} to="/register" onClick={() => setIsMenuOpen(false)}>
                {t('nav.register')}
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

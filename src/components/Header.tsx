import React, { useState, useRef, useEffect } from 'react';
import { PhoneCall, Globe, Menu, X, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface HeaderProps {
  onOpenModal: (title: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = i18n.language || 'uz';
  const currentLangLabel = currentLang.startsWith('ru') ? 'RU' : currentLang.startsWith('en') ? 'EN' : 'UZ';

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsLangDropdownOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <>
      {/* TOP INDUSTRIAL MARQUEE TAPE */}
      <div className="industrial-tape">
        <div className="tape-track">
          <span>{t('marquee.t1')}</span>
          <span>{t('marquee.t2')}</span>
          <span>{t('marquee.t3')}</span>
          <span>{t('marquee.t4')}</span>
          <span>{t('marquee.t5')}</span>
          <span>{t('marquee.t1')}</span>
          <span>{t('marquee.t2')}</span>
        </div>
      </div>

      {/* STICKY HEADER */}
      <header className="main-header">
        <div className="container header-container">
          {/* LOGO (LEFT) */}
          <a href="#" className="header-logo" onClick={closeMenu}>
            <div className="logo-badge">
              [ GMG ]
            </div>
            <div className="logo-text-group">
              <div className="logo-title">
                GMG SERVICE
              </div>
              <div className="logo-subtitle">
                {t('header.logoSub')}
              </div>
            </div>
          </a>

          {/* DESKTOP NAV LINKS */}
          <nav className="desktop-nav">
            <a href="#services">{t('header.navServices')}</a>
            <a href="#portfolio">{t('header.navPortfolio')}</a>
            <a href="#prices">{t('header.navPrices')}</a>
            <a href="#reviews">{t('header.navReviews')}</a>
            <a href="#about">{t('header.navAbout')}</a>
            <a href="#contacts">{t('header.navContacts')}</a>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="desktop-actions">
            {/* BRUTALIST COMPACT ACCORDION LANGUAGE SWITCHER */}
            <div className="lang-dropdown-container" ref={dropdownRef}>
              <button 
                type="button" 
                className="lang-dropdown-trigger" 
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              >
                <Globe size={14} />
                <span>{currentLangLabel}</span>
                <ChevronDown size={14} style={{ transform: isLangDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }} />
              </button>

              {isLangDropdownOpen && (
                <div className="lang-dropdown-menu">
                  {[
                    { code: 'uz', label: 'UZ' },
                    { code: 'ru', label: 'RU' },
                    { code: 'en', label: 'EN' }
                  ].map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`lang-dropdown-item ${currentLang.startsWith(lang.code) ? 'active' : ''}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a 
              href="tel:+998712009988"
              className="brutal-btn header-call-btn" 
              onClick={(e) => {
                // Open modal on desktop, allow direct phone call on mobile
                if (window.innerWidth > 768) {
                  e.preventDefault();
                  onOpenModal(t('header.callBtn'));
                }
              }}
              title={t('header.callBtn')}
              aria-label={t('header.callBtn')}
              style={{ padding: '8px 12px', display: 'inline-flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
            >
              <svg viewBox="0 0 482.6 482.6" width="18" height="18">
                <path d="M98.339 320.8c47.6 56.9 104.9 101.7 170.3 133.4 24.9 11.8 58.2 25.8 95.3 28.2 2.3.1 4.5.2 6.8.2 24.9 0 44.9-8.6 61.2-26.3.1-.1.3-.3.4-.5 5.8-7 12.4-13.3 19.3-20 4.7-4.5 9.5-9.2 14.1-14 21.3-22.2 21.3-50.4-.2-71.9l-60.1-60.1c-10.2-10.6-22.4-16.2-35.2-16.2s-25.1 5.6-35.6 16.1l-35.8 35.8c-3.3-1.9-6.7-3.6-9.9-5.2-4-2-7.7-3.9-11-6-32.6-20.7-62.2-47.7-90.5-82.4-14.3-18.1-23.9-33.3-30.6-48.8 9.4-8.5 18.2-17.4 26.7-26.1 3-3.1 6.1-6.2 9.2-9.3 10.8-10.8 16.6-23.3 16.6-36s-5.7-25.2-16.6-36l-29.8-29.8c-3.5-3.5-6.8-6.9-10.2-10.4-6.6-6.8-13.5-13.8-20.3-20.1-10.3-10.1-22.4-15.4-35.2-15.4-12.7 0-24.9 5.3-35.6 15.5l-37.4 37.4c-13.6 13.6-21.3 30.1-22.9 49.2-1.9 23.9 2.5 49.3 13.9 80 17.5 47.5 43.9 91.6 83.1 138.7m-72.6-216.6c1.2-13.3 6.3-24.4 15.9-34l37.2-37.2c5.8-5.6 12.2-8.5 18.4-8.5 6.1 0 12.3 2.9 18 8.7 6.7 6.2 13 12.7 19.8 19.6 3.4 3.5 6.9 7 10.4 10.6l29.8 29.8c6.2 6.2 9.4 12.5 9.4 18.7s-3.2 12.5-9.4 18.7c-3.1 3.1-6.2 6.3-9.3 9.4-9.3 9.4-18 18.3-27.6 26.8l-.5.5c-8.3 8.3-7 16.2-5 22.2.1.3.2.5.3.8 7.7 18.5 18.4 36.1 35.1 57.1 30 37 61.6 65.7 96.4 87.8 4.3 2.8 8.9 5 13.2 7.2 4 2 7.7 3.9 11 6 .4.2.7.4 1.1.6 3.3 1.7 6.5 2.5 9.7 2.5 8 0 13.2-5.1 14.9-6.8l37.4-37.4c5.8-5.8 12.1-8.9 18.3-8.9 7.6 0 13.8 4.7 17.7 8.9l60.3 60.2c12 12 11.9 25-.3 37.7-4.2 4.5-8.6 8.8-13.3 13.3-7 6.8-14.3 13.8-20.9 21.7-11.5 12.4-25.2 18.2-42.9 18.2-1.7 0-3.5-.1-5.2-.2-32.8-2.1-63.3-14.9-86.2-25.8-62.2-30.1-116.8-72.8-162.1-127-37.3-44.9-62.4-86.7-79-131.5-10.3-27.5-14.2-49.6-12.6-69.7" fill="currentColor"/>
              </svg>
              <span>{t('header.callBtn')}</span>
            </a>
          </div>

          {/* MOBILE BURGER BUTTON (RIGHT) */}
          <button 
            className="mobile-burger-btn brutal-btn" 
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER & BLURRED BACKDROP */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMenu}>
          <div className="mobile-menu-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-header">
              <span className="brutal-badge brutal-badge-yellow">МЕНЮ / MENU</span>
              <button className="mobile-drawer-close" onClick={closeMenu}>
                <X size={24} />
              </button>
            </div>

            {/* NAV LINKS STACK */}
            <nav className="mobile-nav">
              <a href="#services" onClick={closeMenu}>{t('header.navServices')}</a>
              <a href="#portfolio" onClick={closeMenu}>{t('header.navPortfolio')}</a>
              <a href="#prices" onClick={closeMenu}>{t('header.navPrices')}</a>
              <a href="#reviews" onClick={closeMenu}>{t('header.navReviews')}</a>
              <a href="#about" onClick={closeMenu}>{t('header.navAbout')}</a>
              <a href="#contacts" onClick={closeMenu}>{t('header.navContacts')}</a>
            </nav>

            <div className="mobile-drawer-divider" />

            {/* LANGUAGE SWITCHER IN MOBILE MENU */}
            <div className="mobile-drawer-section">
              <div className="mobile-lang-row">
                {[
                  { code: 'uz', label: 'UZ' },
                  { code: 'ru', label: 'RU' },
                  { code: 'en', label: 'EN' }
                ].map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code)}
                    className={`mobile-lang-btn ${currentLang.startsWith(lang.code) ? 'active' : ''}`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* PHONE & CALL BUTTON IN MOBILE MENU */}
            <div className="mobile-drawer-section">
              <a href="tel:+998712009988" className="header-phone">
                +998 (71) 200-99-88
              </a>
              <div style={{ marginTop: '4px' }}>
                <span className="brutal-badge brutal-badge-yellow">
                  {t('header.schedule')}
                </span>
              </div>

              <a 
                href="tel:+998712009988"
                className="brutal-btn" 
                style={{ width: '100%', marginTop: '16px', justifyContent: 'center', textDecoration: 'none' }}
                onClick={closeMenu}
              >
                <PhoneCall size={16} />
                {t('header.callBtn')}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'
import Flag from '../flags/Flag'
import './Header.css'

const Header = () => {
  const { language, setLanguage, t } = useLanguage()
  const [showLangMenu, setShowLangMenu] = useState(false)
  const modalRef = useRef<HTMLDivElement>(null)

  const languages = [
    { code: 'ru' as const, name: t('header.language.russian'), flag: 'ru' },
    { code: 'en' as const, name: t('header.language.english'), flag: 'gb' },
    { code: 'uz' as const, name: t('header.language.uzbek'), flag: 'uz' },
    { code: 'in' as const, name: t('header.language.hindi'), flag: 'in' },
    { code: 'br' as const, name: t('header.language.portuguese'), flag: 'br' },
    { code: 'sa' as const, name: t('header.language.arabic'), flag: 'sa' },
    { code: 'es' as const, name: t('header.language.spanish'), flag: 'es' },
  ]

  // Блокировка скролла при открытом модальном окне
  useEffect(() => {
    if (showLangMenu) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [showLangMenu])

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showLangMenu) {
        setShowLangMenu(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [showLangMenu])

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="url(#gradient)" />
            {/* Три свечи */}
            <rect x="10" y="22" width="6" height="8" rx="1" fill="white" />
            <rect x="17" y="16" width="6" height="14" rx="1" fill="white" />
            <rect x="24" y="10" width="6" height="20" rx="1" fill="white" />
            
            <defs>
              <linearGradient id="gradient" x1="0" y1="0" x2="40" y2="40">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
          </svg>
          <span className="logo-text">LT AI</span>
        </Link>

        <div className="header-right">
          <div className="language-selector">
            <button
              className="language-button"
              onClick={() => setShowLangMenu(!showLangMenu)}
              aria-label="Select language"
            >
              <div className="language-button-flag">
                <Flag 
                  code={languages.find(lang => lang.code === language)?.flag || 'gb'} 
                  size={44}
                  className="language-button-flag-img"
                />
              </div>
            </button>
          </div>

          <Link to="/profile" className="user-button">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
        </div>
      </div>
      {showLangMenu && createPortal(
        <>
          <div className="language-modal-backdrop" onClick={() => setShowLangMenu(false)}></div>
          <div className="language-modal" ref={modalRef}>
            <div className="language-modal-header">
              <h3 className="language-modal-title">{t('header.selectLanguage')}</h3>
              <button 
                className="language-modal-close"
                onClick={() => setShowLangMenu(false)}
                aria-label="Close"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div className="language-modal-list">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  className={`language-modal-option ${language === lang.code ? 'active' : ''}`}
                  onClick={() => {
                    setLanguage(lang.code)
                    setShowLangMenu(false)
                  }}
                >
                  <div className="language-modal-flag">
                    <Flag code={lang.flag} size={32} className="language-modal-flag-img" />
                  </div>
                  <span className="language-modal-name">{lang.name}</span>
                </button>
              ))}
            </div>
          </div>
        </>,
        document.body
      )}
    </header>
  )
}

export default Header


import { useState, useEffect } from 'react'
import { SignalData } from '../../App'
import Flag from '../flags/Flag'
import { useLanguage } from '../../contexts/LanguageContext'
import './SignalCard.css'

interface SignalCardProps {
  signal: SignalData
}

const SignalCard = ({ signal }: SignalCardProps) => {
  const { t } = useLanguage()
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    const updateExpiration = () => {
      const now = Date.now()
      const expired = now >= signal.expiresAt
      setIsExpired(expired)
    }

    updateExpiration()
    const interval = setInterval(updateExpiration, 1000)
    return () => clearInterval(interval)
  }, [signal])

  // Убираем приставку OTC если есть
  const pairWithoutOtc = signal.currencyPair.replace(/^OTC /, '')
  // Разбираем валютную пару на две части
  const [baseCurrency, quoteCurrency] = pairWithoutOtc.split('/')
  
  return (
    <div className="signal-card">
      <div className="signal-card-header">
        <h3 className="signal-card-title">{t('signal.title')}</h3>
        <div className={`signal-badge ${isExpired ? 'inactive' : 'active'}`}>
          {isExpired ? t('signal.expired') : t('signal.active')}
        </div>
      </div>

      <div className="signal-card-content">
        <div className="signal-info-row">
          <span className="signal-label">{t('signal.pair')}</span>
          <div className="signal-pair-value">
            <Flag code={baseCurrency} size={20} className="pair-flag" />
            <Flag code={quoteCurrency} size={20} className="pair-flag" />
            <span className="signal-value">{signal.currencyPair}</span>
          </div>
        </div>

        <div className="signal-info-row">
          <span className="signal-label">{t('signal.timeframe')}</span>
          <span className="signal-value">{signal.timeframe}</span>
        </div>

        <div className="signal-info-row">
          <span className="signal-label">{t('signal.accuracy')}</span>
          <div className="accuracy-wrapper">
            <div className="accuracy-bar">
              <div
                className="accuracy-fill"
                style={{ width: `${signal.accuracy}%` }}
              ></div>
            </div>
            <span className="accuracy-value">{signal.accuracy}%</span>
          </div>
        </div>

        <div className="signal-direction">
          <span className="signal-label">{t('signal.direction')}</span>
          <div className={`direction-indicator ${signal.direction}`}>
            {signal.direction === 'up' ? (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="direction-arrow">
                  <path d="M7 14L12 9L17 14H7Z" />
                </svg>
                <span>{t('signal.direction.up')}</span>
              </>
            ) : (
              <>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="direction-arrow">
                  <path d="M7 10L12 15L17 10H7Z" />
                </svg>
                <span>{t('signal.direction.down')}</span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignalCard


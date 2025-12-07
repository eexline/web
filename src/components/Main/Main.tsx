import { useState, useEffect } from 'react'
import SignalCard from '../SignalCard/SignalCard'
import TradingViewChart from '../TradingViewChart/TradingViewChart'
import Flag from '../flags/Flag'
import { SignalData } from '../../App'
import { useLanguage } from '../../contexts/LanguageContext'
import './Main.css'

interface MainProps {
  selectedMarket: 'forex' | 'otc'
  setSelectedMarket: (market: 'forex' | 'otc') => void
  selectedPair: string
  setSelectedPair: (pair: string) => void
  selectedTimeframe: string
  setSelectedTimeframe: (timeframe: string) => void
  signal: SignalData | null
  onGetSignal: () => void
  pairCooldowns: Record<string, number>
}

const forexPairs = [
  { value: 'EUR/USD', label: 'EUR/USD', flags: ['eu', 'us'] },
  { value: 'GBP/USD', label: 'GBP/USD', flags: ['gb', 'us'] },
  { value: 'USD/JPY', label: 'USD/JPY', flags: ['us', 'jp'] },
  { value: 'AUD/USD', label: 'AUD/USD', flags: ['au', 'us'] },
  { value: 'USD/CAD', label: 'USD/CAD', flags: ['us', 'ca'] },
  { value: 'EUR/GBP', label: 'EUR/GBP', flags: ['eu', 'gb'] },
  { value: 'EUR/JPY', label: 'EUR/JPY', flags: ['eu', 'jp'] },
  { value: 'GBP/JPY', label: 'GBP/JPY', flags: ['gb', 'jp'] },
]

const otcPairs = forexPairs.map(pair => ({
  value: `OTC ${pair.value}`,
  label: `OTC ${pair.label}`,
  flags: pair.flags,
}))

const forexTimeframes = ['1M', '3M', '5M', '15M']
const otcTimeframes = ['5S', '15S', '30S', '1M', '3M', '5M', '15M']

// Функция для форматирования времени
const formatTime = (ms: number): string => {
  const totalSeconds = Math.floor(ms / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  if (minutes > 0) {
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }
  return `${seconds}s`
}

const Main = ({
  selectedMarket,
  setSelectedMarket,
  selectedPair,
  setSelectedPair,
  selectedTimeframe,
  setSelectedTimeframe,
  signal,
  onGetSignal,
  pairCooldowns,
}: MainProps) => {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)
  const [currentTime, setCurrentTime] = useState(Date.now())

  // Обновляем время каждую секунду для обновления кулдауна в реальном времени
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Снимаем фокус при клике вне селекторов (для мобильных устройств)
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('.custom-select') && !target.closest('.custom-select-simple')) {
        const activeElement = document.activeElement as HTMLElement
        if (activeElement && (activeElement.classList.contains('custom-select') || activeElement.classList.contains('custom-select-simple'))) {
          activeElement.blur()
        }
      }
    }

    document.addEventListener('click', handleClickOutside, true)
    document.addEventListener('touchstart', handleClickOutside, true)
    
    return () => {
      document.removeEventListener('click', handleClickOutside, true)
      document.removeEventListener('touchstart', handleClickOutside, true)
    }
  }, [])

  // Проверяем кулдаун для выбранной пары
  const cooldownEnd = pairCooldowns[selectedPair]
  const isOnCooldown = cooldownEnd && currentTime < cooldownEnd
  const cooldownRemaining = isOnCooldown ? Math.max(0, cooldownEnd - currentTime) : 0

  // Проверяем, является ли день выходным (суббота или воскресенье)
  const isWeekend = () => {
    const day = new Date().getDay()
    return day === 0 || day === 6 // 0 = воскресенье, 6 = суббота
  }

  // Проверяем, можно ли получить сигнал для Forex в выходные
  const isForexWeekend = selectedMarket === 'forex' && isWeekend()

  const handleGetSignal = async () => {
    if (isOnCooldown) return // Нельзя получить сигнал во время кулдауна
    if (isForexWeekend) return // Нельзя получить сигнал для Forex в выходные

    setIsLoading(true)
    // Симуляция загрузки
    setTimeout(() => {
      onGetSignal()
      setIsLoading(false)
    }, 1500)
  }

  const availablePairs = selectedMarket === 'forex' ? forexPairs : otcPairs
  const availableTimeframes = selectedMarket === 'forex' ? forexTimeframes : otcTimeframes

  // При смене рынка проверяем, доступен ли текущий таймфрейм
  const handleMarketChange = (market: 'forex' | 'otc') => {
    setSelectedMarket(market)
    const newTimeframes = market === 'forex' ? forexTimeframes : otcTimeframes
    if (!newTimeframes.includes(selectedTimeframe)) {
      setSelectedTimeframe(newTimeframes[0])
    }
    if (market === 'forex') {
      setSelectedPair('EUR/USD')
    } else {
      setSelectedPair('OTC EUR/USD')
    }
  }

  return (
    <main className="main">
      <div className="main-container">
        <div className="controls-section">
          <div className="selectors-grid">
            <div className="selector-group">
              <label className="selector-label">{t('main.market')}</label>
              <div className="market-buttons">
                <button
                  className={`market-button ${selectedMarket === 'forex' ? 'active' : ''}`}
                  onClick={() => handleMarketChange('forex')}
                >
                  {t('main.market.forex')}
                </button>
                <button
                  className={`market-button ${selectedMarket === 'otc' ? 'active' : ''}`}
                  onClick={() => handleMarketChange('otc')}
                >
                  {t('main.market.otc')}
                </button>
              </div>
            </div>

            <div className="selector-group">
              <label className="selector-label">{t('main.currencyPair')}</label>
              <div className="custom-select-wrapper">
                <div className="selected-pair">
                  {availablePairs.find(p => p.value === selectedPair)?.flags.map((flag, idx) => (
                    <Flag key={idx} code={flag} size={20} className="pair-flag" />
                  ))}
                  <span>{selectedPair}</span>
                </div>
                <select
                  className="custom-select"
                  value={selectedPair}
                  onChange={(e) => {
                    setSelectedPair(e.target.value)
                    // Убираем фокус после выбора (с задержкой для мобильных)
                    const target = e.currentTarget
                    setTimeout(() => {
                      if (target && document.body.contains(target)) {
                        target.blur()
                      }
                    }, 100)
                  }}
                  onBlur={(e) => {
                    // Дополнительно снимаем фокус при потере фокуса
                    if (e.currentTarget) {
                      e.currentTarget.blur()
                    }
                  }}
                >
                  {availablePairs.map((pair) => (
                    <option key={pair.value} value={pair.value}>
                      {pair.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="selector-group">
              <label className="selector-label">{t('main.timeframe')}</label>
              <select
                className="custom-select-simple"
                value={selectedTimeframe}
                onChange={(e) => {
                  setSelectedTimeframe(e.target.value)
                  // Убираем фокус после выбора (с задержкой для мобильных)
                  const target = e.currentTarget
                  setTimeout(() => {
                    if (target && document.body.contains(target)) {
                      target.blur()
                    }
                  }, 100)
                }}
                onBlur={(e) => {
                  // Дополнительно снимаем фокус при потере фокуса
                  if (e.currentTarget) {
                    e.currentTarget.blur()
                  }
                }}
              >
                {availableTimeframes.map((tf) => (
                  <option key={tf} value={tf}>
                    {tf}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            className={`get-signal-button ${isOnCooldown ? 'cooldown' : ''} ${isForexWeekend ? 'weekend' : ''}`}
            onClick={handleGetSignal}
            disabled={isLoading || !!isOnCooldown || isForexWeekend}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                <span>{t('main.generating')}</span>
              </>
            ) : isOnCooldown ? (
              <>
                <span className="cooldown-spinner"></span>
                <span>{t('main.waiting')} {formatTime(cooldownRemaining)}</span>
              </>
            ) : isForexWeekend ? (
              <>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2L3 7V17L10 12L17 17V7L10 2Z" />
                </svg>
                <span>{t('main.weekendClosed')}</span>
              </>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 2L3 7V17L10 12L17 17V7L10 2Z" />
                </svg>
                <span>{t('main.getSignal')}</span>
              </>
            )}
          </button>

          {isForexWeekend && (
            <div className="weekend-info">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm-1-9h2v6h-2V7zm0 8h2v2h-2v-2z" />
              </svg>
              <span>{t('main.weekendInfo')}</span>
            </div>
          )}

          {signal && <SignalCard signal={signal} />}
        </div>

        <div className="chart-section">
          <TradingViewChart
            symbol={selectedPair}
            timeframe={selectedTimeframe}
            market={selectedMarket}
          />
        </div>
      </div>
    </main>
  )
}

export default Main


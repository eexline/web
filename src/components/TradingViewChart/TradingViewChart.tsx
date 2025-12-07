import { useEffect, useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTheme } from '../../contexts/ThemeContext'
import './TradingViewChart.css'

interface TradingViewChartProps {
  symbol: string
  timeframe: string
  market: 'forex' | 'otc'
}

const TradingViewChart = ({ symbol, timeframe, market }: TradingViewChartProps) => {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Если рынок OTC, очищаем контейнер и не инициализируем виджет
    if (market === 'otc') {
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
      }
      // Удаляем все виджеты TradingView из DOM
      const tradingViewWidgets = document.querySelectorAll('[id^="tradingview_"]')
      tradingViewWidgets.forEach(widget => {
        if (widget.parentNode) {
          widget.parentNode.removeChild(widget)
        }
      })
      return
    }
    
    if (!containerRef.current) return

    // Очищаем контейнер
    containerRef.current.innerHTML = ''

    // Преобразуем символ для TradingView
    let tvSymbol = ''
    if (market === 'forex') {
      // Убираем слэш и используем формат OANDA для Forex
      const symbolWithoutSlash = symbol.replace('/', '')
      tvSymbol = `OANDA:${symbolWithoutSlash}`
    } else {
      const cryptoPairs: Record<string, string> = {
        'BTC/USD': 'BINANCE:BTCUSDT',
        'ETH/USD': 'BINANCE:ETHUSDT',
        'XRP/USD': 'BINANCE:XRPUSDT',
        'LTC/USD': 'BINANCE:LTCUSDT',
        'ADA/USD': 'BINANCE:ADAUSDT',
        'DOT/USD': 'BINANCE:DOTUSDT',
      }
      tvSymbol = cryptoPairs[symbol] || `BINANCE:${symbol.replace('/', '')}`
    }

    // Преобразуем таймфрейм
    const intervalMap: Record<string, string> = {
      '1M': '1',
      '5M': '5',
      '15M': '15',
      '30M': '30',
      '1H': '60',
      '4H': '240',
      '1D': 'D',
    }
    const tvInterval = intervalMap[timeframe] || '60'

    // Определяем высоту в зависимости от размера экрана
    const isMobile = window.innerWidth <= 768
    const chartHeight = isMobile ? 250 : 600

    // Создаем уникальный ID для виджета
    const widgetId = `tradingview_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const widgetContainer = document.createElement('div')
    widgetContainer.id = widgetId
    widgetContainer.style.width = '100%'
    widgetContainer.style.height = `${chartHeight}px`
    containerRef.current.appendChild(widgetContainer)

    // Функция инициализации виджета
    const initWidget = () => {
      if (!window.TradingView || !containerRef.current) return

      // Проверяем, что элемент с widgetId существует в DOM
      const widgetElement = document.getElementById(widgetId)
      if (!widgetElement || !widgetElement.parentNode) {
        console.warn('Widget container not found, skipping initialization')
        return
      }

      try {
        new window.TradingView.widget({
          autosize: true,
          symbol: tvSymbol,
          interval: tvInterval,
          timezone: 'Etc/UTC',
          theme: theme === 'dark' ? 'dark' : 'light',
          style: '1',
          locale: 'en',
          toolbar_bg: theme === 'dark' ? '#1a1f2e' : '#ffffff',
          enable_publishing: false,
          allow_symbol_change: true,
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          container_id: widgetId,
          height: chartHeight,
          width: '100%',
        })
      } catch (err) {
        console.error('TradingView widget error:', err)
      }
    }

    // Проверяем, загружен ли уже скрипт TradingView
    if (window.TradingView) {
      // Если скрипт уже загружен, инициализируем сразу
      setTimeout(() => {
        if (containerRef.current && document.getElementById(widgetId)) {
          initWidget()
        }
      }, 200)
    } else {
      // Загружаем скрипт TradingView
      const script = document.createElement('script')
      script.src = 'https://s3.tradingview.com/tv.js'
      script.async = true
      script.type = 'text/javascript'
      
      script.onload = () => {
        setTimeout(() => {
          if (containerRef.current && document.getElementById(widgetId)) {
            initWidget()
          }
        }, 200)
      }

      script.onerror = () => {
        console.error('Failed to load TradingView script')
      }

      // Проверяем, не добавлен ли уже скрипт
      const existingScript = document.querySelector('script[src="https://s3.tradingview.com/tv.js"]')
      if (!existingScript) {
        document.head.appendChild(script)
      } else {
        // Если скрипт уже есть, ждем его загрузки
        if (existingScript.getAttribute('data-loaded') === 'true') {
          setTimeout(() => {
            if (containerRef.current && document.getElementById(widgetId)) {
              initWidget()
            }
          }, 200)
        } else {
          existingScript.addEventListener('load', () => {
            existingScript.setAttribute('data-loaded', 'true')
            setTimeout(() => {
              if (containerRef.current && document.getElementById(widgetId)) {
                initWidget()
              }
            }, 200)
          })
        }
      }
    }

    return () => {
      // Очищаем только если компонент размонтирован
      const cleanup = () => {
        if (containerRef.current) {
          const widgetEl = document.getElementById(widgetId)
          if (widgetEl && widgetEl.parentNode === containerRef.current) {
            containerRef.current.innerHTML = ''
          }
        }
      }
      // Небольшая задержка для завершения инициализации виджета
      setTimeout(cleanup, 100)
    }
  }, [symbol, timeframe, market, theme])

  // Если рынок OTC, показываем заглушку
  if (market === 'otc') {
    return (
      <div className="tradingview-chart-container">
        <div className="chart-error">
          <div className="warning-icon-wrapper">
            <svg className="warning-icon" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <div className="warning-pulse"></div>
          </div>
          <h3>{t('chart.otcUnavailable')}</h3>
          <div className="warning-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
            <span>{t('chart.warning')}</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="tradingview-chart-container">
      <div ref={containerRef} className="tradingview-widget" />
    </div>
  )
}

// Расширение типа Window для TradingView
declare global {
  interface Window {
    TradingView: any
  }
}

export default TradingViewChart


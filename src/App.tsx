import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Profile from './components/Profile/Profile'
import './App.css'

export interface SignalData {
  currencyPair: string
  timeframe: string
  accuracy: number
  direction: 'up' | 'down'
  expiresAt: number // Время окончания сигнала в миллисекундах
}

// Функция для конвертации таймфрейма в миллисекунды
const timeframeToMs = (timeframe: string): number => {
  const timeframeMap: Record<string, number> = {
    '5S': 5 * 1000,
    '15S': 15 * 1000,
    '30S': 30 * 1000,
    '1M': 60 * 1000,
    '3M': 3 * 60 * 1000,
    '5M': 5 * 60 * 1000,
    '15M': 15 * 60 * 1000,
  }
  return timeframeMap[timeframe] || 60 * 1000
}

function App() {
  const [signal, setSignal] = useState<SignalData | null>(null)
  const [selectedMarket, setSelectedMarket] = useState<'forex' | 'otc'>('forex')
  const [selectedPair, setSelectedPair] = useState<string>('EUR/USD')
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('1M')
  const [pairCooldowns, setPairCooldowns] = useState<Record<string, number>>({}) // Кулдауны по парам

  // Сигнал не удаляется, просто остается с истекшим временем

  // Обновление кулдаунов
  useEffect(() => {
    const updateCooldowns = () => {
      setPairCooldowns(prev => {
        const updated = { ...prev }
        let hasChanges = false

        Object.keys(updated).forEach(pair => {
          if (Date.now() >= updated[pair]) {
            delete updated[pair]
            hasChanges = true
          }
        })

        return hasChanges ? updated : prev
      })
    }

    const interval = setInterval(updateCooldowns, 1000)
    return () => clearInterval(interval)
  }, [])

  const handleGetSignal = () => {
    // Проверяем кулдаун для выбранной пары
    const cooldownEnd = pairCooldowns[selectedPair]
    if (cooldownEnd && Date.now() < cooldownEnd) {
      return // Сигнал недоступен из-за кулдауна
    }

    // Генерация случайного сигнала для демонстрации
    const directions: ('up' | 'down')[] = ['up', 'down']
    const randomDirection = directions[Math.floor(Math.random() * directions.length)]
    const randomAccuracy = Math.floor(Math.random() * 30) + 70 // 70-100%

    const timeframeMs = timeframeToMs(selectedTimeframe)
    const expiresAt = Date.now() + timeframeMs

    setSignal({
      currencyPair: selectedPair,
      timeframe: selectedTimeframe,
      accuracy: randomAccuracy,
      direction: randomDirection,
      expiresAt,
    })

    // Устанавливаем кулдаун для пары
    setPairCooldowns(prev => ({
      ...prev,
      [selectedPair]: expiresAt,
    }))

    // Увеличиваем счетчик сигналов
    const currentCount = parseInt(localStorage.getItem('signalCount') || '0', 10)
    localStorage.setItem('signalCount', (currentCount + 1).toString())
  }

  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <Main
                selectedMarket={selectedMarket}
                setSelectedMarket={setSelectedMarket}
                selectedPair={selectedPair}
                setSelectedPair={setSelectedPair}
                selectedTimeframe={selectedTimeframe}
                setSelectedTimeframe={setSelectedTimeframe}
                signal={signal}
                onGetSignal={handleGetSignal}
                pairCooldowns={pairCooldowns}
              />
            }
          />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App


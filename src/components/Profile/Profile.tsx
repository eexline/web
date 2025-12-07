import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { Link } from 'react-router-dom'
import './Profile.css'

// Функция для получения или генерации статистики за сегодня
const getTodayStats = (forceUpdate = false) => {
  const today = new Date().toDateString()
  const savedStats = localStorage.getItem('todayStats')
  const savedDate = localStorage.getItem('todayStatsDate')
  const lastUpdateTime = localStorage.getItem('todayStatsUpdateTime')
  const UPDATE_INTERVAL = 5 * 60 * 1000 // 5 минут в миллисекундах

  // Проверяем, нужно ли обновить статистику
  const now = Date.now()
  const shouldUpdate = forceUpdate || 
    !savedStats || 
    savedDate !== today || 
    !lastUpdateTime || 
    (now - parseInt(lastUpdateTime, 10)) > UPDATE_INTERVAL

  if (!shouldUpdate && savedStats) {
    return JSON.parse(savedStats)
  }

  // Генерируем новую статистику с небольшими изменениями, если есть старая
  let successRate: number
  let totalEarnings: number

  if (savedStats && savedDate === today && !forceUpdate) {
    // Если статистика за сегодня уже есть, делаем небольшие изменения
    const oldStats = JSON.parse(savedStats)
    const rateChange = Math.floor(Math.random() * 5) - 2 // -2 до +2
    const earningsChange = Math.floor(Math.random() * 500) - 250 // -250 до +250
    
    successRate = Math.max(65, Math.min(85, oldStats.successRate + rateChange))
    totalEarnings = Math.max(3000, Math.min(10000, oldStats.totalEarnings + earningsChange))
  } else {
    // Генерируем полностью новую статистику
    successRate = Math.floor(Math.random() * 21) + 65 // 65-85%
    totalEarnings = Math.floor(Math.random() * 7001) + 3000 // $3000-$10000
  }

  const stats = {
    successRate,
    totalEarnings,
  }

  localStorage.setItem('todayStats', JSON.stringify(stats))
  localStorage.setItem('todayStatsDate', today)
  localStorage.setItem('todayStatsUpdateTime', now.toString())

  return stats
}

const Profile = () => {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()
  const [username, setUsername] = useState(() => {
    const savedUsername = localStorage.getItem('username')
    return savedUsername || 'username'
  })
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(() => {
    const savedUsername = localStorage.getItem('username')
    return savedUsername || 'username'
  })
  const [signalCount, setSignalCount] = useState(() => {
    return parseInt(localStorage.getItem('signalCount') || '0', 10)
  })
  const [todayStats, setTodayStats] = useState(() => getTodayStats())
  const inputRef = useRef<HTMLInputElement>(null)

  // Обновление счетчика сигналов при изменении localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const count = parseInt(localStorage.getItem('signalCount') || '0', 10)
      setSignalCount(count)
    }

    // Слушаем изменения в localStorage (событие срабатывает в других вкладках)
    window.addEventListener('storage', handleStorageChange)

    // Также проверяем при фокусе на окне (если пользователь вернулся на вкладку)
    const handleFocus = () => {
      handleStorageChange()
    }
    window.addEventListener('focus', handleFocus)

    // Проверяем каждую секунду (на случай, если изменения происходят в той же вкладке)
    const interval = setInterval(handleStorageChange, 1000)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('focus', handleFocus)
      clearInterval(interval)
    }
  }, [])

  // Обновление статистики каждые 5 минут
  useEffect(() => {
    const updateStats = () => {
      setTodayStats(getTodayStats(false))
    }

    // Обновляем статистику сразу при монтировании (если прошло больше 5 минут)
    updateStats()

    // Затем обновляем каждые 5 минут
    const interval = setInterval(updateStats, 5 * 60 * 1000) // 5 минут

    return () => {
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  useEffect(() => {
    setEditValue(username)
  }, [username])

  const handleUsernameClick = () => {
    setIsEditing(true)
    setEditValue(username)
  }

  const handleSave = () => {
    if (editValue.trim()) {
      const newUsername = editValue.trim()
      setUsername(newUsername)
      localStorage.setItem('username', newUsername)
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditValue(username)
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <Link to="/" className="profile-back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span>{t('profile.back')}</span>
          </Link>
          <h2>{t('profile.title')}</h2>
        </div>

        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="profile-avatar">
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            {isEditing ? (
              <div className="profile-username-edit">
                <input
                  ref={inputRef}
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={handleSave}
                  onKeyDown={handleKeyDown}
                  className="profile-username-input"
                  maxLength={20}
                />
                <div className="profile-username-actions">
                  <button className="profile-username-save" onClick={handleSave}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </button>
                  <button className="profile-username-cancel" onClick={handleCancel}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>
              </div>
            ) : (
              <h3 className="profile-username" onClick={handleUsernameClick}>
                {username}
                <svg className="profile-username-edit-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              </h3>
            )}
          </div>

          <div className="profile-stats">
            <div className="profile-stat-card">
              <div className="profile-stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <div className="profile-stat-content">
                <span className="profile-stat-label">{t('profile.signalsReceived')}</span>
                <span className="profile-stat-value">{signalCount}</span>
              </div>
            </div>
          </div>

          <div className="profile-actions">
            <div className="profile-statistics">
              <h4 className="profile-statistics-title">{t('profile.todayStatistics')}</h4>
              <div className="profile-statistics-grid">
                <div className="profile-stat-item">
                  <div className="profile-stat-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                      <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                  </div>
                  <div className="profile-stat-item-content">
                    <span className="profile-stat-item-label">{t('profile.successRate')}</span>
                    <span className="profile-stat-item-value">{todayStats.successRate}%</span>
                  </div>
                </div>
                <div className="profile-stat-item">
                  <div className="profile-stat-item-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  </div>
                  <div className="profile-stat-item-content">
                    <span className="profile-stat-item-label">{t('profile.totalEarnings')}</span>
                    <span className="profile-stat-item-value">${todayStats.totalEarnings.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>

            <button className="theme-toggle-button" onClick={toggleTheme}>
              <div className="theme-toggle-icon">
                {theme === 'dark' ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                )}
              </div>
              <div className="theme-toggle-text">
                <span className="theme-toggle-label">{t('profile.theme')}</span>
                <span className="theme-toggle-value">{theme === 'dark' ? t('profile.theme.dark') : t('profile.theme.light')}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile


import './flags.css'

// Импорты SVG флагов стран
import euFlag from './eu.svg'
import usFlag from './us.svg'
import gbFlag from './gb.svg'
import jpFlag from './jp.svg'
import auFlag from './au.svg'
import caFlag from './ca.svg'
import ruFlag from './ru.svg'
import uzFlag from './uz.svg'
import inFlag from './in.svg'
import brFlag from './br.svg'
import saFlag from './sa.svg'
import esFlag from './es.svg'

interface FlagProps {
  code: string
  size?: number
  className?: string
}

const FLAGS: Record<string, string> = {
  'EUR': euFlag,
  'EU': euFlag,
  'USD': usFlag,
  'US': usFlag,
  'GBP': gbFlag,
  'GB': gbFlag,
  'EN': gbFlag,
  'JPY': jpFlag,
  'JP': jpFlag,
  'AUD': auFlag,
  'AU': auFlag,
  'CAD': caFlag,
  'CA': caFlag,
  'RU': ruFlag,
  'UZ': uzFlag,
  'IN': inFlag,
  'BR': brFlag,
  'SA': saFlag,
  'ES': esFlag,
}

// Эмодзи для криптовалют (пока нет SVG)
const CRYPTO_EMOJI: Record<string, string> = {
  'BTC': '₿',
  'ETH': 'Ξ',
  'XRP': '✕',
  'LTC': 'Ł',
  'ADA': '₳',
  'DOT': '●',
}

const Flag = ({ code, size = 24, className = '' }: FlagProps) => {
  const codeUpper = code.toUpperCase()
  const flagSrc = FLAGS[codeUpper]
  const cryptoEmoji = CRYPTO_EMOJI[codeUpper]
  
  // Если есть SVG флаг
  if (flagSrc) {
    return (
      <img 
        src={flagSrc} 
        alt={code} 
        width={size} 
        height={size} 
        className={`flag-icon ${className}`}
      />
    )
  }
  
  // Если есть эмодзи криптовалюты
  if (cryptoEmoji) {
    return (
      <span 
        className={`crypto-emoji ${className}`}
        style={{ 
          fontSize: `${size}px`,
          lineHeight: 1,
          display: 'inline-block'
        }}
      >
        {cryptoEmoji}
      </span>
    )
  }
  
  return null
}

export default Flag


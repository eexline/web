import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'ru' | 'uz' | 'in' | 'br' | 'sa' | 'es'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'Select the language',
    
    // Main
    'main.market': 'MARKET',
    'main.market.forex': 'Forex',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'Currency Pair',
    'main.timeframe': 'Timeframe',
    'main.getSignal': 'Get Signal',
    'main.generating': 'Generating...',
    'main.waiting': 'Waiting:',
    'main.weekendClosed': 'Market Closed (Weekend)',
    'main.weekendInfo': 'You can get signals in OTC market on weekends',
    
    // SignalCard
    'signal.title': 'SIGNAL',
    'signal.active': 'ACTIVE',
    'signal.expired': 'EXPIRED',
    'signal.pair': 'Pair:',
    'signal.timeframe': 'Timeframe:',
    'signal.accuracy': 'Accuracy:',
    'signal.direction': 'Direction:',
    'signal.direction.up': 'UP (BUY)',
    'signal.direction.down': 'DOWN (SELL)',
    
    // Profile
    'profile.title': 'Profile',
    'profile.back': 'Back',
    'profile.signalsReceived': 'Signals Received',
    'profile.todayStatistics': "Today's Statistics",
    'profile.successRate': 'Success Rate',
    'profile.totalEarnings': 'Total Earnings',
    'profile.theme': 'Theme',
    'profile.theme.dark': 'Dark',
    'profile.theme.light': 'Light',
    
    // TradingViewChart
    'chart.otcUnavailable': 'Chart is not available for OTC pairs',
    'chart.warning': 'Warning',
  },
  ru: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'Выберите язык',
    
    // Main
    'main.market': 'РЫНОК',
    'main.market.forex': 'Форекс',
    'main.market.otc': 'ОТС',
    'main.currencyPair': 'Валютная пара',
    'main.timeframe': 'Таймфрейм',
    'main.getSignal': 'Получить сигнал',
    'main.generating': 'Генерация...',
    'main.waiting': 'Ожидание:',
    'main.weekendClosed': 'Рынок закрыт (Выходные)',
    'main.weekendInfo': 'В выходные дни вы можете получить сигнал на рынке OTC',
    
    // SignalCard
    'signal.title': 'СИГНАЛ',
    'signal.active': 'АКТИВЕН',
    'signal.expired': 'ИСТЕК',
    'signal.pair': 'Пара:',
    'signal.timeframe': 'Таймфрейм:',
    'signal.accuracy': 'Точность:',
    'signal.direction': 'Направление:',
    'signal.direction.up': 'ВВЕРХ (ПОКУПКА)',
    'signal.direction.down': 'ВНИЗ (ПРОДАЖА)',
    
    // Profile
    'profile.title': 'Профиль',
    'profile.back': 'Назад',
    'profile.signalsReceived': 'Получено сигналов',
    'profile.todayStatistics': 'Статистика за сегодня',
    'profile.successRate': 'Процент успеха',
    'profile.totalEarnings': 'Общий заработок',
    'profile.theme': 'Тема',
    'profile.theme.dark': 'Темная',
    'profile.theme.light': 'Светлая',
    
    // TradingViewChart
    'chart.otcUnavailable': 'График не работает для OTC пар',
    'chart.warning': 'Предупреждение',
  },
  uz: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'Tilni tanlang',
    
    // Main
    'main.market': 'BOZOR',
    'main.market.forex': 'Forex',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'Valyuta juftligi',
    'main.timeframe': 'Vaqt oralig\'i',
    'main.getSignal': 'Signal olish',
    'main.generating': 'Yaratilmoqda...',
    'main.waiting': 'Kutish:',
    'main.weekendClosed': 'Bozor yopiq (Dam olish kunlari)',
    'main.weekendInfo': 'Dam olish kunlarida OTC bozorida signal olishingiz mumkin',
    
    // SignalCard
    'signal.title': 'SIGNAL',
    'signal.active': 'FAOL',
    'signal.expired': 'MUDDATI TUGAGAN',
    'signal.pair': 'Juftlik:',
    'signal.timeframe': 'Vaqt oralig\'i:',
    'signal.accuracy': 'Aniqlik:',
    'signal.direction': 'Yo\'nalish:',
    'signal.direction.up': 'YUQORI (SOTIB OLISH)',
    'signal.direction.down': 'PASTGA (SOTISH)',
    
    // Profile
    'profile.title': 'Profil',
    'profile.back': 'Orqaga',
    'profile.signalsReceived': 'Qabul qilingan signallar',
    'profile.todayStatistics': 'Bugungi statistika',
    'profile.successRate': 'Muvaffaqiyat darajasi',
    'profile.totalEarnings': 'Jami daromad',
    'profile.theme': 'Mavzu',
    'profile.theme.dark': 'Qorong\'i',
    'profile.theme.light': 'Yorug\'',
    
    // TradingViewChart
    'chart.otcUnavailable': 'OTC juftliklar uchun grafik mavjud emas',
    'chart.warning': 'Ogohlantirish',
  },
  in: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'भाषा चुनें',
    
    // Main
    'main.market': 'बाजार',
    'main.market.forex': 'Forex',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'मुद्रा जोड़ी',
    'main.timeframe': 'समय सीमा',
    'main.getSignal': 'सिग्नल प्राप्त करें',
    'main.generating': 'उत्पन्न हो रहा है...',
    'main.waiting': 'प्रतीक्षा:',
    'main.weekendClosed': 'बाजार बंद (सप्ताहांत)',
    'main.weekendInfo': 'सप्ताहांत में आप OTC बाजार में सिग्नल प्राप्त कर सकते हैं',
    
    // SignalCard
    'signal.title': 'सिग्नल',
    'signal.active': 'सक्रिय',
    'signal.expired': 'समाप्त',
    'signal.pair': 'जोड़ी:',
    'signal.timeframe': 'समय सीमा:',
    'signal.accuracy': 'सटीकता:',
    'signal.direction': 'दिशा:',
    'signal.direction.up': 'ऊपर (खरीदें)',
    'signal.direction.down': 'नीचे (बेचें)',
    
    // Profile
    'profile.title': 'प्रोफ़ाइल',
    'profile.back': 'वापस',
    'profile.signalsReceived': 'प्राप्त सिग्नल',
    'profile.todayStatistics': 'आज का आंकड़ा',
    'profile.successRate': 'सफलता दर',
    'profile.totalEarnings': 'कुल कमाई',
    'profile.theme': 'थीम',
    'profile.theme.dark': 'डार्क',
    'profile.theme.light': 'लाइट',
    
    // TradingViewChart
    'chart.otcUnavailable': 'OTC जोड़ियों के लिए चार्ट उपलब्ध नहीं है',
    'chart.warning': 'चेतावनी',
  },
  br: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'Selecione o idioma',
    
    // Main
    'main.market': 'MERCADO',
    'main.market.forex': 'Forex',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'Par de moedas',
    'main.timeframe': 'Período',
    'main.getSignal': 'Obter sinal',
    'main.generating': 'Gerando...',
    'main.waiting': 'Aguardando:',
    'main.weekendClosed': 'Mercado Fechado (Fim de Semana)',
    'main.weekendInfo': 'Você pode obter sinais no mercado OTC nos fins de semana',
    
    // SignalCard
    'signal.title': 'SINAL',
    'signal.active': 'ATIVO',
    'signal.expired': 'EXPIRADO',
    'signal.pair': 'Par:',
    'signal.timeframe': 'Período:',
    'signal.accuracy': 'Precisão:',
    'signal.direction': 'Direção:',
    'signal.direction.up': 'PARA CIMA (COMPRAR)',
    'signal.direction.down': 'PARA BAIXO (VENDER)',
    
    // Profile
    'profile.title': 'Perfil',
    'profile.back': 'Voltar',
    'profile.signalsReceived': 'Sinais recebidos',
    'profile.todayStatistics': 'Estatísticas de hoje',
    'profile.successRate': 'Taxa de sucesso',
    'profile.totalEarnings': 'Ganhos totais',
    'profile.theme': 'Tema',
    'profile.theme.dark': 'Escuro',
    'profile.theme.light': 'Claro',
    
    // TradingViewChart
    'chart.otcUnavailable': 'Gráfico não disponível para pares OTC',
    'chart.warning': 'Aviso',
  },
  sa: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'اختر اللغة',
    
    // Main
    'main.market': 'السوق',
    'main.market.forex': 'فوركس',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'زوج العملات',
    'main.timeframe': 'الإطار الزمني',
    'main.getSignal': 'الحصول على إشارة',
    'main.generating': 'جارٍ التوليد...',
    'main.waiting': 'في الانتظار:',
    'main.weekendClosed': 'السوق مغلق (عطلة نهاية الأسبوع)',
    'main.weekendInfo': 'يمكنك الحصول على إشارات في سوق OTC في عطلات نهاية الأسبوع',
    
    // SignalCard
    'signal.title': 'إشارة',
    'signal.active': 'نشط',
    'signal.expired': 'منتهي',
    'signal.pair': 'الزوج:',
    'signal.timeframe': 'الإطار الزمني:',
    'signal.accuracy': 'الدقة:',
    'signal.direction': 'الاتجاه:',
    'signal.direction.up': 'أعلى (شراء)',
    'signal.direction.down': 'أسفل (بيع)',
    
    // Profile
    'profile.title': 'الملف الشخصي',
    'profile.back': 'رجوع',
    'profile.signalsReceived': 'الإشارات المستلمة',
    'profile.todayStatistics': 'إحصائيات اليوم',
    'profile.successRate': 'معدل النجاح',
    'profile.totalEarnings': 'إجمالي الأرباح',
    'profile.theme': 'المظهر',
    'profile.theme.dark': 'داكن',
    'profile.theme.light': 'فاتح',
    
    // TradingViewChart
    'chart.otcUnavailable': 'الرسم البياني غير متاح لأزواج OTC',
    'chart.warning': 'تحذير',
  },
  es: {
    // Header
    'header.language.english': 'English',
    'header.language.russian': 'Русский',
    'header.language.uzbek': "O'zbek",
    'header.language.hindi': 'हिन्दी',
    'header.language.portuguese': 'Português',
    'header.language.arabic': 'العربية',
    'header.language.spanish': 'Español',
    'header.selectLanguage': 'Selecciona el idioma',
    
    // Main
    'main.market': 'MERCADO',
    'main.market.forex': 'Forex',
    'main.market.otc': 'OTC',
    'main.currencyPair': 'Par de divisas',
    'main.timeframe': 'Marco temporal',
    'main.getSignal': 'Obtener señal',
    'main.generating': 'Generando...',
    'main.waiting': 'Esperando:',
    'main.weekendClosed': 'Mercado Cerrado (Fin de Semana)',
    'main.weekendInfo': 'Puedes obtener señales en el mercado OTC los fines de semana',
    
    // SignalCard
    'signal.title': 'SEÑAL',
    'signal.active': 'ACTIVA',
    'signal.expired': 'EXPIRADA',
    'signal.pair': 'Par:',
    'signal.timeframe': 'Marco temporal:',
    'signal.accuracy': 'Precisión:',
    'signal.direction': 'Dirección:',
    'signal.direction.up': 'ARRIBA (COMPRAR)',
    'signal.direction.down': 'ABAJO (VENDER)',
    
    // Profile
    'profile.title': 'Perfil',
    'profile.back': 'Atrás',
    'profile.signalsReceived': 'Señales recibidas',
    'profile.todayStatistics': 'Estadísticas de hoy',
    'profile.successRate': 'Tasa de éxito',
    'profile.totalEarnings': 'Ganancias totales',
    'profile.theme': 'Tema',
    'profile.theme.dark': 'Oscuro',
    'profile.theme.light': 'Claro',
    
    // TradingViewChart
    'chart.otcUnavailable': 'El gráfico no está disponible para pares OTC',
    'chart.warning': 'Advertencia',
  },
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language
    return saved || 'en'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}


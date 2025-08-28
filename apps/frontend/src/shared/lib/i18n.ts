import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: 'Welcome to VPN Land',
      subtitle:
        'Your secure connection solution for a safer internet experience',
      testAPI: 'Test API Connection',
      testing: 'Testing...',
      apiResponse: 'API Response:',
      secure: 'Secure',
      secureDesc: 'Military-grade encryption for your data protection',
      fast: 'Fast',
      fastDesc: 'High-speed servers worldwide for optimal performance',
      global: 'Global',
      globalDesc: 'Access content from anywhere in the world',
      vpnLand: 'VPN Land',
      tagline: 'Your secure connection solution',
    },
  },
  ru: {
    translation: {
      welcome: 'Добро пожаловать в VPN Land',
      subtitle: 'Ваше решение для безопасного интернет-соединения',
      testAPI: 'Тест API',
      testing: 'Тестирование...',
      apiResponse: 'Ответ API:',
      secure: 'Безопасно',
      secureDesc: 'Военного уровня шифрование для защиты ваших данных',
      fast: 'Быстро',
      fastDesc:
        'Высокоскоростные серверы по всему миру для оптимальной производительности',
      global: 'Глобально',
      globalDesc: 'Доступ к контенту из любой точки мира',
      vpnLand: 'VPN Land',
      tagline: 'Ваше решение для безопасного соединения',
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

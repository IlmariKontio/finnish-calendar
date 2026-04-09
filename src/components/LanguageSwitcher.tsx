import { useLanguage } from '../i18n/LanguageContext';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
      <button
        onClick={() => setLang('fi')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          lang === 'fi'
            ? 'bg-white text-gray-800 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        Suomi
      </button>
      <button
        onClick={() => setLang('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          lang === 'en'
            ? 'bg-white text-gray-800 shadow-sm'
            : 'text-gray-500 hover:text-gray-700'
        }`}
      >
        English
      </button>
    </div>
  );
}

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter } from 'next/router';

type Locale = 'zh-CN' | 'en';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  isEnglish: boolean;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export const LocaleProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>(() => {
    // Initialize from router locale if available, default to zh-CN
    if (!router.locale) {
      return 'zh-CN';
    }
    if (router.locale === 'en' || router.locale === 'en-US') {
      return 'en';
    }
    // Default to zh-CN for any other locale (including zh-CN)
    return 'zh-CN';
  });

  // Update locale when router locale changes
  useEffect(() => {
    if (!router.locale) {
      setLocale('zh-CN');
    } else if (router.locale === 'en' || router.locale === 'en-US') {
      setLocale('en');
    } else {
      setLocale('zh-CN');
    }
  }, [router.locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        isEnglish: locale === 'en',
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};

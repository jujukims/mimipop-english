'use client';

import { useState } from 'react';
import { translateText } from '@/lib/translator';

export default function Home() {
  const [locale, setLocale] = useState('ko');
  const [translations, setTranslations] = useState({
    title: '미미뻥에 대해',
    description: '17가지 엄선된 원료로 만든 무설탕!',
  });

  const handleChangeLanguage = async (newLocale) => {
    setLocale(newLocale);

    if (newLocale === 'ko') {
      setTranslations({
        title: '미미뻥에 대해',
        description: '17가지 엄선된 원료로 만든 무설탕!',
      });
    } else if (newLocale === 'en') {
      const translatedTitle = await translateText('미미뻥에 대해', 'en');
      const translatedDesc = await translateText('17가지 엄선된 원료로 만든 무설탕!', 'en');
      
      setTranslations({
        title: translatedTitle,
        description: translatedDesc,
      });
    } else if (newLocale === 'ja') {
      const translatedTitle = await translateText('미미뻥에 대해', 'ja');
      const translatedDesc = await translateText('17가지 엄선된 원료로 만든 무설탕!', 'ja');
      
      setTranslations({
        title: translatedTitle,
        description: translatedDesc,
      });
    }
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => handleChangeLanguage('ko')}
          style={{ marginRight: '10px', padding: '10px 20px' }}
        >
          한국어
        </button>
        <button 
          onClick={() => handleChangeLanguage('en')}
          style={{ marginRight: '10px', padding: '10px 20px' }}
        >
          English
        </button>
        <button 
          onClick={() => handleChangeLanguage('ja')}
          style={{ padding: '10px 20px' }}
        >
          日本語
        </button>
      </div>

      <h1>{translations.title}</h1>
      <p style={{ fontSize: '1.2em', color: '#666' }}>
        {translations.description}
      </p>
    </div>
  );
}
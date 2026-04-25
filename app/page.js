'use client';

import { useState, useEffect } from 'react';
import { translations, t } from '../translations';
import Link from 'next/link';

const Navigation = ({ locale }) => (
  <nav>
    <ul>
      <li><a href="/">{t(locale, 'nav.overview')}</a></li>
      <li><a href="/brand">{t(locale, 'nav.brand')}</a></li>
      <li><a href="/company">{t(locale, 'nav.company')}</a></li>
      <li><a href="/products">{t(locale, 'nav.products')}</a></li>
      <li><a href="/startup">{t(locale, 'nav.startup')}</a></li>
      <li><a href="/stores">{t(locale, 'nav.stores')}</a></li>
      <li><a href="/community">{t(locale, 'nav.community')}</a></li>
    </ul>
  </nav>
);

const LanguageSwitcher = ({ locale, onLocaleChange }) => (
  <div className="lang-switcher">
    <button 
      className={locale === 'ko' ? 'active' : ''} 
      onClick={() => onLocaleChange('ko')}
    >
      한국어
    </button>
    <button 
      className={locale === 'en' ? 'active' : ''} 
      onClick={() => onLocaleChange('en')}
    >
      English
    </button>
  </div>
);

const HeroSection = ({ locale }) => (
  <section className="hero">
    <div className="hero-content">
      <h1>{t(locale, 'hero.title17')}</h1>
      <p className="subtitle">{t(locale, 'hero.titlePure')}</p>
      <p className="tagline">{t(locale, 'hero.tagline')}</p>
    </div>
  </section>
);

const SecondaryHero = ({ locale }) => (
  <section style={{ textAlign: 'center', padding: '3rem 2rem' }}>
    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
      {t(locale, 'hero.energy')}
    </h2>
    <p style={{ fontSize: '1.3rem', color: '#777' }}>
      {t(locale, 'hero.lifestyle')}
    </p>
    <p style={{ fontSize: '0.95rem', color: '#999', marginTop: '1rem' }}>
      {t(locale, 'hero.snacks')}
    </p>
  </section>
);

const AboutSection = ({ locale }) => (
  <section>
    <h2>{t(locale, 'about.title')}</h2>
    <p style={{ textAlign: 'center', fontSize: '1.1rem', color: '#666', marginTop: '1rem' }}>
      {t(locale, 'about.subtitle')}
    </p>
    <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '1rem', color: '#555' }}>
      {t(locale, 'about.description')}
    </p>
    <p style={{ textAlign: 'center', marginTop: '1rem', fontWeight: 'bold', color: '#333' }}>
      {t(locale, 'about.sales')}
    </p>
    <p style={{ textAlign: 'center', marginTop: '0.5rem', color: '#d4af37' }}>
      {t(locale, 'about.smartstore')}
    </p>
  </section>
);

const NewsSection = ({ locale }) => {
  const news = [
    {
      key: 'award',
      title: t(locale, 'news.award'),
      desc: t(locale, 'news.awardDesc'),
      date: '2026.01.15',
    },
    {
      key: 'milestone',
      title: t(locale, 'news.milestone'),
      desc: t(locale, 'news.milestoneDesc'),
      date: '2025.12.17',
    },
    {
      key: 'newpackage',
      title: t(locale, 'news.newpackage'),
      desc: t(locale, 'news.packageDesc'),
      date: '2025.12.17',
    },
    {
      key: 'collab',
      title: t(locale, 'news.collab'),
      desc: t(locale, 'news.collabDesc'),
      date: '2025.09.25',
    },
    {
      key: 'green',
      title: t(locale, 'news.green'),
      desc: t(locale, 'news.greenDesc'),
      date: '2025.08.18',
    },
  ];

  return (
    <section>
      <h2>Latest News & Updates</h2>
      <div className="grid">
        {news.map((item) => (
          <div key={item.key} className="grid-item">
            <p style={{ fontSize: '0.85rem', color: '#999', marginBottom: '0.5rem' }}>
              {item.date}
            </p>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = ({ locale }) => (
  <footer>
    <div className="container">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div>
          <h4>{t(locale, 'footer.company')}</h4>
          <p>{t(locale, 'footer.office')}</p>
          <p style={{ fontSize: '0.85rem', color: '#999' }}>{t(locale, 'footer.address1')}</p>
        </div>
        <div>
          <h4>{t(locale, 'footer.service')}</h4>
          <p>{t(locale, 'footer.phone')}</p>
          <p style={{ marginTop: '1rem' }}>{t(locale, 'footer.contact')}</p>
          <a href={`mailto:${t(locale, 'footer.email')}`}>
            {t(locale, 'footer.email')}
          </a>
        </div>
        <div>
          <h4>Follow Us</h4>
          <a href="https://blog.naver.com/mimi17pop" target="_blank" rel="noopener noreferrer">
            Naver Blog
          </a>
          <br />
          <a href="https://smartstore.naver.com/17pop" target="_blank" rel="noopener noreferrer">
            Smart Store
          </a>
        </div>
      </div>
      <div className="divider">
        <p className="copyright">
          {t(locale, 'footer.copyright')}
        </p>
      </div>
    </div>
  </footer>
);

export default function Home() {
  const [locale, setLocale] = useState('en');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // 저장된 언어 설정 로드
    const saved = localStorage.getItem('locale') || 'en';
    setLocale(saved);
  }, []);

  const handleLocaleChange = (newLocale) => {
    setLocale(newLocale);
    localStorage.setItem('locale', newLocale);
  };

  if (!mounted) return null;

  return (
    <>
      <LanguageSwitcher locale={locale} onLocaleChange={handleLocaleChange} />
      <Navigation locale={locale} />
      <HeroSection locale={locale} />
      <SecondaryHero locale={locale} />
      <AboutSection locale={locale} />
      <NewsSection locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
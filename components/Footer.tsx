import footerLogo from '../public/brand/logo.png';
import Link from 'next/link';
import Image from 'next/image';
import { CONTACT, SERVICES } from '@/lib/data';
import { SERVICE_PAGES } from '@/lib/services-content';
import { NICHES } from '@/lib/niche-content';

export default function Footer({ base = '' }: { base?: string }) {
  const links = [
    {label:'Кейсы',href:base+'#shots'}, {label:'Документы',href:base+'#docs'},
    { label: 'Каталог', href: base + '#catalog' },
    { label: 'Услуги', href: base + '#services' },
    { label: 'Как это работает', href: base + '#process' },
    { label: 'Цены', href: base + '#pricing' },
    { label: 'Контакты', href: base + '#contact' },
  ];
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <Image src={footerLogo} alt="Ванлав — разработка для бизнеса" width={240} height={146} className="footer-logo" sizes="240px" />
            <div className="footer-tag" aria-hidden="true"><span className="hand">Делаем красиво. Делаем с умом.</span><svg viewBox="0 0 260 20"><path d="M4 12 C 70 4, 150 4, 256 10" /></svg></div>
          </div>
          <nav aria-label="Навигация в подвале">
            {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          </nav>
          <nav aria-label="Услуги">
            {SERVICE_PAGES.slice(0, 6).map((p) => <Link key={p.slug} href={'/uslugi/' + p.slug}>{SERVICES.find((s) => s.id === p.id)?.title}</Link>)}
            <Link href="/uslugi">Все услуги →</Link>
          </nav>
          <nav aria-label="Сайты для ниш">
            {NICHES.slice(0, 6).map((n) => <Link key={n.slug} href={'/sajt-dlya/' + n.slug}>{n.h1.replace(/^Сайт для /, 'Сайт для ')}</Link>)}
            <Link href="/sajt-dlya">Все ниши →</Link>
            <Link href="/blog">Блог студии →</Link>
          </nav>
          <a href={CONTACT.telegramUrl} target="_blank" rel="noopener" className="footer-tg">
            <small>Основной способ связи — Telegram</small>
            <b>{CONTACT.telegram} ↗</b>
          </a>
        </div>
        <svg aria-hidden="true" focusable="false" className="wordmark" viewBox="0 0 1000 170" preserveAspectRatio="xMinYMid meet">
          <text x="0" y="150" textLength="1000" lengthAdjust="spacingAndGlyphs" fontFamily="Unbounded, 'Unbounded Fallback', sans-serif" fontWeight="700" fontSize="190">
            <tspan fill="#DFE4F6">ВАН</tspan><tspan fill="#C7D3FF">ЛАВ</tspan>
          </text>
        </svg>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ванлав — разработка для бизнеса · Москва</span>
          <a href="#top">Наверх ↑</a>
        </div>
      </div>
    </footer>
  );
}

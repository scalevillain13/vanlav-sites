import type React from 'react';
import { preload } from 'react-dom';
import Devices3D from './Devices3D';
import { AUTHOR, SCREEN_SITES } from '@/lib/data';
import { ArrowRight } from './Icons';
import { Doodle, Note } from './Doodle';
import { Orbit, Sparkles } from './Glow';

const ic = (d: React.ReactNode) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
const TRUST: [React.ReactNode, string][] = [
  [ic(<><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>), 'Сайты и веб-сервисы'],
  [ic(<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /><path d="M8 21h8" /></>), 'CRM и автоматизация'],
  [ic(<><path d="M5 19c4-1 7-4 9-9l3-5 2 2-5 3c-5 2-8 5-9 9Z" /><path d="M9 15l-3 3" /></>), 'ИИ и Telegram-боты'],
];

export default function Hero() {
  // постер 3D-сцены — самый крупный элемент первого экрана (LCP): грузим с высоким приоритетом
  preload('/brand/hero-poster-m.webp', { as: 'image', fetchPriority: 'high', media: '(max-width: 799px)' });
  preload('/brand/hero-poster.webp', { as: 'image', fetchPriority: 'high', media: '(min-width: 800px)' });

  return (
    <section id="top" className="hero">
      <div className="hero-grid-bg" aria-hidden="true"><div /></div>
      <div className="hero-inner">
        <div className="hero-top">
          <span className="pill-tag">Ванлав · Москва</span>
          <span>Работаю по всей России</span>
        </div>
        <h1 className="h1">
          <span className="line"><span>Ванлав — студия</span></span>{' '}
          <span className="line"><span>ИТ-решений <br />для бизнеса</span></span>
        </h1>

        <div className="hero-cols">
          <div className="hero-left">
            <p className="hero-sub">Разрабатываю CRM‑системы, ИИ‑ассистентов, Telegram‑ботов и сайты. Автоматизирую путь заявки от первого сообщения клиента до сделки и отчёта о продажах.</p>
            <div className="btn-row">
              <a href="#contact" className="btn btn-accent btn-icon">Обсудить проект <span className="ic"><ArrowRight /></span></a>
              <a href="#shots" className="btn btn-outline">Смотреть кейсы</a>
            </div>
            <a href="#about" className="author-pill">
              <span className="av">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {AUTHOR.photo ? <img src={AUTHOR.photo} alt={AUTHOR.name} /> : 'А'}
              </span>
              <span className="t">
                <b>{AUTHOR.name} — основатель студии</b>
                <small>Fullstack-разработчик · {AUTHOR.city}</small>
              </span>
              <span style={{ color: 'var(--accent)', marginLeft: 6 }}>↓</span>
            </a>
          </div>

          <div className="hero-stage">
            <Devices3D mode="hero" sites={SCREEN_SITES} startId="briz" priority
              poster={{ desktop: '/brand/hero-poster.webp', mobile: '/brand/hero-poster-m.webp', alt: '3D-ноутбук с проектами студии Ванлав' }} />
            <Note className="hero-note hide-m" rot={-7} arrow="arrow" arrowStyle={{ width: 70, transform: 'rotate(-75deg) scaleY(-1)' }}>проекты листаются<br />прямо на экране</Note>
            <Orbit className="hero-orbit" />
            <Sparkles className="hero-sparkles" items={[[6, 14, 18], [97, 4, 24], [99, 62, 14, true], [3, 58, 20], [42, 1, 12, true], [74, 98, 16]]} />
            <a href="#shots" className="hero-float">
              <span className="t"><b>Мои проекты</b><small>Форма, yoom.pro, Lumé и Бриз</small></span>
              <span className="p">Портфолио</span>
            </a>
          </div>
        </div>

        <div className="trust">
          {TRUST.map(([ic, t], i) => (
            <a key={t} href={['#catalog','#solutions','#ai'][i]}><span className="ic">{ic}</span><span className="tx">{t}</span></a>
          ))}
        </div>
      </div>
    </section>
  );
}

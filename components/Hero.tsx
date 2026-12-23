import type React from 'react';
import StudioPad from './StudioPad';
import { AUTHOR } from '@/lib/data';
import { ArrowRight } from './Icons';

const ic = (d: React.ReactNode) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
const TRUST: [React.ReactNode, string][] = [
  [ic(<><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></>), 'Сайты и веб-сервисы'],
  [ic(<><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18" /><path d="M8 21h8" /></>), 'CRM и автоматизация'],
  [ic(<><path d="M5 19c4-1 7-4 9-9l3-5 2 2-5 3c-5 2-8 5-9 9Z" /><path d="M9 15l-3 3" /></>), 'ИИ и Telegram-боты'],
];

export default function Hero() {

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

          <StudioPad />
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

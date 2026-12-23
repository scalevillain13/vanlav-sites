'use client';
import Link from 'next/link';
import { works } from '@/lib/portfolio';
import { useEffect, useRef } from 'react';
import { SCREEN_SITES as SITES } from '@/lib/data';
import { Doodle, Note } from './Doodle';
import { ArrowUpRight } from './Icons';
import { Brackets } from './Glow';

// Что реально есть на каждом живом сайте (по их экранам)
const FEATURES: Record<string, { lead: string; items: string[]; note: string }> = {
  journal: {
    lead: 'Независимый концепт редизайна электронного журнала Академии ТОП. Сохранил расположение разделов, чтобы студентам не пришлось заново искать расписание и задания.',
    items: ['Расписание на день, неделю и месяц', 'Оценки и посещаемость по предметам', 'Домашние задания и интерактивные тесты', 'Личный кабинет, демо оплаты и маркет'],
    note: 'можно пройти тест',
  },
  forma: {
    lead: 'Стоматология в Москве, где во время приёма можно слушать свою музыку. Эту идею на первом экране передаёт зуб в наушниках.',
    items: ['Услуги и цены в карточках и списком', 'Калькулятор стоимости лечения', 'Чат с ИИ-ассистентом', 'Карточки врачей и ближайшее время приёма'],
    note: 'можно включить музыку',
  },
  briz: {
    lead: 'Клининг в Сочи и Адлере. Свежий светлый сайт с акцентом на цены и реальные объекты.',
    items: ['Цены по видам уборки', 'Слайдер «до и после»', 'Объекты за месяц и команда', 'Сертификаты и отзывы', 'Карта и контакты'],
    note: 'цена — сразу на первом экране',
  },
  lume: {
    lead: 'Студия эстетики. Спокойная премиальная подача, много фото и запись в пару кликов.',
    items: ['Направления с прайсом', 'Подбор ухода за 3 вопроса', 'Слайдер «до и после»', 'Абонементы', 'Онлайн-запись: процедура, мастер, дата'],
    note: 'квиз сам подбирает процедуру',
  },
  yoom: {
    lead:'Платформа для подбора новостроек. Покупатель может изучить каталог или оставить запрос на подбор квартиры.',
    items:['Галерея жилых комплексов','Фильтры и цены','Планировки квартир','Подбор по районам'],
    note:'карточки можно крутить',
  },
};
const journal = {
  id: 'journal', title: 'Journal', niche: 'Образование · Концепт',
  url: 'https://journal-vanlav.vercel.app/#login', domain: 'journal-vanlav.vercel.app',
  image: '/sites/journal/full.webp', imageH: 1550, preview: { bg: '#f3f3f4' },
  goal: 'Обновить кабинет студента и сохранить привычное расположение меню, сводки и учебных материалов.',
  solution: 'Сделал графики интерактивными и связал занятия с материалами. На телефоне расположил графики друг под другом.',
  outcome: 'В демо можно выбрать пару, открыть конспект, сдать пример работы и увидеть, как изменились счётчики на главной. Все данные вымышлены.',
};
const ORDER = ['forma', 'yoom', 'briz', 'lume'];

export default function Shots() {
  const rootRef = useRef<HTMLElement>(null);
  // прокрутка скриншотов идёт только пока окно видно на экране
  useEffect(() => {
    const els = Array.from(rootRef.current?.querySelectorAll<HTMLElement>('.lw-view') || []);
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('run', e.isIntersecting)), { rootMargin: '0px 0px -10% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const sites = ORDER.map((id) => SITES.find((s) => s.id === id)).filter(Boolean) as typeof SITES;

  return (
    <section id="shots" ref={rootRef} className="section live" aria-labelledby="shots-h">
      <div className="sec-head">
        <div>
          <span className="label">Портфолио</span>
          <h2 id="shots-h" className="h2">Мои проекты и кейсы</h2>
        </div>
        <p className="lead">Наведите курсор на превью, чтобы остановить прокрутку. Нажмите на превью, чтобы открыть демо или посмотреть условия адаптации.</p>
      </div>

      <div className="live-list">
        {[journal, ...sites].map((s, i) => {
          const f = FEATURES[s.id];
          const isJournal = s.id === journal.id;
          const work = isJournal ? journal : works.find(w=>w.id===s.id)!;
          const dur = Math.round(((s.imageH || 4000) / 1280) * 5.2);
          return (
            <article key={s.id} className={'live-row' + (i % 2 ? ' flip' : '')}>
              <Link href={s.url} prefetch={false} className="lw" target={isJournal ? '_blank' : undefined} rel={isJournal ? 'noopener noreferrer' : undefined} aria-label={isJournal ? 'Открыть демо Journal' : 'Условия адаптации сайта «' + s.title + '»'}>
                <Brackets className="lw-br" />
                <div className="lw-bar">
                  <span className="dots"><i /><i /><i /></span>
                  <span className="lw-url"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{s.domain}</span>
                  <span />
                </div>
                <div className="lw-view" style={{ ['--dur' as string]: dur + 's', ['--bg' as string]: s.preview.bg }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <picture>
                    <source media="(max-width: 760px)" srcSet={s.image.replace(/full\.(?:jpe?g|webp)$/, 'full-sm.webp')} />
                    <img src={s.image.replace(/\.jpe?g$/, '.webp')} alt={isJournal ? 'Journal — кабинет студента' : `${s.title} — сайт целиком`} width={1280} height={s.imageH} loading="lazy" decoding="async" />
                  </picture>
                </div>
                <Note className={'lw-note hide-m ' + (i % 2 ? 'l' : 'r')} rot={i % 2 ? -5 : 4} arrow={i % 2 ? 'arrow' : 'loop'} arrowStyle={{ width: 76, transform: i % 2 ? 'scaleX(-1) rotate(-20deg)' : 'scaleX(-1) rotate(40deg)' }}>{f.note}</Note>
              </Link>
              <div className="lw-info">
                <span className="lw-n">{String(i + 1).padStart(2, '0')}<small>/ 0{sites.length + 1}</small></span>
                <span className="lw-niche">{s.niche}</span>
                <h3>{s.title}</h3>
                <p>{f.lead}</p>
                <ul>{f.items.map((it, k) => <li key={it}><Doodle kind="check" delay={k * 0.08} />{it}</li>)}</ul>
                <details className="case-details"><summary>Разбор проекта</summary>
                  <p><b>Задача. </b>{work.goal}</p><p><b>Решение. </b>{work.solution}</p><p><b>Результат. </b>{work.outcome}</p>
                </details><div className="lw-act">
                  {'priceLabel' in s ? (
                    <Link href={s.url} prefetch={false} className="btn btn-accent btn-icon">Адаптация {s.priceLabel} <span className="ic"><ArrowUpRight /></span></Link>
                  ) : (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-icon">Открыть демо <span className="ic"><ArrowUpRight /></span></a>
                  )}
                  <a className="btn btn-outline" href="#contact">Обсудить проект</a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

'use client';
import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import { CONTACT } from '@/lib/data';

export default function Header({ base = '', ctaHref }: { base?: string; ctaHref?: string }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = matchMedia('(min-width: 980px)');
    const closeOnResize = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener('change', closeOnResize);
    return () => wide.removeEventListener('change', closeOnResize);
  }, []);

  const links = [
    ['Решения', 'solutions'], ['Услуги', 'services'], ['Кейсы', 'shots'],
    ['Обо мне', 'about'], ['Отзывы', 'reviews'], ['Документы', 'docs'],
  ];
  const cta = ctaHref || base + '#contact';
  const close = () => menu.current?.close();

  return (
    <header className="header">
      <div className="container header-row">
        <a href={base || '#top'} className="logo" aria-label="Ванлав — на главную"><Logo /></a>
        <nav className="nav-pill" aria-label="Основное меню">
          {links.map(([label, id]) => <a key={id} href={base + '#' + id}>{label}</a>)}
        </nav>
        <a href={cta} className="btn btn-accent header-cta">Обсудить проект</a>
        <button type="button" onClick={() => { menu.current?.showModal(); setOpen(true); }}
          aria-label="Меню" aria-expanded={open} aria-haspopup="dialog" aria-controls="mobile-nav" className="burger">
          <span style={{ position:'relative', width:18, height:12 }}><span className="b1"/><span className="b2"/></span>
        </button>
      </div>
      <dialog ref={menu} className="mobile-menu" id="mobile-nav" aria-label="Меню" onClose={() => setOpen(false)}>
        <div className="header-row">
          <a href={base || '#top'} onClick={close} className="logo"><Logo /></a>
          <button type="button" aria-label="Закрыть меню" onClick={close} className="burger open" autoFocus>
            <span style={{ position:'relative', width:18, height:12 }}><span className="b1"/><span className="b2"/></span>
          </button>
        </div>
        {links.map(([label,id]) => <a key={id} href={base+'#'+id} onClick={close} className="mm-link">{label}</a>)}
        <a href={cta} onClick={close} className="btn btn-accent mm-cta">Обсудить проект</a>
        <a href={CONTACT.telegramUrl} onClick={close} target="_blank" rel="noopener noreferrer" className="mm-tg">Telegram {CONTACT.telegram}</a>
      </dialog>
    </header>
  );
}

'use client';

import { useEffect, useState } from 'react';
import styles from './StudioPad.module.css';

const keys = [
  ['Сайт', 'Клиент оставил на сайте заявку на замер кухни.', 'M4 5H28V26H4ZM4 11H28M9 8H10M14 8H15M9 16H21M9 21H16'],
  ['CRM', 'В CRM появилась сделка с адресом и временем замера.', 'M4 6H28V26H4ZM12 6V26M20 6V26M7 11H9M15 16H17M23 11H25'],
  ['Бот', 'Telegram-бот отправил мастеру адрес и контакты.', 'M3 15L29 4L24 27L15 20L10 24V18L23 10L10 17Z'],
  ['ИИ', 'ИИ-ассистент уточнил адрес и согласовал время.', 'M14 4Q14 15 3 16Q14 17 14 29Q15 17 26 16Q15 15 14 4ZM25 3V10M21.5 6.5H28.5'],
  ['Связи', 'В календаре мастера забронировано время на замер.', 'M12 11L16 7A6 6 0 1 1 25 16L21 20M20 21L16 25A6 6 0 1 1 7 16L11 12M11 21L21 11'],
  ['Пуск', 'Готово! Клиент получил подтверждение на завтра, 15:00.', 'M27 6V19H5M12 12L5 19L12 26'],
] as const;
const order = [0, 3, 1, 4, 2, 5];

export default function StudioPad() {
  const [step, setStep] = useState<number | null>(null);
  const [single, setSingle] = useState<number | null>(null);
  const active = step === null ? single : order[step];
  const running = step !== null && step < order.length - 1;

  useEffect(() => {
    if (step === null || !running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 2300);
    return () => window.clearTimeout(timer);
  }, [step, running]);

  function press(index: number) {
    if (index === 5) {
      setStep(running ? null : 0);
      setSingle(null);
    } else {
      setStep(null);
      setSingle(index);
    }
  }

  return (
    <div className={'hero-stage ' + styles.stage} role="group" aria-label="Интерактивный пульт студии">
      <div className={styles.scene}>
        <svg className={styles.wire} viewBox="0 0 500 425" aria-hidden="true">
          <defs><path id="vl-lead" d="M206 116C174 54 115 119 83 80C48 37 124 14 139 51C161 106 280 8 385 24Q408 28 424 28" /></defs>
          <use href="#vl-lead" stroke="#1b337c" strokeWidth="14"/>
          <use href="#vl-lead" stroke="#425af7" strokeWidth="12" y="-2"/>
          <use href="#vl-lead" stroke="#8397ff" strokeWidth="2" y="-5"/>
          <g transform="translate(418 27)">
            <rect x="22" y="-8" width="22" height="16" rx="5" fill="#9eafcd" stroke="#62739b" strokeWidth="2"/>
            <rect y="-12" width="33" height="24" rx="6" fill="#223abf"/>
            <rect y="-14" width="33" height="22" rx="6" fill="#425af7"/>
            <path d="M7 -6v8M12 -6v8" stroke="#a9bcff" strokeWidth="2"/>
          </g>
        </svg>
        <div className={styles.board}>
          <div className={styles.screen} aria-hidden="true">
            <svg viewBox="0 0 170 88"><path fill="#fff" d="M0 4H36L61 31 88 4H124L60 72Z"/><path fill="#6fffdc" d="M124 11V54H170L140 84H56Z"/></svg>
            <span>{active === null ? 'ГОТОВ' : active === 5 ? 'ГОТОВО' : keys[active][0].toUpperCase()}</span>
            <i />
          </div>
          <div className={styles.dial} aria-hidden="true">
            <i style={{transform: 'rotate(' + (active === null ? -110 : -90 + order.indexOf(active)*48) + 'deg)'}} />
          </div>
          <div className={styles.grid}>
            {keys.map(([label, , path], i) => (
              <button key={label} type="button" className={styles.key} data-lit={active === i}
                onPointerEnter={e => { if (e.pointerType === 'mouse') e.currentTarget.dataset.hover = 'true'; }}
                onPointerLeave={e => { delete e.currentTarget.dataset.hover; }}
                onPointerCancel={e => { delete e.currentTarget.dataset.hover; }}
                onClick={() => press(i)} aria-label={i === 5 ? running ? 'Стоп' : 'Пуск' : label}>
                <span className={styles.cap}>
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d={i === 5 && running ? 'M8 8H24V24H8Z' : path}/>
                  </svg>
                  {i === 5 && running ? 'Стоп' : label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.readout} aria-live="polite" aria-atomic="true">
        <b>{step === null ? 'Пульт студии' : (step+1) + ' / ' + order.length}</b>
        <span>{active === null ? 'Нажмите «Пуск», чтобы проследить путь заявки' : keys[active][1]}</span>
      </div>
    </div>
  );
}

import type { ReactNode } from 'react';

function Website({ landing = false }: { landing?: boolean }) {
  return <div className={'mini-web '+(landing?'landing-window':'contact-window')}>
    <div><i/><i/><i/><span>{landing?'Бриз / Уборка квартир':'LUMÉ / Студия красоты'}</span></div>
    <div className="mini-screen"><div className="mini-page"/></div>
    <span className="mini-action">{landing?'Рассчитать стоимость':'Записаться в студию'} ↗</span>
    <svg className="mini-pointer" viewBox="0 0 25 27"><path d="M2 2L22 14L12 16L7 25Z" stroke="white" fill="#101D42" strokeWidth="2" strokeLinejoin="round"/></svg>
  </div>
}

export const SERVICE_SCENES: Record<string,ReactNode> = {
  card: <Website/>,
  landing: <Website landing/>,
  crm: <div className="mini-crm">
    <strong>Сделки <small>2 активные</small></strong>
    <div className="mini-board">
      <div><span>Заявка</span><div className="mini-move">Шкаф<small>68 000 ₽</small></div></div>
      <div><span>Замер</span></div>
      <div><span>Договор</span><div>Кухня<small>174 000 ₽</small></div></div>
    </div>
  </div>,
  ai: <div className="mini-ai">
    <strong>Ассистент <small>в сети</small></strong>
    <span>Сколько стоит замер?</span>
    <div className="mini-response">В пределах МКАД — 1 500 ₽.<br/>Подобрать время?<small>Источник · Прайс-лист, п. 2</small></div>
  </div>,
  integration: <div className="mini-flow">
    {['Форма','CRM','Telegram'].map((step,i)=><div key={step}>
      <svg viewBox="0 0 48 48" stroke="currentColor" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {i===0?<><rect x="10" y="6" width="28" height="36" rx="4"/><path d="M16 15h16m-16 7h10m-9 10 4 4 9-9"/></>:i===1?<><ellipse cx="24" cy="12" rx="15" ry="6"/><path d="M9 12v23a15 6 0 0 0 30 0V12M9 24a15 6 0 0 0 30 0"/></>:<path d="M4 23 43 7l-7 34-13-10-6 7v-9L34 16 15 27Z"/>}
      </svg><i>✓</i>{step}
    </div>)}
    <span>Заявка № 128</span>
  </div>,
  admin: <div className="mini-admin">
    <strong>Услуги <small>Публикация</small></strong>
    {['Сборка','Доставка','Подъём на этаж'].map((v,i)=><div key={v}>{v}<span>{['3 500 ₽','900 ₽','250 ₽'][i]}</span><i/></div>)}
  </div>,
};

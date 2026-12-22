'use client';
import { useSeen } from './useSeen';
import { Note } from './Doodle';

const STAGES = ['Структура', 'Дизайн', 'Вёрстка', 'Адаптив', 'Контент', 'Запуск'];
const OPTIONS = [
  { title: 'С нуля', desc: 'Для особой структуры и фирменного стиля' },
  { title: 'Готовая основа', desc: 'Для быстрого старта с понятным бюджетом' },
];
const TYPES = [
  ['＋','Разрабатываем с нуля'],
  ['✓','Уже готово в шаблоне'],
  ['↻','Адаптируем под вас'],
];
const ITEMS = [
  ['Быстрее', 'Начинаем с ваших материалов. Структуру и вёрстку уже можно посмотреть в браузере.'],
  ['Дешевле', 'Вы оплачиваете адаптацию и запуск. Базовые экраны уже собраны и протестированы.'],
  ['Под вашу компанию', 'Меняем шрифты, палитру и фото. Размещаем ваши услуги, цены и контакты.'],
  ['Современно', 'Меню, галереи и формы рассчитаны на разные экраны, от смартфона до монитора.'],
];

function Study({ id }: { id: number }) {
  return <svg className="benefit-art" viewBox="0 0 220 124" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
    {id===0 && <>
      <path d="M37 46h32m-48 17h42m-27 17h32M116 26V9m-10 0h20m21 22 7-8"/>
      <circle cx="116" cy="67" r="44" fill="white"/>
      <circle cx="116" cy="67" r="35" strokeDasharray="1 9" />
      <path d="M116 67V37a30 30 0 0 1 26 45Z" fill="#9DE8DB" stroke="none"/>
      <path className="art-hand" d="M116 67l24-15" strokeWidth="4"/><circle cx="116" cy="67" r="4" fill="currentColor"/>
    </>}
    {id===1 && <>
      {[85,74,63,52].map(y=><g key={y} transform={`translate(36 ${y})`}><path d="M0 0v10a38 12 0 0 0 76 0V0" fill="#9DE8DB"/><ellipse cx="38" rx="38" ry="12" fill="white"/></g>)}
      <g className="art-coin"><circle cx="139" cy="62" r="44" fill="white"/><circle cx="139" cy="62" r="36" strokeDasharray="2 5"/><path d="M132 83V43h13a11 11 0 0 1 0 22h-20m0 9h19" strokeWidth="5"/></g>
    </>}
    {id===2 && <>
      <rect x="34" y="23" width="121" height="70" fill="white"/><text x="54" y="78" fill="currentColor" stroke="none" fontSize="55" fontFamily="var(--head)" fontWeight="600">Аа</text>
      {[30,151].map(x=><g key={x}><rect x={x} y="19" width="8" height="8" fill="white"/><rect x={x} y="89" width="8" height="8" fill="white"/></g>)}
      <path className="art-coin" d="M135 65l15 44 8-17 19-6Z" fill="#9DE8DB"/><circle cx="180" cy="26" r="10" fill="currentColor"/><circle cx="180" cy="52" r="10" fill="#9DE8DB"/>
    </>}
    {id===3 && <>
      <rect x="29" y="15" width="142" height="82" rx="7" fill="white"/><path d="M100 97v13m-29 0h58M29 32h142M38 24h1m6 0h1m6 0h1M43 49h47M43 59h35"/>
      <rect x="43" y="73" width="30" height="8" rx="4" fill="currentColor"/><rect x="103" y="43" width="54" height="40" rx="4" fill="#9DE8DB"/>
      <g className="art-coin"><rect x="139" y="38" width="43" height="75" rx="6" fill="white"/><path d="M151 45h18m-23 42h24m-24 9h14m-5 10h11"/><rect x="146" y="53" width="29" height="24" rx="3" fill="#9DE8DB"/></g>
    </>}
  </svg>
}

export default function Benefits() {
  const [ref, seen] = useSeen<HTMLElement>(0.12);
  return (
    <section id="benefits" ref={ref} className={'section' + (seen ? ' seen' : '')}>
      <div className="sec-head">
        <div>
          <span className="label">Варианты разработки сайта</span>
          <h2 className="h2">С нуля или на готовой основе?</h2>
          <Note className="ben-note hide-m" rot={5}>сравните этапы</Note>
        </div>
        <p className="lead">Если в каталоге есть подходящая структура, четыре этапа уже пройдены. Для нестандартной задачи спроектируем каждый экран с нуля.</p>
      </div>
      <div className="card stage-table">
        {OPTIONS.map(({title,desc},row)=><div className="stage-row" key={title}>
          <div><b>{title}</b><small>{desc}</small></div>
          {STAGES.map((stage,i)=>{
            const k = row === 0 ? 0 : i<4 ? 1 : 2;
            return <div key={stage} className={'stage-step ink-'+k} style={{transitionDelay: (row*0.25+i*.06)+'s'}}>
              <i aria-hidden="true">{TYPES[k][0]}</i>{stage}<span className="stage-alt"> — {TYPES[k][1]}</span>
            </div>
          })}
        </div>)}
        <div className="stage-key" aria-hidden="true">{TYPES.map(([sign,t],i)=><span key={t} className={'ink-'+i}><i>{sign}</i>{t}</span>)}</div>
      </div>
      <div className="plan-benefits">
        {ITEMS.map(([title,text],i)=><article className="card plan-benefit" key={title}>
          <div><Study id={i}/></div>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>)}
      </div>
    </section>
  );
}

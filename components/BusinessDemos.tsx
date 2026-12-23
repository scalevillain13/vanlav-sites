'use client';

import { useEffect, useState } from 'react';
import css from './BusinessDemos.module.css';

const industries = [
  ['beauty', 'Бьюти', 'Выберите услугу, запишите клиента к мастеру и подтвердите визит.', 'M12 21C3 20 2 14 2 9Q9 9 12 16Q15 9 22 9C22 14 21 20 12 21ZM8 10Q8 6 12 2Q16 6 16 10'],
  ['build', 'Строительство', 'Укажите площадь объекта, рассчитайте смету и назначьте замер.', 'M4 21V3H15V21M2 21H22M15 10H20V21M8 7H11M8 11H11M8 15H11'],
  ['med', 'Медицина', 'Откройте расписание, выберите врача и запишите пациента на приём.', 'M9 3H15V9H21V15H15V21H9V15H3V9H9Z'],
  ['estate', 'Недвижимость', 'Задайте бюджет покупателя и запланируйте показ квартиры с агентом.', 'M2 11L12 3L22 11M5 10V21H19V10M10 21V14H14V21'],
  ['auto', 'Автосервис', 'Откройте заказ, укажите пробег и назначьте следующее ТО.', 'M3 17V12L6 5H18L21 12V17ZM3 12H21M6 17V20M18 17V20M7 14.5H8M16 14.5H17'],
  ['edu', 'Образование', 'Подберите курс, назначьте пробный урок и зачислите ученика в группу.', 'M2 9L12 4L22 9L12 14ZM6 12V17Q12 21 18 17V12M22 9V16'],
];

function Icon({path}:{path:string}) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>;
}

export function Deal() {
  const [picked,setPicked] = useState(0);
  const [id,name,hint] = industries[picked];
  return <div className={css.demo}>
    <div className={css.banner}>
      <div className={css.brand}>
        <svg viewBox="0 0 170 88" aria-hidden="true"><path fill="white" d="M0 4H36L61 31 88 4H124L60 72Z"/><path fill="#85ffe2" d="M124 11V54H170L140 84H56Z"/></svg>
        Ванлав CRM
      </div>
      <h4>Откройте CRM и проведите первую сделку</h4>
    </div>
    <div className={css.body}>
      <strong>Выберите свою сферу</strong>
      <div className={css.industries} role="group" aria-label="Сфера бизнеса">
        {industries.map(([key,label,,path],i)=><button type="button" key={key} aria-pressed={i===picked} onClick={()=>setPicked(i)}>
          <Icon path={path}/>{label}
        </button>)}
      </div>
      <p className={css.hint} aria-live="polite">{hint}</p>
      <a className={css.action} href={'/crm-demo.html?sector='+id} target="_blank" rel="noopener" aria-label={'Открыть демо CRM · '+name+' в новой вкладке'}>
        Открыть демо CRM <Icon path="M5 19L19 5M6 5H19V18"/>
      </a>
      <small>Без регистрации · Учебные данные</small>
    </div>
  </div>
}

const clients = [
  {name:'Анна', phone:'•• 24', id:105, manager:'Иван'},
  {name:'Олег', phone:'•• 78', id:104, manager:'Мария'},
];
const requests = ['Замер кухни', 'Расчёт стоимости', 'Консультация'];
const steps = [
  ['Сайт','M3 4H21V20H3ZM3 9H21M7 6.5H8M8 13H16M8 16H13'],
  ['Проверка','M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21M7 10L9 12L13 8'],
  ['CRM','M3 4H21V20H3ZM9 4V20M15 4V20M5.5 9H6.5M11.5 14H12.5M17.5 9H18.5'],
  ['Telegram','M2 11L22 3L18 21L11 16L7 19V13L17 7L7 13Z'],
];

export function Workflow() {
  const [person,setPerson] = useState(0);
  const [request,setRequest] = useState(0);
  const [history,setHistory] = useState<string[][]>([[],['Консультация']]);
  const [phase,setPhase] = useState(0);
  const [message,setMessage] = useState(false);
  const client = clients[person];
  const running = phase>0 && phase<=steps.length;
  const done = phase>steps.length;
  const count = history[person].length;
  const exists = done ? count>1 : count>0;
  const task = requests[request];

  useEffect(()=>{
    if(!running) return;
    const timer = window.setTimeout(()=>{
      if(phase===steps.length) {
        setHistory(old=>old.map((list,i)=>i===person ? [...list,task] : list));
      }
      setPhase(phase+1);
    },950);
    return ()=>window.clearTimeout(timer);
  },[phase,running,person,task]);

  const status = [
    count ? 'Клиент уже в базе. Проверьте, появится ли дубль.' : 'Клиента пока нет в базе. Отправьте первую заявку.',
    'Сайт принял заявку от клиента. Передаём данные…',
    exists ? 'По телефону нашли сделку №'+client.id+'.' : 'Проверили телефон. Совпадений в CRM нет.',
    exists ? 'Добавляем обращение в сделку №'+client.id+'…' : 'Создаём сделку №'+client.id+' и задачу на звонок…',
    'Готовим уведомление для менеджера в Telegram…',
    exists ? 'Сделка обновлена без дубля' : 'Сделка создана',
  ][phase];

  function reset() {
    setPhase(0);
    setMessage(false);
  }
  return <div className={css.demo}>
    <div className={css.body}>
      <div className={css.title}><h4>Заявка с сайта</h4><span>Демо</span></div>
      <div className={css.inputs}>
        <label>Клиент<select disabled={running} value={person} onChange={e=>{reset();setPerson(Number(e.target.value))}}>
          {clients.map((c,i)=><option key={c.id} value={i}>{c.name} {c.phone}</option>)}
        </select></label>
        <label>Запрос<select disabled={running} value={request} onChange={e=>{reset();setRequest(Number(e.target.value))}}>
          {requests.map((r,i)=><option key={r} value={i}>{r}</option>)}
        </select></label>
      </div>
      <button type="button" className={css.action} onClick={()=>{setMessage(false);setPhase(1)}} disabled={running}>
        {running?'Обрабатываем…':done?'Отправить ещё раз':'Отправить заявку'}<Icon path="M4 12H20M13 5L20 12L13 19"/>
      </button>
      <ol className={css.track}>
        {steps.map(([name,path],i)=><li key={name} data-complete={phase>i+1} aria-current={phase===i+1?'step':undefined}>
          <div><Icon path={path}/>{phase>i+1&&<b>✓</b>}</div>{name}
        </li>)}
      </ol>
      <div className={css.output}>
        <strong role="status">{status}</strong>
        {done ? <>
          <div className={css.switch} role="group" aria-label="Результат автоматизации">
            <button type="button" aria-pressed={!message} onClick={()=>setMessage(false)}>Сделка №{client.id}</button>
            <button type="button" aria-pressed={message} onClick={()=>setMessage(true)}>Telegram</button>
          </div>
          {message ? <p>{client.manager}, {exists?'повторное обращение':'новая заявка'} №{client.id}. Клиент — {client.name}. Запрос — «{task}». Перезвоните в течение 15 минут.</p> :
          <p>{client.name} · {task}<br/>Менеджер — {client.manager}. Звонок через 15 минут.<br/>Обращений — {count} · Сделок — 1</p>}
        </> : <p>{running ? 'Шаг '+phase+' из 4 · '+client.name+' · '+task : 'Здесь появятся карточка сделки и сообщение менеджеру.'}</p>}
      </div>
      <button type="button" className={css.reset} onClick={()=>{reset();setHistory([[],['Консультация']]);setPerson(0);setRequest(0)}}>Сбросить демо</button>
    </div>
  </div>
}

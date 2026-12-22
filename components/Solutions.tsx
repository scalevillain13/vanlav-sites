'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { Note } from './Doodle';
import { Brackets } from './Glow';

const stages = [
  { title: 'Заявка', event: 'Анна оставила заявку на сайте', task: 'Позвонить и уточнить размеры', when:'Сегодня, 12:00', button:'Согласовать замер' },
  { title: 'Замер', event: 'Клиент подтвердил дату замера', task: 'Внести размеры и выбрать фасады', when:'Завтра, 15:00', button:'Подготовить смету' },
  { title: 'Смета', event: 'Смета на 185 000 ₽ отправлена', task: 'Согласовать проект с Анной', when:'В пятницу, 11:00', button:'Подтвердить заказ' },
  { title: 'Заказ', event: 'Проект согласован', task: 'Передать чертёж в производство', when:'После предоплаты', button:'Начать заново' },
];

function Deal(){
  const [step, setStep] = useState(0);
  const stage = stages[step];
  return <div className="lab deal">
    <div className="lab-head"><b>Мебельная мастерская</b><span>Демо CRM</span></div>
    <div className="deal-line"><span>АК</span><div><b>Кухня для Анны</b><small>Угловая · 3,2 × 1,8 м</small></div></div>
    <div className="deal-stages" role="group" aria-label="Этап сделки">
      {stages.map((s,i)=><button type="button" key={s.title} aria-pressed={i===step} className={i<step?'done':''} onClick={()=>setStep(i)}>{s.title}</button>)}
    </div>
    <div key={step} className="lab-update" aria-live="polite">
      <p className="deal-status">{stage.event}</p>
      <div className="deal-task"><small>Задача менеджера · {stage.when}</small><b>{stage.task}</b></div>
    </div>
    <button className="lab-action" type="button" onClick={()=>setStep((step+1)%stages.length)}>{stage.button}</button>
  </div>
}

const prompts = [
  ['Цена замера', 'Сколько стоит замер кухни?', 'В пределах МКАД замер стоит 1 500 ₽. При заказе кухни вычтем эту сумму из стоимости. Подобрать удобную дату?', 'Прайс мастерской · Замер'],
  ['Сроки', 'Успеете сделать кухню за месяц?', 'Изготовление занимает 20–30 рабочих дней после предоплаты. Уточню загрузку цеха у менеджера, прежде чем обещать дату.', 'Условия заказа · Производство'],
  ['Особый заказ', 'Можно поставить столешницу из моего камня?', 'В инструкции нет условий для материалов заказчика. Передам вопрос технологу вместе с перепиской. В каком городе будет монтаж?', 'Передано специалисту'],
];
function Copilot(){
  const [selected, setSelected]=useState(0);
  const [,q,a,source]=prompts[selected];
  return <div className="lab assistant">
    <div className="lab-head"><b>Помощник мастерской</b><span>Демо чата</span></div>
    <div className="chat-log" key={q} aria-live="polite">
      <div className="lab-question">{q}</div>
      <div className="lab-answer"><span aria-hidden="true">✦</span><div>{a}<small>{source}</small></div></div>
    </div>
    <div className="ask" role="group" aria-label="Выберите вопрос для ассистента">
      {prompts.map(([name],i)=><button type="button" aria-pressed={selected===i} key={name} onClick={()=>setSelected(i)}>{name}</button>)}
    </div>
  </div>
}

const events=[
  ['Форма на сайте','Анна отправила заявку на замер'],
  ['Проверка контакта','Поиск совпадения по телефону'],
  ['Карточка в CRM','Создание сделки и задачи на звонок'],
  ['Telegram','Уведомление менеджеру со ссылкой'],
];
function Workflow(){
  const [repeat,setRepeat]=useState(false);
  const [run,setRun]=useState(0);
  return <div className="lab chain">
    <div className="lab-head"><b>Обработка заявки</b><span>Демо сценария</span></div>
    <label className="lab-check"><input type="checkbox" checked={repeat} onChange={e=>{setRepeat(e.target.checked);setRun(0)}}/>Клиент уже есть в базе</label>
    <ol key={run} className={run?'launched':''} aria-live="polite">
      {events.map(([name,note],i)=><li key={name} style={{animationDelay:i*0.32+'s'}}>
        <i aria-hidden="true">{run?'✓':'·'}</i><span><b>{name}</b><small>{i===2 && repeat?'Новая задача в существующей сделке':note}</small></span>
      </li>)}
    </ol>
    <div className="run-line"><button className="lab-action" type="button" onClick={()=>setRun(run+1)}>{run?'Повторить':'Запустить демо'}</button>
    {run>0 && <small key={run} className="run-result" role="status">{repeat?'Сделка обновлена без дубля':'Сделка создана'}</small>}</div>
  </div>
}

const solutions = [
  {id:'crm',title:'CRM под ваш отдел продаж', Demo:Deal,
   intro:'Когда заявки приходят с сайта, из чата и по телефону, менеджеру приходится собирать историю по частям. В CRM у каждого обращения есть ответственный, статус и следующий шаг.',
   more:'Опишем этапы сделки, настроим права для сотрудников и отчёт для руководителя. Покажу, как найти просроченные задачи и понять, где останавливаются продажи.',
   scope:'В базовой версии — одна воронка, карточки клиентов, задачи и подключение формы. Миграцию старой базы и сложные отчёты оценю отдельно.', note:'проведите сделку по этапам'},
  {id:'ai',title:'ИИ-ассистент для клиентов',Demo:Copilot,
   intro:'Ассистент отвечает на вопросы о ценах, сроках и услугах в чате на сайте или в Telegram. Для ответов он ищет информацию в вашем каталоге и инструкциях.',
   more:'Согласуем, какие вопросы можно закрывать автоматически, а какие нужно передать человеку. На примерах реальных диалогов проверим точность и настроим поведение при нехватке данных.',
   scope:'Стартовый вариант включает один канал, подключение базы знаний и сценарий передачи диалога сотруднику. Расходы на модель зависят от числа запросов и оплачиваются отдельно.',note:'выберите вопрос в чате'},
  {id:'integration',title:'Автоматизация рутины',Demo:Workflow,
   intro:'Если менеджер вручную копирует телефон в CRM и пишет коллегам о каждом заказе, часть этой работы можно передать сервисам. Начнём с одной повторяющейся операции.',
   more:'Свяжу системы по API, задам правила для повторных заявок и настрою журнал событий. Если сервис недоступен, сценарий повторит запрос и предупредит ответственного о сбое.',
   scope:'Базовая цена включает один сценарий между двумя сервисами, проверку данных и тестовый запуск. Для нескольких каналов составлю отдельную смету.',note:'сравните новую и повторную заявку'},
];

export default function Solutions(){
  return <section id="solutions" className="section solutions">
    <div className="sec-head"><div><span className="label">Решения для бизнеса</span><h2 className="h2">Как это работает на практике</h2></div>
      <p className="lead">Три интерактивных примера для мебельной мастерской. Можно попробовать каждый сценарий на учебных данных.</p>
    </div>
    {solutions.map(({id,title,intro,more,scope,note,Demo})=>{
      const service=SERVICES.find(s=>s.id===id)!;
      return <article id={id} key={id} className="solution">
        <div className="solution-copy">
          <h3>{title}</h3>
          <p>{intro}</p><p>{more}</p>
          <details><summary>Что входит в стоимость</summary><p>{scope}</p></details>
          <div className="solution-price"><strong>{service.priceLabel}</strong><Link href={'/uslugi/'+id} className="btn btn-outline">Об услуге</Link></div>
        </div>
        <div className="lab-frame"><Brackets className="lab-corners"/><Demo/><Note className="lab-note hide-m" rot={-3}>{note}</Note></div>
      </article>
    })}
  </section>
}

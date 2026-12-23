'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SERVICES } from '@/lib/data';
import { Note } from './Doodle';
import { Brackets } from './Glow';

import { Deal, Workflow } from './BusinessDemos';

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

const solutions = [
  {id:'crm',title:'CRM под ваш отдел продаж', Demo:Deal,
   intro:'Когда заявки приходят с сайта, из чата и по телефону, менеджеру приходится собирать историю по частям. В CRM у каждого обращения есть ответственный, статус и следующий шаг.',
   more:'Опишем этапы сделки, настроим права для сотрудников и отчёт для руководителя. Покажу, как найти просроченные задачи и понять, где останавливаются продажи.',
   scope:'В базовой версии — одна воронка, карточки клиентов, задачи и подключение формы. Миграцию старой базы и сложные отчёты оценю отдельно.', note:'попробуйте сами'},
  {id:'ai',title:'ИИ-ассистент для клиентов',Demo:Copilot,
   intro:'Ассистент отвечает на вопросы о ценах, сроках и услугах в чате на сайте или в Telegram. Для ответов он ищет информацию в вашем каталоге и инструкциях.',
   more:'Согласуем, какие вопросы можно закрывать автоматически, а какие нужно передать человеку. На примерах реальных диалогов проверим точность и настроим поведение при нехватке данных.',
   scope:'Стартовый вариант включает один канал, подключение базы знаний и сценарий передачи диалога сотруднику. Расходы на модель зависят от числа запросов и оплачиваются отдельно.',note:'выберите вопрос в чате'},
  {id:'integration',title:'Автоматизация рутины',Demo:Workflow,
   intro:'Если менеджер вручную копирует телефон в CRM и пишет коллегам о каждом заказе, часть этой работы можно передать сервисам. Начнём с одной повторяющейся операции.',
   more:'Свяжу системы по API, задам правила для повторных заявок и настрою журнал событий. Если сервис недоступен, сценарий повторит запрос и предупредит ответственного о сбое.',
   scope:'Базовая цена включает один сценарий между двумя сервисами, проверку данных и тестовый запуск. Для нескольких каналов составлю отдельную смету.',note:'отправьте заявку дважды'},
];

export default function Solutions(){
  return <section id="solutions" className="section solutions">
    <div className="sec-head"><div><span className="label">Решения для бизнеса</span><h2 className="h2">Как это работает на практике</h2></div>
      <p className="lead">Попробуйте CRM для своей сферы, задайте вопрос ассистенту и запустите обработку заявки на учебных данных.</p>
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

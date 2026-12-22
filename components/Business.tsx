import { SERVICES } from '@/lib/data';
import { reviews } from '@/lib/portfolio';
import { Doodle } from './Doodle';
import { Brackets } from './Glow';

export default function Business() {
  return <>
    <section className="section" id="reviews">
      <div className="sec-head"><div><span className="label">Отзывы</span><h2 className="h2">Отзывы о работе</h2></div>
        <p className="lead">Примеры оформления. Тексты и оценки вымышлены, цены взяты из прайса студии.</p>
      </div>
      <div className="auto-cards">
        {reviews.map(([name, text],i) => <div className="card auto-card" key={name}>
          <div className="sample-score"><span aria-label="Пример оценки 5 из 5">★★★★★</span><strong>{SERVICES.find(s=>s.id===['card','crm','bots'][i])?.priceLabel}</strong></div>
          <b>{name}</b><span>«{text}»</span>
        </div>)}
      </div>
    </section>
    <section className="section" id="docs">
      <div className="sec-head"><div><span className="label">Документы</span><h2 className="h2">Работаю официально</h2></div>
        <p className="lead">Я самозанятый. До старта фиксируем задачи, сроки и стоимость в договоре. После оплаты отправляю чек из «Моего налога».</p>
      </div>
      <div className="auto-cards">
        {[['development','Договор на разработку','Этапы, передача исходников и права на результат.'],['support','Договор на поддержку','Состав услуг, сроки реакции и порядок оплаты.']].map(([file,title,text])=>
          <a key={file} className="card auto-card contract" download href={'/docs/'+file+'.docx'}>
            <Brackets className="sv-br"/><div className="top"><i><Doodle kind="check"/></i><b>DOCX</b></div>
            <b>{title}</b><span>{text}</span><strong>Скачать образец</strong>
          </a>)}
      </div>
      <p className="lead">Перед подписанием согласуем условия под ваш проект.</p>
    </section>
  </>;
}

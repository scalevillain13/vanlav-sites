

export default function Marquee() {
  const words = ['Сайты под ключ','CRM-системы','ИИ-ассистенты','Telegram-боты','Автоматизация','Интеграции по API','Админ-панели','Дизайн','SEO'];
  const run = words.concat(words);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {run.map((w, i) => <span key={i}>{w}<i>✦</i></span>)}
      </div>
    </div>
  );
}

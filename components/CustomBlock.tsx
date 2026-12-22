import { Note } from './Doodle';

export default function CustomBlock() {
  return (
    <section id="custom" className="section">
      <div className="custom-box">
        <div aria-hidden="true" className="q">?</div>
        <div>
          <span className="label">Индивидуальная разработка</span>
          <h2>Не нашли подходящий вариант?</h2>
          <Note className="cb-note hide-m" rot={-6}>сделаю под ключ</Note>
          <p>Опишите, где команда теряет время. Разберём процесс и решим, что можно сделать уже в ваших сервисах и что нужно разработать.</p>
        </div>
        <a href="#contact" className="custom-btn">Обсудить проект <i>→</i></a>
      </div>
    </section>
  );
}

import { useState } from "react";

function Cover({ t, a }) {
  return (
    <div className="cv">
      <span className="ca">{a}</span>
      <span className="ct">{t}</span>
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="rw">
      <dt>{k}</dt>
      <dd>{v}</dd>
    </div>
  );
}

function Like({ n }) {
  const [c, setC] = useState(n);
  const [on, setOn] = useState(false);
  return (
    <button className={on ? "lk on" : "lk"} onClick={() => { setC(on ? c - 1 : c + 1); setOn(!on); }}>
      {on ? "Вам подобається" : "Подобається"}: {c}
    </button>
  );
}

function Book({ t, a, y, g, p, d }) {
  const [o, setO] = useState(false);
  return (
    <article className="bk">
      <Cover t={t} a={a} />
      <div className="inf">
        <h1>{t}</h1>
        <dl>
          <Row k="Автор" v={a} />
          <Row k="Рік" v={y} />
          <Row k="Жанр" v={g} />
          <Row k="Сторінок" v={p} />
        </dl>
        {o && <p className="ds">{d}</p>}
        <div className="ac">
          <button className="mr" onClick={() => setO(!o)}>
            {o ? "Сховати опис" : "Показати опис"}
          </button>
          <Like n={12} />
        </div>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <main>
      <Book
        t="Майстер і Маргарита"
        a="Михайло Булгаков"
        y={1967}
        g="Роман"
        p={480}
        d="У Москві 1930-х з'являється загадковий іноземець Воланд зі свитою. Паралельно розгортається історія Майстра, його роману про Понтія Пілата і коханої Маргарити, яка заради нього йде на угоду з потойбічними силами."
      />
    </main>
  );
}

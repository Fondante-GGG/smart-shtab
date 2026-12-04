"use client";

export default function ErrorPage({ retry }) {
  return (
    <div className="panel empty">
      <b>Не удалось загрузить расписание</b>
      <p>Проверьте, что бэкенд запущен: npm run backend</p>
      <button type="button" className="button" onClick={() => retry()}>Повторить</button>
    </div>
  );
}

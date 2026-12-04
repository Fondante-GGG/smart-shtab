"use client";

import { useState } from "react";
import Icon from "../Icon";
import LessonModal from "./LessonModal";
import MonthView from "./MonthView";
import MultiSelect from "./MultiSelect";
import TimeGrid from "./TimeGrid";
import { DEFAULT_DAY, DEFAULT_SELECTED } from "./data";
import { addDays, addMonths, dotDate, monthDays, monthTitle, parse, shortDate, weekDays, MONTHS_OF } from "./dates";

const VIEWS = [["month", "Месяц"], ["week", "Неделя"], ["day", "День"]];

export default function Schedule({ lessons: allLessons, statuses: allStatuses, groups: allGroups }) {
  const [view, setView] = useState("month");
  const [date, setDate] = useState(DEFAULT_DAY);
  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  const [statuses, setStatuses] = useState([]);
  const [groups, setGroups] = useState([]);
  const [query, setQuery] = useState("");
  const [opened, setOpened] = useState(null);

  const lessons = allLessons.filter(
    (l) =>
      (!statuses.length || statuses.includes(l.status)) &&
      (!groups.length || groups.includes(l.group)) &&
      l.teacher.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const period =
    view === "day" ? [date]
    : view === "week" ? weekDays(date)
    : monthDays(date).filter((d) => parse(d).getMonth() === parse(date).getMonth());
  const empty = !lessons.some((l) => period.includes(l.date));

  const cards = lessons.filter((l) => (view === "month" ? l.date === selected : l.listed));

  const select = (day) => {
    setSelected(day);
    setDate(day);
  };
  const shift = (n) => {
    if (view === "month") select(addMonths(date, n));
    else setDate(addDays(date, view === "week" ? n * 7 : n));
  };
  const reset = () => {
    setStatuses([]);
    setGroups([]);
    setQuery("");
    setDate(DEFAULT_DAY);
    setSelected(DEFAULT_SELECTED);
  };

  const arrow = (name, n, label) => (
    <button type="button" className="arrow" onClick={() => shift(n)} aria-label={label}>
      <Icon name={name} size={view === "month" ? 22 : 18} />
    </button>
  );
  const week = weekDays(date);
  const title = monthTitle(view === "week" ? week[0] : date);

  if (empty) {
    return (
      <>
        <h1>Моё расписание</h1>
        <div className="panel search-panel">
          <label className="search">
            <Icon name="search" size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Поиск по ФИО" autoFocus={query !== ""} />
          </label>
        </div>
        <div className="panel empty">
          <b>Занятий за выбранный период нет</b>
          <p>Выберите другой период или сбросьте фильтры.</p>
          <button type="button" className="button" onClick={reset}>Сбросить фильтры</button>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>Моё расписание</h1>
      {view === "month"
        ? <p className="subtitle month-subtitle">Выберите дату, чтобы увидеть занятия</p>
        : <p className="subtitle">Личный календарь</p>}

      <div className="toolbar">
        <div className="tabs">
          {VIEWS.map(([key, label]) => (
            <button type="button" key={key} aria-pressed={view === key} onClick={() => setView(key)}>{label}</button>
          ))}
        </div>
        <div className="filters">
          <MultiSelect label="Статус" allLabel="Все статусы" options={allStatuses} value={statuses} onChange={setStatuses} />
          <MultiSelect label="Все группы" allLabel="Все группы" options={allGroups} value={groups} onChange={setGroups} />
        </div>
      </div>

      <div className="layout">
        <section className="panel calendar">
          <div className="calendar-nav">
            {view === "month" ? (
              <>
                {arrow("left", -1, "Предыдущий месяц")}
                <h2>{title}</h2>
                {arrow("right", 1, "Следующий месяц")}
              </>
            ) : (
              <>
                <h2>{title}</h2>
                <div className="range">
                  {arrow("left", -1, "Назад")}
                  <span>
                    {view === "week"
                      ? `${shortDate(week[0])} — ${shortDate(week[6])}`
                      : `${parse(date).getDate()} ${MONTHS_OF[parse(date).getMonth()]}`}
                  </span>
                  {arrow("right", 1, "Вперёд")}
                </div>
              </>
            )}
          </div>
          {view === "month"
            ? <MonthView date={date} selected={selected} lessons={lessons} onSelect={select} onOpen={setOpened} />
            : <TimeGrid days={view === "week" ? week : [date]} lessons={lessons} onOpen={setOpened} />}
        </section>

        <aside className="cards">
          {cards.map((l) => (
            <button type="button" key={l.id} className={l.status === "Отменено" ? "card cancelled" : "card"} onClick={() => setOpened(l)}>
              <span className="card-date">{dotDate(l.date)}</span>
              <b>{view === "month" ? l.title : l.shortTitle || l.title}</b>
              <span className="card-row">
                <span>{l.start}–{l.end}</span>
                <span className="card-status">{l.status}</span>
              </span>
              <span className="card-group">{l.group.replace("Учебная группа", "Группа")}</span>
            </button>
          ))}
          {!cards.length && <p className="subtitle">На эту дату занятий нет</p>}
        </aside>
      </div>

      {opened && <LessonModal key={opened.id} lesson={opened} onClose={() => setOpened(null)} />}
    </>
  );
}

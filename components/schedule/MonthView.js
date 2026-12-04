import { WEEKDAYS, monthDays, parse } from "./dates";

export default function MonthView({ date, selected, lessons, onSelect, onOpen }) {
  const month = parse(date).getMonth();
  return (
    <div className="month">
      {WEEKDAYS.map((d) => <div key={d} className="month-head">{d}</div>)}
      {monthDays(date).map((day) => (
        <div key={day} onClick={() => onSelect(day)}
          className={["month-cell", day === selected && "selected", parse(day).getMonth() !== month && "outside"].filter(Boolean).join(" ")}>
          <button type="button" className="day-number" aria-pressed={day === selected}>{parse(day).getDate()}</button>
          {lessons.filter((l) => l.date === day).map((l) => (
            <button type="button" key={l.id} className="chip" onClick={(e) => { e.stopPropagation(); onSelect(day); onOpen(l); }}>
              {l.title}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

import { TODAY } from "./data";
import { WEEKDAYS, hours, parse, weekdayIndex } from "./dates";

const FIRST_HOUR = 8;

// Общая сетка для видов «Неделя» и «День»
export default function TimeGrid({ days, lessons, onOpen }) {
  const single = days.length === 1;
  const rowHeight = single ? 100 : 130;
  const visible = lessons.filter((l) => days.includes(l.date));
  const lastHour = Math.max(single ? 13 : 12, ...visible.map((l) => Math.floor(hours(l.start))));
  const rows = Array.from({ length: lastHour - FIRST_HOUR + 1 }, (_, i) => FIRST_HOUR + i);

  return (
    <div className={single ? "timegrid single" : "timegrid"} style={{ "--row": `${rowHeight}px`, "--days": days.length }}>
      <div className="tg-head">
        {single ? (
          <>
            <div className="tg-date">{WEEKDAYS[weekdayIndex(days[0])]}<b>{parse(days[0]).getDate()}</b></div>
            <div className="tg-allday">
              {visible.map((l) => (
                <button type="button" key={l.id} className="chip" onClick={() => onOpen(l)}>{l.title}</button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="tg-corner">Время</div>
            {days.map((d) => (
              <div key={d} className={d === TODAY ? "tg-day today" : "tg-day"}>
                {WEEKDAYS[weekdayIndex(d)]} {parse(d).getDate()}
              </div>
            ))}
          </>
        )}
      </div>

      <div className="tg-body">
        <div>{rows.map((h) => <div key={h} className="tg-hour">{h}:00</div>)}</div>
        {days.map((d) => (
          <div key={d} className="tg-column">
            {rows.map((h) => <div key={h} className="tg-slot" />)}
            {visible.filter((l) => l.date === d).map((l) => (
              <button type="button" key={l.id} className="event" onClick={() => onOpen(l)}
                style={{ top: (hours(l.start) - FIRST_HOUR) * rowHeight, height: (hours(l.end) - hours(l.start)) * rowHeight }}>
                <span className="event-time">{l.start}–{l.end}</span>
                <span className="event-title">{l.title}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";
import { longDate } from "./dates";

export default function LessonModal({ lesson, onClose }) {
  const [showHistory, setShowHistory] = useState(false);
  const ref = useRef(null);

  // <dialog> сам удерживает фокус и закрывается по Esc
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  const field = (label, value) => (
    <div className="field">
      <span>{label}</span>
      <b>{value || "—"}</b>
    </div>
  );
  const { history } = lesson;

  return (
    <dialog ref={ref} className="modal" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="modal-body">
        <div className="modal-head">
          <h2>{showHistory ? "Изменение расписания" : "Подробности занятия"}</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Закрыть окно"><Icon name="close" size={18} /></button>
        </div>
        <h3>{lesson.title}</h3>

        {showHistory ? (
          <>
            <div className="fields">
              <div className="was field"><span>Было</span><b>{history.before}</b></div>
              <div className="was field"><span>Стало</span><b>{history.after}</b></div>
            </div>
            <div className="fields one">{field("Основание", history.reason)}</div>
            <div className="fields">
              {field("Изменил", history.author)}
              {field("Дата изменения", history.changedAt)}
            </div>
          </>
        ) : (
          <>
            <div className="fields">
              {field("Дисциплина", lesson.discipline)}
              {field("Учебная группа", lesson.group)}
              {field("Дата", longDate(lesson.date))}
              {field("Время", `${lesson.start}–${lesson.end}`)}
              {field("Преподаватель", lesson.teacher)}
              {field("Место", lesson.place)}
              {field("Статус", lesson.detailStatus || lesson.status)}
              {field("Источник", lesson.source)}
            </div>
            <div className="notice">
              <b>Только просмотр</b>
              <p>Создание, перенос и отмену занятий выполняет начальник БП.</p>
            </div>
          </>
        )}

        <div className="modal-actions">
          {!showHistory && history && (
            <button type="button" className="button" onClick={() => setShowHistory(true)}>История изменений</button>
          )}
          <button type="button" className="button" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </dialog>
  );
}

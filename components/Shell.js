"use client";

import { useState } from "react";
import Icon from "./Icon";

const MENU = [
  ["grid", "Рабочая панель"],
  ["calendar", "Моё расписание", true],
  ["users", "Дисциплины"],
  ["chart", "Учебные группы"],
  ["clipboard", "Тесты"],
  ["gear", "Учебные материалы"],
  ["chart", "Журнал и посещаемость"],
];

export default function Shell({ children }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`shell${collapsed ? " collapsed" : ""}`}>
      <aside className="sidebar">
        <div className="brand">
          <img src="/logo.png" alt="" width={39} height={47} />
          <span>Smart Штаб</span>
        </div>
        <nav>
          <div className="nav-title">Обучение</div>
          {MENU.map(([icon, label, active]) => (
            <a key={label} href="#" title={label} className={active ? "nav-item active" : "nav-item"}
              aria-current={active ? "page" : undefined} onClick={(e) => e.preventDefault()}>
              <Icon name={icon} />
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <button type="button" className="collapse" onClick={() => setCollapsed(!collapsed)}
          aria-label={collapsed ? "Развернуть панель" : "Свернуть панель"}>
          <Icon name={collapsed ? "right" : "collapse"} size={18} />
          <span>Свернуть панель</span>
        </button>
      </aside>

      <div className="workspace">
        <header className="header">
          <div>Подразделение: 1-й батальон</div>
          <div className="header-right">
            <button type="button" className="lang">
              <Icon name="globe" size={15} /> РУС <Icon name="down" size={13} />
            </button>
            <button type="button" className="bell" aria-label="Уведомления"><Icon name="bell" /></button>
            <div className="avatar">ИА</div>
            <div className="user">
              <b>Иванов А.А.</b>
              <span>Преподаватель</span>
            </div>
            <Icon name="down" size={16} className="user-arrow" />
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}

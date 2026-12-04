"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "../Icon";

// Пустой список value означает «все»
export default function MultiSelect({ label, allLabel, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (option) =>
    onChange(value.includes(option) ? value.filter((v) => v !== option) : [...value, option]);

  const option = (text, checked, onSelect) => (
    <label key={text} className="option">
      <input type="checkbox" checked={checked} onChange={onSelect} />
      <span className="box">{checked && <Icon name="check" size={13} />}</span>
      {text}
    </label>
  );

  return (
    <div className="select" ref={ref}>
      <button type="button" className={open ? "select-button open" : "select-button"} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{value.length === 0 ? label : value.length === 1 ? value[0] : `Выбрано: ${value.length}`}</span>
        <Icon name={open ? "up" : "down"} size={16} />
      </button>
      {open && (
        <div className="dropdown">
          {option(allLabel, value.length === 0, () => onChange([]))}
          {options.map((o) => option(o, value.includes(o), () => toggle(o)))}
        </div>
      )}
    </div>
  );
}

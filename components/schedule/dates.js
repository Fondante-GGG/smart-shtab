export const MONTHS = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
export const MONTHS_OF = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const MONTHS_SHORT = ["янв.", "февр.", "мар.", "апр.", "мая", "июн.", "июл.", "авг.", "сент.", "окт.", "нояб.", "дек."];
export const WEEKDAYS = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];

export const parse = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const toISO = (date) =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
export const addDays = (iso, n) => {
  const date = parse(iso);
  date.setDate(date.getDate() + n);
  return toISO(date);
};
export const addMonths = (iso, n) => {
  const date = parse(iso);
  return toISO(new Date(date.getFullYear(), date.getMonth() + n, 1));
};
export const weekdayIndex = (iso) => (parse(iso).getDay() + 6) % 7;
export const weekDays = (iso) => {
  const monday = addDays(iso, -weekdayIndex(iso));
  return Array.from({ length: 7 }, (_, i) => addDays(monday, i));
};
export const monthDays = (iso) => {
  const date = parse(iso);
  const first = toISO(new Date(date.getFullYear(), date.getMonth(), 1));
  const length = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const offset = weekdayIndex(first);
  const cells = Math.ceil((offset + length) / 7) * 7;
  return Array.from({ length: cells }, (_, i) => addDays(first, i - offset));
};
export const monthTitle = (iso) => `${MONTHS[parse(iso).getMonth()]}, ${parse(iso).getFullYear()}`;
export const shortDate = (iso) => `${parse(iso).getDate()} ${MONTHS_SHORT[parse(iso).getMonth()]}`;
export const longDate = (iso) => `${parse(iso).getDate()} ${MONTHS_OF[parse(iso).getMonth()]} ${parse(iso).getFullYear()}`;
export const dotDate = (iso) => iso.split("-").reverse().join(".");
export const hours = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h + m / 60;
};

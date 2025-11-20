import { useCallback, useState } from "react";
import DatePicker from "react-datepicker";
import { sv } from "date-fns/locale";

const sanitize = (string) => {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#x27;",
    "/": "&#x2F;",
  };
  const reg = /[&<>"'/]/gi;
  return string.replace(reg, (match) => map[match]);
};

const hasValidMin = (value, min) => value.length >= min;

export function Input({
  onSubmit,
  placeholder,
  label,
  defaultValue,
  onBlur,
  withDate = false,   // ny prop
}) {
  const [date, setDate] = useState(null);

  const handleBlur = useCallback(() => {
    if (onBlur) onBlur();
  }, [onBlur]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        const value = e.target.value.trim();

        if (!hasValidMin(value, 2)) return;

        const sanitized = sanitize(value);

        if (withDate) {
          onSubmit({
            title: sanitized,
            // spara som ISO sträng, funkar bra ihop med new Date(...)
            deadline: date ? date.toISOString() : null,
          });
        } else {
          onSubmit(sanitized);
        }

        e.target.value = "";
      }
    },
    [onSubmit, withDate, date]
  );

  return (
    <div className="input-container">
      <input
        className="new-todo"
        id="todo-input"
        type="text"
        data-testid="text-input"
        autoFocus
        placeholder={placeholder}
        defaultValue={defaultValue}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      <div className="date-row">
        {withDate && (
          <DatePicker
            selected={date}
            onChange={setDate}
            placeholderText="Pick date"
            dateFormat="yyyy-MM-dd"
            customInput={
              <input data-testid="date-input" className="date-input" />
            }
            locale={sv}
            isClearable
            className="date-input"
            todayButton="Idag"
          />
        )}
      </div>
      <label className="visually-hidden" htmlFor="todo-input">
        {label}
      </label>
    </div>
  );
}

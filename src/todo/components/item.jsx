import { memo, useState, useCallback } from "react";
import classnames from "classnames";

import { Input } from "./input";
import { isOverdue } from "../utils/date";

import { TOGGLE_ITEM, REMOVE_ITEM, UPDATE_ITEM } from "../constants";

export const Item = memo(function Item({ todo, dispatch, index }) {
  const [isWritable, setIsWritable] = useState(false);
  const { title, completed, id } = todo;
  const overdue = isOverdue(todo);

  const toggleItem = useCallback(
    () => dispatch({ type: TOGGLE_ITEM, payload: { id } }),
    [dispatch]
  );
  const removeItem = useCallback(
    () => dispatch({ type: REMOVE_ITEM, payload: { id } }),
    [dispatch]
  );
  const updateItem = useCallback(
    (id, title) => dispatch({ type: UPDATE_ITEM, payload: { id, title } }),
    [dispatch]
  );

  const checkboxId = `todo-toggle-${id}`; // lägg till detta

  const handleDoubleClick = useCallback(() => {
    setIsWritable(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsWritable(false);
  }, []);

  const handleUpdate = useCallback(
    (title) => {
      if (title.length === 0) removeItem(id);
      else updateItem(id, title);

      setIsWritable(false);
    },
    [id, removeItem, updateItem]
  );

    return (
    <li
      className={classnames({
        completed: completed,
        overdue: overdue,
      })}
      data-testid="todo-item"
      data-id={id}
    >
      <div className="view">
        {isWritable ? (
          <Input
            onSubmit={handleUpdate}
            label="Edit Todo Input"
            defaultValue={title}
            onBlur={handleBlur}
          />
        ) : (
          <>
            <input
              id={checkboxId}                     // 🔹 koppla id
              className="toggle"
              type="checkbox"
              data-testid="todo-item-toggle"
              checked={completed}
              onChange={toggleItem}
            />
            <label
              htmlFor={checkboxId}               // 🔹 koppla label → input
              data-testid="todo-item-label"
              onDoubleClick={handleDoubleClick}
              className="title"
            >
              {title}
            </label>

            {todo.deadline && (
              <span className="deadline">
                {new Date(todo.deadline).toLocaleDateString("sv-SE")}
              </span>
            )}

            {overdue && !completed && (
              <span className="badge" aria-label="försenad">
                Overdue
              </span>
            )}

            <button
              className="destroy"
              data-testid="todo-item-button"
              onClick={removeItem}
            />
          </>
        )}
      </div>
    </li>
  );
});
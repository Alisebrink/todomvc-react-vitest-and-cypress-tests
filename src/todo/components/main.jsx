import { useMemo, useCallback, useState } from "react";
import { useLocation } from "react-router-dom";

import { Item } from "./item";
import classnames from "classnames";

import { TOGGLE_ALL } from "../constants";

export function Main({ todos, dispatch }) {
  const { pathname: route } = useLocation();
  const [sortKey, setSortKey] = useState("none");

  const visibleTodos = useMemo(
    () =>
      todos.filter((todo) => {
        if (route === "/active") return !todo.completed;

        if (route === "/completed") return todo.completed;

        return true;
      }),
    [todos, route]
  );

  const toggleAll = useCallback(
    (e) =>
      dispatch({ type: TOGGLE_ALL, payload: { completed: e.target.checked } }),
    [dispatch]
  );

  const sortedTodos = useMemo(() => {
  const list = [...visibleTodos]; // kopia, sort muterar
  if (sortKey === "deadlineAsc") {
    list.sort((a, b) => {
      const da = a.deadline ? new Date(a.deadline).getTime() : Number.POSITIVE_INFINITY;
      const db = b.deadline ? new Date(b.deadline).getTime() : Number.POSITIVE_INFINITY;
      return da - db;
    });
  }
  if (sortKey === "nameAsc") {
    list.sort((a, b) => a.title.localeCompare(b.title, "sv"));
  }
  return list;
}, [visibleTodos, sortKey]);

  return (
    <main className="main" data-testid="main">
      {visibleTodos.length > 0 ? (
        <div className="toggle-all-container">
          <input
            className="toggle-all"
            type="checkbox"
            id="toggle-all"
            data-testid="toggle-all"
            checked={visibleTodos.every((todo) => todo.completed)}
            onChange={toggleAll}
          />
          <label className="toggle-all-label" htmlFor="toggle-all">
            Toggle All Input
          </label>
        </div>
      ) : null}
      <select
        data-testid="sort-select"
        value={sortKey}
        onChange={(e) => setSortKey(e.target.value)}
      >
        <option value="none">No sorting</option>
        <option value="deadlineAsc">Sort on deadline</option>
        <option value="nameAsc">Sort on name</option>
      </select>
      <ul className={classnames("todo-list")} data-testid="todo-list">
        {sortedTodos.map((todo, index) => (
          <Item todo={todo} key={todo.id} dispatch={dispatch} index={index} />
        ))}
      </ul>
    </main>
  );
}

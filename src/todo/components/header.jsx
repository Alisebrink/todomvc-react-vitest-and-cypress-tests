import { useCallback } from "react";
import { Input } from "./input";
import { ADD_ITEM } from "../constants";

export function Header({ dispatch }) {
  const addItem = useCallback(
    ({ title, deadline }) =>
      dispatch({ type: ADD_ITEM, payload: { title, deadline } }),
    [dispatch]
  );

  return (
    <header className="header" data-testid="header">
      <h1>My todos</h1>
      <span className="input-todo">
        <Input
          onSubmit={addItem}
          label="New Todo Input"
          placeholder="Add todo"
          withDate={true}   // viktigt
        />
      </span>
    </header>
  );
}

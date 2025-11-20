import { useReducer, useEffect } from "react";
import { Header } from "./components/header";
import { Main } from "./components/main";
import { Footer } from "./components/footer";
import { todoReducer, initialTodos } from "./reducer";
import "./app.css";
import "react-datepicker/dist/react-datepicker.css";

export function App() {
  const [todos, dispatch] = useReducer(
  todoReducer,
  null,
  () => JSON.parse(localStorage.getItem("todos") || "null") ?? initialTodos
);

// spara vid ändring
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  return (
    <>
      <Header dispatch={dispatch} />
      <Main todos={todos} dispatch={dispatch} />
      <Footer todos={todos} dispatch={dispatch} />
    </>
  );
}
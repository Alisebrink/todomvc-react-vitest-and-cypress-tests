import {
  ADD_ITEM,
  UPDATE_ITEM,
  REMOVE_ITEM,
  TOGGLE_ITEM,
  REMOVE_ALL_ITEMS,
  TOGGLE_ALL,
  REMOVE_COMPLETED_ITEMS
} from "./constants";

let urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";

function nanoid(size = 21) {
  let id = "";
  let i = size;
  while (i--) {
    id += urlAlphabet[(Math.random() * 64) | 0];
  }
  return id;
}

// Hjälpfunktion för att skapa ISO-datum X dagar från nu
const isoDaysFromNow = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(23, 59, 59, 999);
  return d.toISOString();
};

// Starttodos (en klar, en ofärdig/overdue)
export const initialTodos = [
  { id: nanoid(), title: "Finished todo", completed: true, deadline: isoDaysFromNow(2) },
  { id: nanoid(), title: "Unfinished todo", completed: false, deadline: isoDaysFromNow(-3) }
];

export const todoReducer = (state, action) => {
  switch (action.type) {
    case ADD_ITEM: {
      const { title, deadline = null } = action.payload;
      return state.concat({
        id: nanoid(),
        title,
        completed: false,
        deadline
      });
    }

    case UPDATE_ITEM: {
      const { id, title, deadline } = action.payload;
      return state.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              ...(title !== undefined ? { title } : {}),
              ...(deadline !== undefined ? { deadline } : {})
            }
          : todo
      );
    }

    case REMOVE_ITEM:
      return state.filter((todo) => todo.id !== action.payload.id);

    case TOGGLE_ITEM:
      return state.map((todo) =>
        todo.id === action.payload.id ? { ...todo, completed: !todo.completed } : todo
      );

    case REMOVE_ALL_ITEMS:
      return [];

    case TOGGLE_ALL:
      return state.map((todo) =>
        todo.completed !== action.payload.completed
          ? { ...todo, completed: action.payload.completed }
          : todo
      );

    case REMOVE_COMPLETED_ITEMS:
      return state.filter((todo) => !todo.completed);

    default:
      throw Error(`Unknown action: ${action.type}`);
  }
};

export async function getTodos() {
  const res = await fetch("/api/todos");
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

export async function createTodo({ title, deadline = null }) {
  const res = await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, deadline })
  });
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

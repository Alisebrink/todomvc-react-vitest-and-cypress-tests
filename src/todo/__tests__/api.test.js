import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getTodos, createTodo } from "../api";

beforeEach(() => {
  global.fetch = vi.fn(); // ersätt nätverket
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe("Mockad databas via fetch", () => {
  it("getTodos returnerar fejkade rader", async () => {
    const fake = [
      { id: 1, title: "Finished todo", completed: true,  deadline: "2025-11-20T23:59:59.999Z" },
      { id: 2, title: "Unfinished todo", completed: false, deadline: "2025-11-05T23:59:59.999Z" }
    ];
    fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(fake) });

    const data = await getTodos();
    expect(data).toEqual(fake);
    expect(fetch).toHaveBeenCalledWith("/api/todos");
  });

  it("createTodo skickar payload och får ny rad", async () => {
    const input = { title: "New todo", deadline: "2025-12-31T23:59:59.999Z" };
    const created = { id: 3, completed: false, ...input };

    fetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(created) });

    const res = await createTodo(input);
    expect(fetch).toHaveBeenCalledWith(
      "/api/todos",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input)
      })
    );
    expect(res).toEqual(created);
  });
});

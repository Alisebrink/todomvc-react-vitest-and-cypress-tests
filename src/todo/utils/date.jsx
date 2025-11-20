// Gör yyyy-mm-dd -> ISO vid dagens slut i lokal tid
export function endOfLocalDayIso(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 23, 59, 59, 999).toISOString();
}

// En todo är sen om den har deadline i dåtid och inte är klar
export function isOverdue(todo, now = new Date()) {
  if (!todo?.deadline) return false;
  if (todo?.completed) return false;
  return new Date(todo.deadline) < now;
}

export function endOfLocalDayIsoFromDate(d) {
  if (!d) return null;
  const end = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
  return end.toISOString();
}


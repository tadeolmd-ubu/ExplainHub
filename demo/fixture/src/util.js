const tasks = [];
const priorities = new Set(["alta", "media", "baja"]);

export function createTask(title, priority = "media") {
  const cleanTitle = normalizeTitle(title);
  if (!priorities.has(priority)) {
    throw new Error(`Prioridad inválida: ${priority}`);
  }

  const task = {
    id: tasks.length + 1,
    title: cleanTitle,
    priority,
    done: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);
  return task;
}

export function listTasks() {
  return [...tasks];
}

export function summarize() {
  const byPriority = { alta: 0, media: 0, baja: 0 };
  for (const task of tasks) {
    byPriority[task.priority] += 1;
  }
  return { total: tasks.length, byPriority };
}

function normalizeTitle(title) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new Error("El título es obligatorio");
  }
  return title.trim().slice(0, 120);
}

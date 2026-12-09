import express from "express";
import { createTask, listTasks, summarize } from "./util.js";

const app = express();
app.use(express.json());

app.get("/tasks", (req, res) => {
  res.json(listTasks());
});

app.post("/tasks", (req, res) => {
  const { title, priority } = req.body ?? {};
  try {
    const task = createTask(title, priority);
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/summary", (req, res) => {
  res.json(summarize());
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Task Board escuchando en http://localhost:${port}`);
});

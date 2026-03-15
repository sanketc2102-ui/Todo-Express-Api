const express = require("express");

let todos = [
  {
    id: 1,
    description: "buy food",
  },
];

const port = 8000;
const app = express();

app.use(express.json());

app.get("/todo", (req, res) => {
  return res.status(200).json(todos);
});

app.post("/todo", (req, res) => {
  const { id, description } = req.body;

  const todoToAdd = { id, description };
  todos.push(todoToAdd);

  return res.status(200).json({ msg: "todo  is sucess fully added" });
});

app.delete("/todo/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const indexOfDleteTodo = todos.findIndex((todo) => todo.id === parseInt(id));

  console.log(indexOfDleteTodo);

  todos.splice(indexOfDleteTodo, 1);

  return res.status(200).json(todos);
});

app.put("/todo/:id", (req, res) => {
  const { id, description } = req.body;

  const todoToUpdate = todos.find((t) => t.id === parseInt(id));
  console.log(todoToUpdate);

  if (!todoToUpdate) return res.status(404).json({ msg: "todo is not there" });

  todoToUpdate.description = description;

  return res.status(200).json({ msg: "route is under development" });
});

app.listen(port, () =>
  console.log(`express server is running on port ${port}`),
);

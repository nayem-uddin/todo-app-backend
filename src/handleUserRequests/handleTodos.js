const { Router } = require("express");
const {
  getTodos,
  addNewTodo,
  updateTodo,
  deleteTodo,
  getTodoById,
} = require("../handleDB/todoQueries");

const todosRouter = Router();

todosRouter.put("/", async (req, res, next) => {
  try {
    const todo = req.body;
    await updateTodo(todo);
    res.status(200).send({ message: "Todo updated successfully." });
  } catch (error) {
    next(error);
  }
});

todosRouter.get("/todo/:id", async (req, res, next) => {
  try {
    const todo = await getTodoById(req.params.id);
    res.status(200).send({ ...todo });
  } catch (error) {
    next(error);
  }
});

todosRouter.get("/:userId", async (req, res, next) => {
  try {
    const { userId } = req.params;
    const todos = await getTodos(userId);
    res.status(200).send({ todos });
  } catch (error) {
    next(error);
  }
});

todosRouter.post("/:userId", async (req, res, next) => {
  try {
    const { userId } = req.params;
    const todo = req.body;
    await addNewTodo(userId, todo);
    res.status(201).send({ message: "Todo created successfully." });
  } catch (error) {
    next(error);
  }
});

todosRouter.delete("/:id", async (req, res, next) => {
  try {
    await deleteTodo(req.params.id);
    res.status(200).send({ message: "Todo deleted successfully." });
  } catch (error) {
    next(error);
  }
});

module.exports = { todosRouter };

const { Todo } = require("./models");

/**
 *
 * @param {string | number} id
 */
async function getTodoById(id) {
  const todo = await Todo.findByPk(id);
  return todo.get({ plain: true });
}

/**
 *
 * @param {string | number} UserId
 */
async function getTodos(UserId) {
  const todos = await Todo.findAll({ where: { UserId } });
  return todos;
}

/**
 *
 * @param {string | number} UserId
 * @param {object} todo
 */

async function addNewTodo(UserId, todo) {
  await Todo.create({ ...todo, UserId });
}

/**
 *
 * @param {object} todo
 */
async function updateTodo(todo) {
  await Todo.upsert(todo);
}

/**
 *
 * @param {string | number} id
 */
async function deleteTodo(id) {
  await Todo.destroy({ where: { id } });
}

module.exports = { getTodos, addNewTodo, updateTodo, deleteTodo, getTodoById };

const { DataTypes, DATE } = require("sequelize");
const { connectionPool } = require("./connectDB");

const User = connectionPool.define(
  "User",
  {
    firstName: {
      type: DataTypes.STRING,
    },
    lastName: {
      type: DataTypes.STRING,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
    },
  },
  {
    timestamps: false,
  }
);

const Todo = connectionPool.define(
  "Todo",
  {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
    },
    priority: {
      type: DataTypes.ENUM,
      values: ["Important", "Usual", "Optional"],
      allowNull: false,
    },
    remarks: {
      type: DataTypes.STRING,
    },
    status: {
      type: DataTypes.ENUM,
      values: ["To-do", "Ongoing", "Done"],
      allowNull: false,
    },
  },
  {
    timestamps: false,
  }
);

User.hasMany(Todo);
Todo.hasOne(User);

module.exports = { User, Todo };

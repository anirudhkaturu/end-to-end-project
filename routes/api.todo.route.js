import { Router } from "express";
import { getAllTodos, getTodoById, postTodo, putTodo } from "../controllers/todo.controllers.js";

const router = new Router();

router.get("/", getAllTodos);
router.get("/:item", getTodoById);
router.post("/", postTodo);
router.put("/:item", putTodo);

export default router;

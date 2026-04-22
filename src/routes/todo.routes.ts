import { createTodo, getTodos } from "@/controller/todo.controller.js";
import express from "express";
const router = express.Router();

router.post("/create", createTodo)
router.get("/list", getTodos)

export default router;
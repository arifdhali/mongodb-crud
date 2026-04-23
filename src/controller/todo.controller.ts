import { Todo } from "@/models/todo.schema.js";
import type { NextFunction, Request, Response } from "express";

export const createTodo = async (req: Request, res: Response, next: NextFunction) => {
    const { title, description, duration, userID } = req.body;

    if (!title || !description || !duration || !userID) {
        return res.status(400).json({ error: "Title, description, duration, and userID are required" });
    }
    const durationNumber = duration * 60 * 60 * 1000;
    try {
        const todo = await Todo.create({ title, description, duration: durationNumber, userID: userID });
        res.status(201).json({ message: "Todo created successfully", todo });
    } catch (err) {
        next(err)
    }
}

export const getTodos = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let todos = await Todo.find().populate("userID", "name email").select('-__v -createdAt -updatedAt').sort({ "createdAt": -1 });
        res.status(200).json({ message: "Todos retrieved successfully", todos });
    } catch (err) {
        next(err)
    }
}
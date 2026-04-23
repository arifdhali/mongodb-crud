import connectDB from "@/db.js"
import express, { type NextFunction, type Request, type Response } from "express";
const app = express();
import todoRoutes from "@/routes/todo.routes.js";
import { User } from "./models/user.schema.js";

app.use(express.json())
app.use(express.urlencoded({ extended: true }));

app.use("/api/todo", todoRoutes)
app.post("/api/user/create", async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ error: "Name, email, and password are required" });
    }
    try {
        const user = await User.create({ name, email, password });
        res.status(201).json({ message: "User created successfully", user });
    } catch (err) {
        next(err)
    }
})


connectDB();

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
    error(res, [], err.message || "Internal Server Error", err.statusCode || 500);
})
function error(res: Response, errors: any[] = [], message: string = "error", statusCode: number = 500) {
    res.status(statusCode).json({
        message,
        errors
    })
}
app.listen(4001, (err) => {
    if (err) {
        console.error("Error starting the server:", err);
    } else {
        console.log("Server is running on port http://localhost:4001");
    }
})


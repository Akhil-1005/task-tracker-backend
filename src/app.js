import express from "express";
import userRoutes from "./routes/user.routes.js";
import taskRoutes from "./routes/task.routes.js";
import { ExceptionHandler } from "./middleware/ExceptionHandler.js";
import cors from "cors";

const app = express();

// 1️⃣ Enable CORS globally BEFORE routes

app.use(cors());

// 2️⃣ Parse JSON body
app.use(express.json());

// 3️⃣ Routes
app.use("/users", userRoutes);
app.use("/tasks", taskRoutes);

// 4️⃣ Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

// 5️⃣ Error handling middleware (last)
app.use(ExceptionHandler);

export default app;

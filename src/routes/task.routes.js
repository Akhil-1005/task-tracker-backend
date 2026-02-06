import express from "express";
import { TaskController } from "../controller/task.controller.js"

const router = express.Router();

router.post("/", TaskController.createTask);
router.get("/get-tasks", TaskController.getTasks);
router.get("/get-task/:id", TaskController.getTaskById);
router.put("/update/:id", TaskController.updateTask);
router.delete("/delete/:id", TaskController.deleteTask);

export default router;


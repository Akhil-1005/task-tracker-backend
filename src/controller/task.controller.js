import { TaskService } from "../services/task.service.js"

export const TaskController = {
  createTask: async (req, res, next) => {
    try {
      const task = await TaskService.createTask(req.body);
      res.status(201).json(task);
    } catch (error) {
      next(error);
    }
  },
  getTasks: async (req, res, next) => {
    try {
      const tasks = await TaskService.getTasks(req.query);
      res.status(200).json(tasks);
    } catch (error) {
      next(error);
    }
  },

  getTaskById: async (req, res, next) => {
    try {
      const task = await TaskService.getTaskById(req.params.id);
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  },
  updateTask: async (req, res, next) => {
    try {
      const task = await TaskService.updateTask(req.params.id, req.body);
      res.status(200).json(task);
    } catch (error) {
      next(error);
    }
  },

  deleteTask: async (req, res, next) => {
    try {
      const task = await TaskService.deleteTask(req.params.id);
      res.status(200).json(task)
    } catch (error) {
      next(error)
    }
  }
}

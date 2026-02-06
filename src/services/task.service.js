import { TaskRepository } from "../repositories/task.repository.js";
import { UserRepository } from "../repositories//users.repository.js";
import { TaskStatus, TaskPriority } from "@prisma/client";
import { NotFoundException } from "../common/exceptions/NotFoundException.js";

export const TaskService = {
  createTask: async (data) => {
    const { title, description, assignedToId, priority } = data;

    if (assignedToId) {
      const user = await UserRepository.findById(assignedToId);
      if (!user) {
        throw new NotFoundException("Assigned user not found");
      }
    }


    return TaskRepository.create({
      title,
      description,
      assignedToId,
      status: TaskStatus.PENDING,
      priority: priority || TaskPriority.MEDIUM,
    });
  },
  getTasks: async (query) => {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const offset = (page - 1) * limit;
    const userId = Number(query.userId);

    if (!userId) {
      throw new NotFoundException("User ID is required");
    }

    return TaskRepository.findAll({
      limit,
      offset,
      page,
      userId,
    });
  },
  getTaskById: async (id) => {
    const task = await TaskRepository.findById(id);
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    return task;
  },
  updateTask: async (id, data) => {
    const task = await TaskRepository.findById(id);
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    return TaskRepository.update(id, data);
  },
  deleteTask: async (id) => {
    const task = await TaskRepository.findById(id);
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    return TaskRepository.delete(id);
  }

}

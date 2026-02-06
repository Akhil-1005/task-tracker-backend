import { UserService } from "../services/users.service.js";

export const UserController = {
  createUser: async (req, res, next) => {
    try {

      const user = await UserService.createUser(req.body);
      res.status(201).json(user);
    } catch (err) {
      next(err)
    }
  },
  getAllUsers: async (req, res, next) => {
    try {

      console.log("req", req.query);
      const users = await UserService.getAllUsers(req.query);
      res.status(200).json(users);
    } catch (err) {
      next(err); 
    }
  },
  loginUser: async (req, res, next) => {
    try {
      const user = await UserService.loginUser(req.query);
      res.status(200).json(user);
    } catch (err) {
      next(err)
    }
  }

}

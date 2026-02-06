import express from "express";
import { UserController } from "../controller/users.controller.js";


const router = express.Router();

// POST /users
router.post("/", UserController.createUser);
router.get("/get-users",UserController.getAllUsers);
router.get("/login",UserController.loginUser);

export default router;

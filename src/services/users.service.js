
import { ConflictException } from "../common/exceptions/ConflictException.js";
import { UserRepository } from "../repositories/users.repository.js";
import { comparePassword, hashPassword } from "../utils/password.util.js";

export const UserService = {
  createUser: async (userData) => {

    const existingUser = await UserRepository.findByEmail(userData.email);
    if (existingUser) {
      throw new ConflictException("Email already exists.");
    }
     userData.password='user@123'
     const hashedPassword = await hashPassword(userData.password);
    return UserRepository.create({
      ...userData,
      password: hashedPassword,
    });


  },
  getAllUsers: async (req) => {
    const safePage = Math.min(Number(req.page) || 1, 100);
    const safeLimit = Math.min(Number(req.limit) || 10, 100);
    const offset = (safePage - 1) * safeLimit;
    return UserRepository.findAll({
      offset,
      limit: safeLimit,
      page: safePage,
    });
  },
  loginUser:async (userData) => {
    const existingUser = await UserRepository.findByEmail(userData.email);
    console.log("existing user",existingUser);
   
    if (!existingUser) {
      throw new NotFoundException("User not found");
    }
    const isPasswordValid = await comparePassword(userData.password, existingUser.password);
    if(!isPasswordValid){
      throw new NotFoundException("Invalid password");
    }
    return existingUser;
  },
  getUserById: async (id) => {
    return UserRepository.findById(id);
  },
  updateUser: async (id, data) => {
    return UserRepository.update(id, data);
  },

  deleteUser: async (id) => {
    return UserRepository.delete(id);
  },
};

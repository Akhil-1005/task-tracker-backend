// src/utils/password.util.js
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10; // balance between security & performance

export const hashPassword = async (plainPassword) => {
  return bcrypt.hash(plainPassword, SALT_ROUNDS);
};

export const comparePassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(plainPassword, hashedPassword);
};

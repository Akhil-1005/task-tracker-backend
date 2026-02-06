import { DomainException } from "../common/exceptions/DomainException.js";

export const ExceptionHandler = (err, req, res, next) => {
  console.error(err); // centralized logging

  if (err instanceof DomainException) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  // Unknown / system errors
  return res.status(500).json({
    message: "Internal Server Error",
  });
};

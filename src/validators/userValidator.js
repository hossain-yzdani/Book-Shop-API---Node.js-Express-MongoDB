import { body, param } from "express-validator";

const phoneRegex = /^09[0-9]{9}$/;

const passwordRegex = /^.{6,}$/;

export const validateRegister = [
  body("firstName")
    .notEmpty()
    .withMessage("First name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters")
    .trim()
    .escape(),

  body("lastName")
    .notEmpty()
    .withMessage("Last name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters")
    .trim()
    .escape(),

  body("phone")
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(phoneRegex)
    .withMessage("Phone number must be a valid Iranian number (09xxxxxxxxx)")
    .trim(),

  body("password")
    .notEmpty()
    .withMessage("Password is required")
    .matches(passwordRegex)
    .withMessage("Password must be at least 6 characters")
    .trim(),

  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage('Role must be either "user" or "admin"'),

  body("address")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Address cannot exceed 500 characters")
    .trim()
    .escape(),
];

export const validateLogin = [
  body("phone")
    .notEmpty()
    .withMessage("Phone number is required")
    .matches(phoneRegex)
    .withMessage("Phone number must be a valid Iranian number (09xxxxxxxxx)")
    .trim(),

  body("password").notEmpty().withMessage("Password is required").trim(),
];

export const validateUpdateUser = [
  param("id").isMongoId().withMessage("Invalid user ID"),

  body("firstName")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters")
    .trim()
    .escape(),

  body("lastName")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters")
    .trim()
    .escape(),

  body("phone")
    .optional()
    .matches(phoneRegex)
    .withMessage("Phone number must be a valid Iranian number (09xxxxxxxxx)")
    .trim(),

  body("password")
    .optional()
    .matches(passwordRegex)
    .withMessage("Password must be at least 6 characters")
    .trim(),

  body("role")
    .optional()
    .isIn(["user", "admin"])
    .withMessage('Role must be either "user" or "admin"'),

  body("address")
    .optional()
    .isLength({ max: 500 })
    .withMessage("Address cannot exceed 500 characters")
    .trim()
    .escape(),
];

export const validateUserId = [
  param("id").isMongoId().withMessage("Invalid user ID"),
];

export const validateChangePassword = [
  param("id").isMongoId().withMessage("Invalid user ID"),

  body("currentPassword")
    .notEmpty()
    .withMessage("Current password is required")
    .trim(),

  body("newPassword")
    .notEmpty()
    .withMessage("New password is required")
    .matches(passwordRegex)
    .withMessage("New password must be at least 6 characters")
    .trim(),
];

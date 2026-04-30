import { body, param } from "express-validator";

const persianNameRegex = /^[\u0600-\u06FF\s]+$/;

export const validateCreateAuthor = [
  body("firstName")
    .notEmpty()
    .withMessage("First name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters")
    .matches(persianNameRegex)
    .withMessage("First name must contain only Persian letters")
    .trim()
    .escape(),

  body("lastName")
    .notEmpty()
    .withMessage("Last name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters")
    .matches(persianNameRegex)
    .withMessage("Last name must contain only Persian letters")
    .trim()
    .escape(),

  body("description")
    .notEmpty()
    .withMessage("Description is required")
    .isLength({ min: 10, max: 1000 })
    .withMessage("Description must be between 10 and 1000 characters")
    .trim(),

  body("avatar")
    .optional()
    .isURL()
    .withMessage("Avatar URL must be valid")
    .trim(),
];

export const validateUpdateAuthor = [
  param("id").isMongoId().withMessage("Invalid author ID"),

  body("firstName")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters")
    .matches(persianNameRegex)
    .withMessage("First name must contain only Persian letters")
    .trim()
    .escape(),

  body("lastName")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters")
    .matches(persianNameRegex)
    .withMessage("Last name must contain only Persian letters")
    .trim()
    .escape(),

  body("description")
    .optional()
    .isLength({ min: 10, max: 1000 })
    .withMessage("Description must be between 10 and 1000 characters")
    .trim(),

  body("avatar")
    .optional()
    .isURL()
    .withMessage("Avatar URL must be valid")
    .trim(),
];

export const validateAuthorId = [
  param("id").isMongoId().withMessage("Invalid author ID"),
];
import { body, param } from "express-validator";

const persianNameRegex = /^[\u0600-\u06FF\s]+$/;

const validCategories = [
  "Literature",
  "Science",
  "History",
  "Children",
  "Novel",
  "Engineering",
  "Business",
  "Other",
];

const validStatuses = ["available", "out_of_stock", "preorder", "coming_soon"];

const validLanguages = ["persian", "english", "arabic", "other"];

export const validateCreateBook = [
  body("title")
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ min: 3, max: 200 })
    .withMessage("Title must be between 3 and 200 characters")
    .trim()
    .escape(),

  body("author")
    .notEmpty()
    .withMessage("Author ID is required")
    .isMongoId()
    .withMessage("Invalid author ID"),

  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number")
    .toFloat(),

  body("discount")
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage("Discount must be between 0 and 100 percent")
    .toFloat(),

  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a positive integer")
    .toInt(),

  body("category")
    .optional()
    .isIn(validCategories)
    .withMessage(`Category must be one of: ${validCategories.join(", ")}`),

  body("description")
    .optional()
    .isLength({ max: 2000 })
    .withMessage("Description cannot exceed 2000 characters")
    .trim(),

  body("coverImage")
    .optional()
    .isURL()
    .withMessage("Cover image URL must be valid")
    .trim(),

  body("pages")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Pages must be at least 1")
    .toInt(),

  body("language")
    .optional()
    .isIn(validLanguages)
    .withMessage(`Language must be one of: ${validLanguages.join(", ")}`),

  body("publishDate")
    .optional()
    .isISO8601()
    .withMessage("Publish date must be valid")
    .toDate(),

  body("status")
    .optional()
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`),

  body("isbn")
    .optional()
    .matches(/^(978|979)-\d{10}$|^\d{13}$/)
    .withMessage("Invalid ISBN format (must be 13 digits)")
    .trim(),
];

export const validateUpdateBook = [
  param("id").isMongoId().withMessage("Invalid book ID"),

  body("title")
    .optional()
    .isLength({ min: 3, max: 200 })
    .withMessage("Title must be between 3 and 200 characters")
    .trim()
    .escape(),

  body("author").optional().isMongoId().withMessage("Invalid author ID"),

  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a positive number")
    .toFloat(),

  body("discount")
    .optional()
    .isFloat({ min: 0, max: 100 })
    .withMessage("Discount must be between 0 and 100 percent")
    .toFloat(),

  body("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a positive integer")
    .toInt(),

  body("category")
    .optional()
    .isIn(validCategories)
    .withMessage(`Category must be one of: ${validCategories.join(", ")}`),

  body("description")
    .optional()
    .isLength({ max: 2000 })
    .withMessage("Description cannot exceed 2000 characters")
    .trim(),

  body("coverImage")
    .optional()
    .isURL()
    .withMessage("Cover image URL must be valid")
    .trim(),

  body("pages")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Pages must be at least 1")
    .toInt(),

  body("language")
    .optional()
    .isIn(validLanguages)
    .withMessage(`Language must be one of: ${validLanguages.join(", ")}`),

  body("publishDate")
    .optional()
    .isISO8601()
    .withMessage("Publish date must be valid")
    .toDate(),

  body("status")
    .optional()
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`),

  body("isbn")
    .optional()
    .matches(/^(978|979)-\d{10}$|^\d{13}$/)
    .withMessage("Invalid ISBN format"),
];

export const validateBookId = [
  param("id").isMongoId().withMessage("Invalid book ID"),
];

import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getAuthors,
  getAuthor,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} from "../controllers/authorController.js";
import {
  validateCreateAuthor,
  validateUpdateAuthor,
  validateAuthorId,
} from "../validators/authorvalidator.js";

const router = express.Router();

router.get("/", getAuthors);
router.get("/:id", validateAuthorId, getAuthor);

router.use(protect);

router.post("/", adminOnly, validateCreateAuthor, createAuthor);
router.put("/:id", adminOnly, validateUpdateAuthor, updateAuthor);
router.delete("/:id", adminOnly, validateAuthorId, deleteAuthor);

export default router;

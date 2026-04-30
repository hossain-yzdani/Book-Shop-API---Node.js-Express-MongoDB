import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getBooks,
  createBook,
  getBook,
  updateBook,
  deleteBook
} from "../controllers/bookController.js";
import {
  validateBookId,
  validateCreateBook,
  validateUpdateBook
} from "../validators/bookValidator.js";


const router = express.Router();

router.get("/", getBooks);
router.get("/:id", validateBookId, getBook);

router.use(protect);

router.post("/", adminOnly, validateCreateBook, createBook);
router.put("/:id", adminOnly, validateUpdateBook, updateBook);
router.delete("/:id", adminOnly, validateBookId, deleteBook);

export default router;
import express from "express";
import { getMe, updateMe, deleteMe, getAllUsers, getUserById } from "../controllers/userController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import { validateUpdateUser, validateUserId } from "../validators/userValidator.js";

const router = express.Router();

router.use(protect);

router.get("/me", getMe);
router.put("/me", validateUpdateUser, updateMe);
router.delete("/me", deleteMe);

router.get("/", adminOnly, getAllUsers);
router.get("/:id", adminOnly, validateUserId, getUserById);

export default router;

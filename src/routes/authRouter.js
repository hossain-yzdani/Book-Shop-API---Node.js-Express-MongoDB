import express from "express";
import { register, login } from "../controllers/authController.js";
import { validateRegister, validateLogin } from "../validators/userValidator.js";

const router = express.Router();

router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);

export default router;
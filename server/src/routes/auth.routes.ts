import { Router } from "express";
import { register, login, getMe, updateOffice } from "../controllers/auth.controller.ts";
import authMiddleware from "../middleware/auth.middleware.ts";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.patch(
  "/office",
  authMiddleware,
  updateOffice
);
export default router;
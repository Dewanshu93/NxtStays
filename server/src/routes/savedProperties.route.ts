import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.ts";
import {
  saveProperty,
  getSavedProperties,
  removeSavedProperty,
} from "../controllers/savedProperties.controller.ts";

const router = Router();

// Save a property
router.post("/:propertyId", authMiddleware, saveProperty);

// Get all saved properties
router.get("/", authMiddleware, getSavedProperties);

// Remove a saved property
router.delete("/:propertyId", authMiddleware, removeSavedProperty);

export default router;
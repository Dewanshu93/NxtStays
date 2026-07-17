import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.ts";
import {
  saveProperty,
  getSavedProperties,
  removeSavedProperty,
  toggleSavedProperty,
} from "../controllers/savedProperties.controller.ts";

const router = Router();

// Save a property
router.post("/:propertyId", authMiddleware, saveProperty);

router.post("/toggle/:propertyId", authMiddleware, toggleSavedProperty);

// Get all saved properties
router.get("/", authMiddleware, getSavedProperties);

// Remove a saved property
router.delete("/:propertyId", authMiddleware, removeSavedProperty);

export default router;
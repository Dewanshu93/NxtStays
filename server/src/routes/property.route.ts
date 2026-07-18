import express from "express";
import { getProperties, getPropertyById } from "../controllers/property.controller.ts"

const router = express.Router();

router.get("/", getProperties);
router.get("/:id", getPropertyById);

export default router;
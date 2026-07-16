import express from "express";
import { getProperties } from "../controllers/property.controller.ts"

const router = express.Router();

router.get("/", getProperties);

export default router;
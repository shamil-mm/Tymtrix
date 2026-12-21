import express, { type Router } from "express";
import { getHealth } from "../controllers/health-controller.js";

export function createHealthRouter(): Router {
  const router = express.Router();
  router.get("/health", getHealth);
  return router;
}

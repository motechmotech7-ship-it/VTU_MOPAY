import { Router } from "express";
import { body } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { getDataPlans, buyData } from "../controllers/dataController.js";

const router = Router();

router.get("/plans", protect, getDataPlans);

router.post(
  "/purchase",
  protect,
  [
    body("network").trim().notEmpty().withMessage("Select a network provider"),
    body("phone")
      .trim()
      .isLength({ min: 10, max: 15 })
      .withMessage("Enter a valid phone number"),
    body("planId").trim().notEmpty().withMessage("Select a data plan"),
  ],
  validate,
  buyData
);

export default router;

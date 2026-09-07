import { Router } from "express";
import { body } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { buyAirtime } from "../controllers/airtimeController.js";

const router = Router();

router.post(
  "/purchase",
  protect,
  [
    body("network").trim().notEmpty().withMessage("Select a network provider"),
    body("phone")
      .trim()
      .isLength({ min: 10, max: 15 })
      .withMessage("Enter a valid phone number"),
    body("amount").isFloat({ gt: 0 }).withMessage("Enter a valid amount"),
  ],
  validate,
  buyAirtime
);

export default router;

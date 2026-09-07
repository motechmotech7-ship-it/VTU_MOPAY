import { Router } from "express";
import { body } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import {
  getWallet,
  fundWallet,
  getWalletTransactions,
} from "../controllers/walletController.js";

const router = Router();

router.get("/", protect, getWallet);

router.post(
  "/fund",
  protect,
  [
    body("amount")
      .isFloat({ gt: 0 })
      .withMessage("Enter a valid amount greater than zero"),
    body("paymentMethod")
      .optional()
      .isIn(["card", "bank_transfer"])
      .withMessage("Unsupported payment method"),
  ],
  validate,
  fundWallet
);

router.get("/transactions", protect, getWalletTransactions);

export default router;

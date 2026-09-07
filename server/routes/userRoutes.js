import { Router } from "express";
import { body } from "express-validator";
import { protect } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validate.js";
import { getProfile, updateProfile, changePassword } from "../controllers/userController.js";

const router = Router();

router.get("/profile", protect, getProfile);

router.put(
  "/profile",
  protect,
  [
    body("fullName").optional().trim().notEmpty().withMessage("Full name cannot be empty"),
    body("email").optional().isEmail().withMessage("Enter a valid email address"),
    body("phone")
      .optional()
      .trim()
      .isLength({ min: 10, max: 15 })
      .withMessage("Enter a valid phone number"),
  ],
  validate,
  updateProfile
);

router.put(
  "/change-password",
  protect,
  [
    body("currentPassword").notEmpty().withMessage("Current password is required"),
    body("newPassword")
      .isLength({ min: 8 })
      .withMessage("New password must be at least 8 characters"),
    body("confirmNewPassword").custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Passwords do not match");
      }
      return true;
    }),
  ],
  validate,
  changePassword
);

export default router;

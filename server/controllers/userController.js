import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc    Get the authenticated user's profile
// @route   GET /api/users/profile
// @access  Private
export const getProfile = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Profile fetched successfully",
    data: req.user.toSafeObject(),
  });
});

// @desc    Update the authenticated user's full name, phone, and/or email
// @route   PUT /api/users/profile
// @access  Private
//
// Wallet balance is deliberately never accepted here - it can only change
// through the wallet/airtime/data controllers, which is what keeps the
// balance and the transaction log in sync (see wallet logic spec).
export const updateProfile = asyncHandler(async (req, res) => {
  const { fullName, phone, email } = req.body;
  const user = await User.findById(req.user._id);

  if (fullName !== undefined) {
    user.fullName = fullName;
  }

  if (phone !== undefined && phone !== user.phone) {
    const phoneTaken = await User.findOne({ phone, _id: { $ne: user._id } });
    if (phoneTaken) {
      res.status(409);
      throw new Error("This phone number is already in use by another account");
    }
    user.phone = phone;
  }

  if (email !== undefined) {
    const normalizedEmail = String(email).toLowerCase().trim();
    if (normalizedEmail !== user.email) {
      const emailTaken = await User.findOne({ email: normalizedEmail, _id: { $ne: user._id } });
      if (emailTaken) {
        res.status(409);
        throw new Error("This email is already in use by another account");
      }
      user.email = normalizedEmail;
    }
  }

  await user.save();

  sendSuccess(res, {
    message: "Profile updated successfully",
    data: user.toSafeObject(),
  });
});

// @desc    Change the authenticated user's password
// @route   PUT /api/users/change-password
// @access  Private
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const user = await User.findById(req.user._id).select("+password");

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    res.status(401);
    throw new Error("Current password is incorrect");
  }

  if (currentPassword === newPassword) {
    res.status(400);
    throw new Error("New password must be different from your current password");
  }

  user.password = newPassword; // pre-save hook re-hashes on modification
  await user.save();

  sendSuccess(res, { message: "Password changed successfully" });
});

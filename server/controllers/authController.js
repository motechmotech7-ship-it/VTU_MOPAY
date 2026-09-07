import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { generateResetToken, hashToken } from "../utils/resetToken.js";

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password } = req.body;

  const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
  if (existingUser) {
    res.status(409);
    throw new Error("An account with this email or phone number already exists");
  }

  const user = await User.create({ fullName, email, phone, password });
  const token = generateToken(user._id);

  sendSuccess(res, {
    statusCode: 201,
    message: "Account created successfully",
    data: { user: user.toSafeObject(), token },
  });
});

// @desc    Authenticate user & return token
// @route   POST /api/auth/login
// @access  Public
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  const token = generateToken(user._id);

  sendSuccess(res, {
    message: "Login successful",
    data: { user: user.toSafeObject(), token },
  });
});

// @desc    Get currently authenticated user
// @route   GET /api/auth/me
// @access  Private
export const getMe = asyncHandler(async (req, res) => {
  sendSuccess(res, {
    message: "Current user fetched",
    data: req.user.toSafeObject(),
  });
});

// @desc    Request a password reset link
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  // Always respond the same way whether or not the account exists, so this
  // endpoint can't be used to discover which emails are registered.
  const genericMessage = "If an account exists for this email, a reset link has been sent";

  if (!user) {
    return sendSuccess(res, { message: genericMessage });
  }

  const { rawToken, hashedToken } = generateResetToken();
  user.passwordResetToken = hashedToken;
  user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save({ validateBeforeSave: false });

  // TODO (Phase 10/later): send `rawToken` via a transactional email provider
  // instead of logging it. The link the user should receive looks like:
  // `${process.env.CLIENT_URL}/reset-password/${rawToken}`
  console.log(`[auth] Password reset link for ${email}: /reset-password/${rawToken}`);

  sendSuccess(res, { message: genericMessage });
});

// @desc    Reset password using a valid reset token
// @route   POST /api/auth/reset-password/:token
// @access  Public
export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const hashedToken = hashToken(token);
  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  }).select("+password");

  if (!user) {
    res.status(400);
    throw new Error("This reset link is invalid or has expired");
  }

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;
  await user.save();

  sendSuccess(res, { message: "Password updated successfully" });
});

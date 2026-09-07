import { useState } from "react";
import { KeyRound, User as UserIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";
import { userApi } from "../api/userApi.js";
import TextField from "../components/auth/TextField.jsx";
import PasswordInput from "../components/auth/PasswordInput.jsx";
import {
  validateEmail,
  validatePhone,
  validateFullName,
  validatePassword,
  validateConfirmPassword,
} from "../utils/validators.js";

export default function Profile() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-ink-950">Profile</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your personal details and account security.
        </p>
      </div>

      <ProfileDetailsCard />
      <ChangePasswordCard />
    </div>
  );
}

function ProfileDetailsCard() {
  const { user, updateUser } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isDirty =
    fullName !== (user?.fullName || "") ||
    email !== (user?.email || "") ||
    phone !== (user?.phone || "");

  function validateForm() {
    const next = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      phone: validatePhone(phone),
    };
    Object.keys(next).forEach((key) => {
      if (!next[key]) delete next[key];
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm() || !isDirty) return;

    setSubmitting(true);
    try {
      const { data } = await userApi.updateProfile({ fullName, email, phone });
      updateUser(data.data);
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(err?.message || "Could not update profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-ink-700">
          <UserIcon size={18} />
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold text-ink-950">Personal details</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Update the name, email, and phone number on your account.
          </p>
        </div>
      </div>

      <TextField
        id="fullName"
        label="Full name"
        value={fullName}
        onChange={(e) => {
          setFullName(e.target.value);
          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
        }}
        error={errors.fullName}
        autoComplete="name"
      />

      <TextField
        id="email"
        label="Email address"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
        }}
        error={errors.email}
        autoComplete="email"
      />

      <TextField
        id="phone"
        label="Phone number"
        type="tel"
        value={phone}
        onChange={(e) => {
          setPhone(e.target.value);
          if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
        }}
        error={errors.phone}
        autoComplete="tel"
        inputMode="tel"
      />

      <button type="submit" disabled={submitting || !isDirty} className="btn-primary w-full">
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper" />
            Saving…
          </>
        ) : (
          "Save changes"
        )}
      </button>
    </form>
  );
}

function ChangePasswordCard() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validateForm() {
    const next = {
      currentPassword: currentPassword ? "" : "Enter your current password",
      newPassword: validatePassword(newPassword),
      confirmNewPassword: validateConfirmPassword(newPassword, confirmNewPassword),
    };
    Object.keys(next).forEach((key) => {
      if (!next[key]) delete next[key];
    });
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await userApi.changePassword({ currentPassword, newPassword, confirmNewPassword });
      toast.success("Password changed successfully");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
      setErrors({});
    } catch (err) {
      toast.error(err?.message || "Could not change password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-ink-700">
          <KeyRound size={18} />
        </div>
        <div>
          <h2 className="font-display text-sm font-semibold text-ink-950">Change password</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Use a strong password you don't use anywhere else.
          </p>
        </div>
      </div>

      <PasswordInput
        id="currentPassword"
        label="Current password"
        value={currentPassword}
        onChange={(e) => {
          setCurrentPassword(e.target.value);
          if (errors.currentPassword) setErrors((prev) => ({ ...prev, currentPassword: "" }));
        }}
        error={errors.currentPassword}
        autoComplete="current-password"
      />

      <PasswordInput
        id="newPassword"
        label="New password"
        value={newPassword}
        onChange={(e) => {
          setNewPassword(e.target.value);
          if (errors.newPassword) setErrors((prev) => ({ ...prev, newPassword: "" }));
        }}
        error={errors.newPassword}
        autoComplete="new-password"
      />

      <PasswordInput
        id="confirmNewPassword"
        label="Confirm new password"
        value={confirmNewPassword}
        onChange={(e) => {
          setConfirmNewPassword(e.target.value);
          if (errors.confirmNewPassword) setErrors((prev) => ({ ...prev, confirmNewPassword: "" }));
        }}
        error={errors.confirmNewPassword}
        autoComplete="new-password"
      />

      <button type="submit" disabled={submitting} className="btn-primary w-full">
        {submitting ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-paper/40 border-t-paper" />
            Updating…
          </>
        ) : (
          "Update password"
        )}
      </button>
    </form>
  );
}

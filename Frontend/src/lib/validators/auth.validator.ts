type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; error: { issues: Array<{ message: string }> } };

function invalid<T>(message: string): ValidationResult<T> {
  return { success: false, error: { issues: [{ message }] } };
}

export const forgotPasswordEmailSchema = {
  safeParse(value: unknown): ValidationResult<{ email: string }> {
    const email = (value as { email?: unknown } | null)?.email;
    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return invalid("Please enter a valid email address.");
    }
    return { success: true, data: { email: email.trim() } };
  },
};

export const resetPasswordSchema = {
  safeParse(value: unknown): ValidationResult<{ newPassword: string; confirmPassword: string }> {
    const input = value as { newPassword?: unknown; confirmPassword?: unknown } | null;
    const newPassword = input?.newPassword;
    const confirmPassword = input?.confirmPassword;
    if (typeof newPassword !== "string" || newPassword.length < 8) {
      return invalid("Password must be at least 8 characters long.");
    }
    if (typeof confirmPassword !== "string" || newPassword !== confirmPassword) {
      return invalid("Passwords do not match.");
    }
    return { success: true, data: { newPassword, confirmPassword } };
  },
};

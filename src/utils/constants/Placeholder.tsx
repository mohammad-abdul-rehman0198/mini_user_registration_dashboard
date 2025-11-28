const placeholderName = "Enter your name";
const placeholderEmail = "Enter your email";
const placeholderPassword = "Enter password";
const placeholderConfirmPassword = "Re-enter password";

interface Placeholders {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const PLACEHOLDERS: Placeholders = {
  name: placeholderName,
  email: placeholderEmail,
  password: placeholderPassword,
  confirmPassword: placeholderConfirmPassword,
};

export { PLACEHOLDERS };
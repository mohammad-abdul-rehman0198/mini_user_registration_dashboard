const placeholderName = "Enter your name";
const placeholderEmail = "Enter your email";
const placeholderPassword = "Enter password";
const placeholderConfirmPassword = "Re-enter password";

interface Placeholders {
  NAME: string;
  EMAIL: string;
  PASSWORD: string;
  CONFIRM_PASSWORD: string;
}

const PLACEHOLDERS: Placeholders = {
  NAME: placeholderName,
  EMAIL: placeholderEmail,
  PASSWORD: placeholderPassword,
  CONFIRM_PASSWORD: placeholderConfirmPassword,
};

export { PLACEHOLDERS };
import * as yup from "yup";

import { VALIDATION_MESSAGES } from "@/utils/constants/Validations.tsx";

const SignupSchema = yup.object().shape({
    name: yup.string().required(VALIDATION_MESSAGES.NAME_REQUIRED),
  
    email: yup
      .string()
      .email(VALIDATION_MESSAGES.INVALID_EMAIL_FORMAT)
      .required(VALIDATION_MESSAGES.EMAIL_REQUIRED),
  
    password: yup
      .string()
      .min(6, "Password must be at least 6 characters")
      .required(VALIDATION_MESSAGES.PASSWORD_REQUIRED),
  
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Passwords must match")
      .required(VALIDATION_MESSAGES.CONFIRM_PASSWORD_REQUIRED),
  });

  export {SignupSchema}
import * as yup from "yup";

import { VALIDATION_MESSAGES } from "@/utils/constants/Validations.tsx";

const LoginSchema = yup.object().shape({
    email: yup
      .string()
      .email(VALIDATION_MESSAGES.INVALID_EMAIL_FORMAT)
      .required(VALIDATION_MESSAGES.EMAIL_REQUIRED),
  
    password: yup.string().required(VALIDATION_MESSAGES.PASSWORD_REQUIRED),
  });

  export {LoginSchema}
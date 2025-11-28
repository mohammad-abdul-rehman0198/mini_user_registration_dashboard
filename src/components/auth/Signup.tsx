import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import type { User } from "../../utils/interfaces/User.tsx";
import { PLACEHOLDERS } from "../../utils/constants/Placeholder.tsx";
import { VALIDATION_MESSAGES } from "../../utils/constants/Validations.tsx";

const schema = yup.object().shape({
  name: yup.string().required(VALIDATION_MESSAGES.nameRequired),

  email: yup
    .string()
    .email(VALIDATION_MESSAGES.invalidEmailFormat)
    .required(VALIDATION_MESSAGES.emailRequired),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required(VALIDATION_MESSAGES.passwordRequired),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required(VALIDATION_MESSAGES.confirmPasswordRequired),
});

const Signup = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<User>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<User> = (data) => {
    try {
      const storedUsers = localStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      users.push(data);
      localStorage.setItem("users", JSON.stringify(users));
      toast.success("Signup successful");
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error("Signup failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white shadow-lg rounded-xl">
      <ToastContainer position="top-right" autoClose={3000} />

      <h1 className="text-3xl font-bold text-center mb-6">Signup</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name*</label>
          <input
            {...register("name")}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder={PLACEHOLDERS.name}
          />
          <p className="text-red-500 text-sm mt-1">{errors.name?.message}</p>
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email*</label>
          <input
            {...register("email")}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder={PLACEHOLDERS.email}
          />
          <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
        </div>

        {/* Password */}
        <div>
          <label className="block font-medium mb-1">Password*</label>
          <input
            type="password"
            {...register("password")}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder={PLACEHOLDERS.password}
          />
          <p className="text-red-500 text-sm mt-1">
            {errors.password?.message}
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block font-medium mb-1">Confirm Password*</label>
          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder={PLACEHOLDERS.confirmPassword}
          />
          <p className="text-red-500 text-sm mt-1">
            {errors.confirmPassword?.message}
          </p>
        </div>

        {/* Button */}
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className={`w-full p-3 rounded-lg text-white font-semibold transition
            ${
              isValid
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }
          `}
        >
          {isSubmitting ? "Submitting..." : "Signup"}
        </button>
      </form>

      <p className="text-center mt-4 text-sm">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600 hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Signup;

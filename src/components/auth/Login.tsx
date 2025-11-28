import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Link, useNavigate } from "react-router-dom";
import * as yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import type { User } from "../../utils/interfaces/User.tsx";
import { PLACEHOLDERS } from "../../utils/constants/Placeholder.tsx";
import { VALIDATION_MESSAGES } from "../../utils/constants/Validations.tsx";

interface LoginFormData {
  email: string;
  password: string;
}

const schema = yup.object().shape({
  email: yup
    .string()
    .email(VALIDATION_MESSAGES.invalidEmailFormat)
    .required(VALIDATION_MESSAGES.emailRequired),

  password: yup.string().required(VALIDATION_MESSAGES.passwordRequired),
});

const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  const onSubmit: SubmitHandler<LoginFormData> = (data) => {
    try {
      const users = localStorage.getItem("users");
      if (users) {
        const parsedUsers = JSON.parse(users);
        const user: User = parsedUsers.find(
          (user: User) =>
            user.email === data.email && user.password === data.password
        );
        if (user) {
          toast.success("Login successful");
          localStorage.setItem("loggedInUser", JSON.stringify(user));
          navigate("/dashboard");
        } else {
          toast.error(VALIDATION_MESSAGES.wrongEmailOrPassword);
        }
      } else {
        toast.error(VALIDATION_MESSAGES.wrongEmailOrPassword);
      }
    } catch (error) {
      toast.error("Login failed");
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email*</label>
            <input
              type="email"
              {...register("email")}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder={PLACEHOLDERS.email}
            />
            <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 font-medium">Password*</label>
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

          {/* Login Button */}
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
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

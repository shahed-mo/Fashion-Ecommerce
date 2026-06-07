import { Formik, Form, Field } from "formik";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Authntication/firbase";
import { useNavigate, NavLink } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("User logged in:", userCredential.user);

      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e8ecf4] px-4">
      <div
        className="w-full max-w-md p-8 rounded-3xl
        shadow-[12px_12px_24px_rgba(0,0,0,0.12),-12px_-12px_24px_rgba(255,255,255,1)]"
      >
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#6366f1] mb-2">
            Welcome Back
          </h1>

          <p className="text-gray-500">
            Login to your Silk Fashion account
          </p>
        </div>

        <Formik
          initialValues={{ email: "", password: "" }}
          onSubmit={(values) => {
            handleLogin(values.email, values.password);
          }}
        >
          <Form className="flex flex-col gap-5">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-600">
                Email
              </label>

              <Field
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-2xl bg-[#e8ecf4]
                shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,1)]
                focus:outline-none"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-600">
                Password
              </label>

              <Field
                type="password"
                name="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-2xl bg-[#e8ecf4]
                shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,1)]
                focus:outline-none"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="mt-4 py-3 rounded-2xl bg-[#6366f1] text-white
              font-semibold hover:scale-[1.02] transition-all duration-300
              shadow-[6px_6px_12px_rgba(0,0,0,0.15)]"
            >
              Login
            </button>

            {/* Register */}
            <p className="text-center text-gray-500 mt-2">
              Don’t have an account?{" "}
              <NavLink
                to="/register"
                className="text-[#6366f1] font-semibold hover:underline"
              >
                Create Account
              </NavLink>
            </p>

          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;
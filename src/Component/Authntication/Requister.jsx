import { Formik, Form, Field, ErrorMessage } from "formik";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Authntication/firbase";
import * as Yup from "yup";
import { useNavigate, NavLink } from "react-router-dom";
import { toast } from 'react-toastify'

const Requister = () => {
  const navigate = useNavigate();

  const handelRegist = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("User registered:", userCredential.user);
       toast.success("Account created! You can login now!");
      navigate("/login");
    } catch (error) {
      console.error("Error registering user:", error);
      toast.error(error.message);
    }
  };

  const schema = Yup.object({
    name: Yup.string().required("Name is required"),

    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e8ecf4] px-4 py-12">
      <div
        className="w-full max-w-md p-8 rounded-3xl
        shadow-[12px_12px_24px_rgba(0,0,0,0.12),-12px_-12px_24px_rgba(255,255,255,1)]"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#6366f1] mb-2">
            Create Account
          </h1>

          <p className="text-gray-500">
            Join Silk Fashion today
          </p>
        </div>

        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
          }}
          validationSchema={schema}
          onSubmit={(values) => {
            handelRegist(values.email, values.password);
          }}
        >
          <Form className="flex flex-col gap-5">

            {/* Name */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-600">
                Full Name
              </label>

              <Field
                type="text"
                name="name"
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-2xl bg-[#e8ecf4]
                shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,1)]
                focus:outline-none"
              />

              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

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

              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm"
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

              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-4 py-3 rounded-2xl bg-[#6366f1] text-white
              font-semibold hover:scale-[1.02] transition-all duration-300
              shadow-[6px_6px_12px_rgba(0,0,0,0.15)]"
            >
              Create Account
            </button>

            {/* Login Link */}
            <p className="text-center text-gray-500 mt-2">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="text-[#6366f1] font-semibold hover:underline"
              >
                Login
              </NavLink>
            </p>

          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Requister;
import React from "react";
import { FaEye, FaEyeSlash, FaFacebook, FaGoogle } from "react-icons/fa";
import { Link } from "react-router-dom";
const Signup = () => {
  const [showPassword, setShowPassword] = React.useState(false);
  const toggleShowPassword = () => setShowPassword(!showPassword);

  return (
    <div className="w-full min-h-screen pt-[6ch] flex items-center justify-center ">
      <div className="max-w-md w-full bg-neutral-50 border border-neutral-200 shadow-sm space-y-8 rounded-xl p-8">
        <div className="space-y-1.5">
          <h1 className="text-2xl text-neutral-800 font-bold">Sign Up</h1>
          <p className="text-sm text-neutral-600 font-normal">
            Create an account
          </p>
        </div>
        <div className="space-y-6">
          <div className="space-y-1.5">
            <label
              htmlFor="fullname"
              className="text-sm text-neutral-600 font-medium block"
            >
              Full name
            </label>
            <input
              type="text"
              placeholder="Enter full name.."
              className="w-full outline-none focus:border-sky-500"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="email"
              className="text-sm text-neutral-600 font-medium block"
            >
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              className="w-full outline-none focus:border-sky-500"
            />
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor={"password"}
              className="text-sm text-neutral-600 font-medium block"
            >
              Password
            </label>
            <div className="w-full relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter passowrd"
                className="w-full rounded-lg px-3 h-12 bg-transparent focus:border-sky-500 outline-none ease-in-out duration-300"
              />
              <button
                type="button"
                className="absolute top-1/2 right-3  -translate-y-1/2 cursor-pointer"
                onClick={toggleShowPassword}
              >
                {showPassword ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
              </button>
            </div>
          </div>

          <button className="w-full rounded-lg h-12 px-8 cursor-pointer bg-neutral-800 text-neutral-50">
            Sign In
          </button>
          <div className="w-full flex items-center justify-center">
            <div className="w-full border border-neutral-200"></div>
            <span className="text-sm px-2 text-neutral-700 font-medium whitespace-nowrap">
              OR SIGN IN WITH
            </span>
            <div className="w-full border border-neutral-200"></div>
          </div>
          <div className="w-full flex items-center gap-6">
            <button className="w-full rounded-lg h-12 px-8 cursor-pointer bg-transparent hover:bg-neutral-100 border border-neutral-800 text-neutral-700 flex items-center justify-center gap-x-2 ease-in-out duration-300">
              <FaGoogle size={16} />
              Google
            </button>
            <button className="w-full rounded-lg h-12 px-8 cursor-pointer bg-transparent hover:bg-neutral-100 border border-neutral-800 text-neutral-700 flex items-center justify-center gap-x-2 ease-in-out duration-300">
              <FaFacebook size={16} />
              Facebook
            </button>
          </div>
          <div className="w-full flex items-center justify-center gap-x-2">
            <p className="text-sm text-neutral-600 font-medium">
              Already have an account?
            </p>
          </div>
          <Link to="/signin" className="text-sm text-neutral-800 font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};
export default Signup;

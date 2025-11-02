import React, { useState } from "react";
import { FaUser, FaMailBulk, FaLock, FaPhone, FaGoogle } from "react-icons/fa";
import { FaGlassWaterDroplet } from "react-icons/fa6";
import settings from "./settings";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const navigate = useNavigate();

  // State for all form inputs
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Attempting registration with:", formData);
    // Add your actual registration/API call logic here
    // Example: navigate("/dashboard");
  };

  const handleGoogleSignIn = () => {
    console.log("Navigating to Google Sign-Up...");
    // Add your Google Sign-Up logic here
  };

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen w-screen p-4 ${settings.darkMode}`}
    >
      {/* --- Logo/Title Section --- */}
      <div className="flex items-center space-x-3 mb-2">
        <FaGlassWaterDroplet className={`text-3xl ${settings.text_green}`} />
        <h1
          className={`text-4xl font-extrabold tracking-wider ${settings.text_white}`}
        >
          Diamate
        </h1>
      </div>

      <p className={`mt-2 mb-8 text-center text-lg ${settings.text_gray}`}>
        Join the community! Create your new account.
      </p>

      {/* --- Registration Form Box --- */}
      <div
        className={`box p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm md:max-w-md 
        ${settings.bg_dark_blue} transition-all duration-500 hover:shadow-green-500/30`}
      >
        <form className={`flex flex-col space-y-5`} onSubmit={handleSubmit}>
          {/* Full Name Input Group */}
          <div>
            <label
              htmlFor="fullNameInput"
              className={`block mb-2 text-sm font-medium ${settings.text_gray}`}
            >
              Full Name
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent bg-gray-800/50 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaUser className={`${settings.text_gray}`} />
              <input
                id="fullNameInput"
                name="fullName"
                type="text"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                required
                className={`focus:outline-none placeholder-gray-500 ${settings.text_white} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Email Input Group */}
          <div>
            <label
              htmlFor="emailInput"
              className={`block mb-2 text-sm font-medium ${settings.text_gray}`}
            >
              Email Address
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent bg-gray-800/50 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaMailBulk className={`${settings.text_gray}`} />
              <input
                id="emailInput"
                name="email"
                type="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
                className={`focus:outline-none placeholder-gray-500 ${settings.text_white} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Phone Input Group */}
          <div>
            <label
              htmlFor="phoneInput"
              className={`block mb-2 text-sm font-medium ${settings.text_gray}`}
            >
              Phone Number
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent bg-gray-800/50 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaPhone className={`${settings.text_gray}`} />
              <input
                id="phoneInput"
                name="phone"
                type="tel" // Use 'tel' for better mobile keyboard experience
                placeholder="+1 555 123 4567"
                value={formData.phone}
                onChange={handleChange}
                className={`focus:outline-none placeholder-gray-500 ${settings.text_white} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Password Input Group */}
          <div>
            <label
              htmlFor="passwordInput"
              className={`block mb-2 text-sm font-medium ${settings.text_gray}`}
            >
              Password
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent bg-gray-800/50 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaLock className={`${settings.text_gray}`} />
              <input
                id="passwordInput"
                name="password"
                type="password"
                placeholder="Create a strong password"
                value={formData.password}
                onChange={handleChange}
                required
                className={`focus:outline-none placeholder-gray-500 ${settings.text_white} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className={`w-full p-3 rounded-xl text-lg font-bold mt-6 
            transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99]
            ${settings.bg_green} ${settings.text_white} hover:bg-green-600 shadow-lg shadow-green-500/50`}
          >
            Create Account
          </button>

          {/* Separator and Social Login */}
          <div className="flex items-center space-x-2 my-4">
            <hr className={`grow border-t ${settings.border_gray}`} />
            <p className={`text-sm font-medium ${settings.text_gray}`}>
              Or sign up with
            </p>
            <hr className={`grow border-t ${settings.border_gray}`} />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className={`w-full p-3 rounded-xl text-lg font-bold flex items-center justify-center space-x-2 
            border-2 border-gray-700 hover:border-blue-500 transition duration-300 
            ${settings.text_white} hover:bg-gray-800/70`}
          >
            <FaGoogle className="text-xl text-blue-500" />
            <span>Sign Up with Google</span>
          </button>
        </form>
      </div>

      {/* Login Link */}
      <p className={`mt-6 text-sm ${settings.text_gray}`}>
        Already have an account?
        <button
          className={`ml-1 font-bold transition-colors hover:underline ${settings.text_green}`}
          onClick={() => {
            navigate("/login");
          }}
        >
          Sign In
        </button>
      </p>
    </div>
  );
};

export default Registration;

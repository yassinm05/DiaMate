import React, { useState } from "react";
import {
  FaUser,
  FaMailBulk,
  FaLock,
  FaPhone,
  FaGoogle,
  FaRegSun,
  FaRegMoon,
  FaCalendarAlt,
  FaVenusMars,
} from "react-icons/fa";
import { FaGlassWaterDroplet } from "react-icons/fa6";
import settings from "./settings";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  const navigate = useNavigate();
  const [theme, setTheme] = useState("dark");
  const isLight = theme === "light";

  const [formData, setFormData] = useState({
    UserName: "",
    Password: "",
    FirstName: "",
    SecondName: "",
    ThirdName: "",
    LastName: "",
    FullName: "",
    DateOfBirth: "2000-01-01",
    Gender: 1,
    Address: "Unknown",
    Phone: "",
    HomePhone: "",
    Email: "",
    Weight: 75,
    Notes: "",
  });

  const handleChange = (e) => {
    // Handle number conversion for Weight and Gender
    const value =
      e.target.name === "Weight" || e.target.name === "Gender"
        ? Number(e.target.value)
        : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Split and assign names from FullName for payload consistency
    const arrOfNames = formData.FullName.split(" ");
    const payload = {
      ...formData,
      FirstName: arrOfNames[0] || "",
      SecondName: arrOfNames[1] || "",
      ThirdName: arrOfNames[2] || "",
      LastName: arrOfNames[3] || "",
    };

    // Clean up unnecessary keys if your backend expects a simpler object for registration
    delete payload.FullName;

    const registrationEndpoint = `${settings.API_BASE_URL}/RegisterNewUser`;

    try {
      const response = await fetch(registrationEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        // Assume the server returns { ..., token: 'jwt-token' }
        const authToken = result.token;

        if (authToken) {
          // Store token securely (using localStorage is common for web apps)
          localStorage.setItem("userToken", authToken);
          navigate("/app"); // Navigate to the main application dashboard
        } else {
          // Successful registration but no token: direct to login
          navigate("/login");
        }
      } else {
        // Handle server-side validation or internal errors
        alert(`Registration failed: ${result.message || response.statusText}`);
      }
    } catch (error) {
      // Handle network or unexpected client-side errors
      alert("A network error occurred. Could not reach the server.", error);
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Navigating to Google Sign-Up...");
  };

  const toggleTheme = () => {
    setTheme(isLight ? "dark" : "light");
  };

  // Conditional Classes based on theme, using settings.js variables for dark theme
  const mainBg = isLight ? "bg-gray-50" : settings.darkMode;
  const boxBg = isLight ? "bg-white" : settings.cardBg; // Changed to cardBg for a slightly lighter box
  const titleColor = isLight ? "text-gray-900" : settings.activeText; // Changed to activeText
  const descriptionColor = isLight ? "text-gray-500" : settings.inactiveText; // Changed to inactiveText
  const inputBg = isLight ? "bg-gray-100" : settings.sidebarBg; // Using sidebarBg for input background
  const labelColor = isLight ? "text-gray-700" : settings.inactiveText;
  const inputTextColor = isLight ? "text-gray-900" : settings.activeText;
  const placeholderColor = isLight
    ? "placeholder-gray-400"
    : "placeholder-white/50"; // Adjusted placeholder color for better visibility
  const iconColor = isLight ? "text-gray-500" : settings.accentGreen; // Changed to accentGreen for better highlight
  const separatorBorder = isLight ? "border-gray-300" : settings.cardBorder;

  // New classes for enhanced input styling (for Date, Gender, Weight)
  const enhancedSelectBg = isLight ? "bg-white" : settings.sidebarBg;
  const enhancedSelectBorder = isLight
    ? "border-gray-300"
    : settings.cardBorder;

  return (
    <div
      className={`relative flex flex-col items-center justify-center min-h-screen w-screen p-4 ${mainBg}`}
    >
      {/* --- Theme Toggle Button --- */}
      <button
        onClick={toggleTheme}
        className={`absolute top-4 right-4 p-3 rounded-full transition-colors 
        ${
          isLight
            ? "text-gray-700 hover:bg-gray-200"
            : `${settings.accentGreen} hover:bg-white/10` // Using accentGreen
        }`}
        aria-label="Toggle theme"
      >
        {isLight ? (
          <FaRegMoon className="text-xl" />
        ) : (
          <FaRegSun className="text-xl" />
        )}
      </button>

      {/* --- Logo/Title Section --- */}
      <div className="flex items-center space-x-3 mb-2">
        <FaGlassWaterDroplet className={`text-3xl ${settings.accentGreen}`} />
        <h1 className={`text-4xl font-extrabold tracking-wider ${titleColor}`}>
          Diamate
        </h1>
      </div>

      <p className={`mt-2 mb-8 text-center text-lg ${descriptionColor}`}>
        Join the community! Create your new account.
      </p>

      {/* --- Registration Form Box --- */}
      <div
        className={`box p-6 sm:p-8 rounded-2xl shadow-2xl w-full max-w-sm md:max-w-md 
        ${boxBg} transition-all duration-500 hover:shadow-lg hover:shadow-green-500/30 ${
          isLight ? "shadow-lg" : "shadow-black/50" // Adjusted shadow for dark mode
        }`}
      >
        <form className={`flex flex-col space-y-5`} onSubmit={handleSubmit}>
          {/* Full Name Input */}
          <div>
            <label
              htmlFor="fullNameInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              Full Name
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaUser className={`${iconColor}`} />
              <input
                id="fullNameInput"
                name="FullName"
                type="text"
                placeholder="Mohamed Adel"
                value={formData.FullName}
                onChange={handleChange}
                required
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* User Name Input */}
          <div>
            <label
              htmlFor="userNameInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              User Name
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaUser className={`${iconColor}`} />
              <input
                id="userNameInput"
                name="UserName"
                type="text"
                placeholder="mohamed2004"
                value={formData.UserName}
                onChange={handleChange}
                required
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="emailInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              Email Address
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaMailBulk className={`${iconColor}`} />
              <input
                id="emailInput"
                name="Email"
                type="email"
                placeholder="example@email.com"
                value={formData.Email}
                onChange={handleChange}
                required
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Phone Input */}
          <div>
            <label
              htmlFor="phoneInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              Phone Number
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaPhone className={`${iconColor}`} />
              <input
                id="phoneInput"
                name="Phone"
                type="tel"
                placeholder="+1 555 123 4567"
                value={formData.Phone}
                onChange={handleChange}
                required
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
              />
            </div>
          </div>

          {/* Date of Birth Input - Enhanced Styling */}
          <div>
            <label
              htmlFor="dobInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              Date of Birth
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaCalendarAlt className={`${iconColor}`} />
              <input
                id="dobInput"
                name="DateOfBirth"
                type="date"
                value={formData.DateOfBirth}
                onChange={handleChange}
                required
                max={new Date().toISOString().split("T")[0]}
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} ${enhancedSelectBg} 
                  border-none rounded-lg w-full text-base`}
                // Note: The input type="date" styling is notoriously difficult to fully customize across browsers.
                // The main visual enhancement is making its background match the main input background more closely.
              />
            </div>
          </div>

          {/* Gender and Weight Together */}
          <div className="flex items-center justify-between gap-2">
            {/* Gender Select Input - Enhanced Styling */}
            <div className="flex-1">
              <label
                htmlFor="genderInput"
                className={`block mb-2 text-sm font-medium ${labelColor}`}
              >
                Gender
              </label>
              <div
                className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
              >
                <FaVenusMars className={`${iconColor}`} />
                <select
                  id="genderInput"
                  name="Gender"
                  value={formData.Gender}
                  onChange={handleChange}
                  required
                  className={`focus:outline-none ${placeholderColor} ${inputTextColor} ${enhancedSelectBg} w-full text-base 
                  py-0 px-0 appearance-none cursor-pointer border-none rounded-lg`}
                >
                  <option value={1}>Male</option>
                  <option value={2}>Female</option>
                  <option value={0}>Prefer not to say</option>
                </select>
              </div>
            </div>

            {/* Weight Input - Enhanced Styling */}
            <div>
              <label
                htmlFor="weightInput"
                className={`block mb-2 text-sm font-medium ${labelColor}`}
              >
                Weight (kg)
              </label>
              <div
                className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
              >
                <FaGlassWaterDroplet className={`${iconColor}`} />
                <input
                  id="weightInput"
                  name="Weight"
                  type="number"
                  placeholder="e.g., 75"
                  value={formData.Weight}
                  onChange={handleChange}
                  required
                  min="30"
                  max="300"
                  step="0.1"
                  className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
                />
              </div>
            </div>
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="passwordInput"
              className={`block mb-2 text-sm font-medium ${labelColor}`}
            >
              Password
            </label>
            <div
              className={`flex items-center p-3 space-x-3 border-2 border-transparent ${inputBg} 
              focus-within:border-2 ${settings.border_green} rounded-xl transition duration-300`}
            >
              <FaLock className={`${iconColor}`} />
              <input
                id="passwordInput"
                name="Password"
                type="password"
                placeholder="Create a strong password"
                value={formData.Password}
                onChange={handleChange}
                required
                className={`focus:outline-none ${placeholderColor} ${inputTextColor} bg-transparent w-full text-base`}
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
            <hr className={`grow border-t ${separatorBorder}`} />
            <p className={`text-sm font-medium ${descriptionColor}`}>
              Or sign up with
            </p>
            <hr className={`grow border-t ${separatorBorder}`} />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            className={`w-full p-3 rounded-xl text-lg font-bold flex items-center justify-center space-x-2 
            border-2 ${
              isLight
                ? "border-gray-300 hover:border-gray-500 text-gray-700 hover:bg-gray-100"
                : `${enhancedSelectBorder} hover:border-blue-500 ${settings.activeText} hover:bg-white/10` // Using settings colors
            }
            transition duration-300`}
          >
            <FaGoogle className="text-xl text-blue-500" />
            <span>Sign Up with Google</span>
          </button>
        </form>
      </div>

      {/* Login Link */}
      <p className={`mt-6 text-sm ${descriptionColor}`}>
        Already have an account?
        <button
          className={`ml-1 font-bold transition-colors hover:underline ${settings.accentGreen}`} // Using accentGreen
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

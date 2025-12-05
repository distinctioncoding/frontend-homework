import { useState } from "react";
import { HiEye, HiEyeOff } from "react-icons/hi";

const SignIn = () => {
  const [form, setForm] = useState({
    phoneNumber: "",
    password: "",
  });
  const { phoneNumber, password } = form;
  const [showPassword, setShowPassword] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const signInHandler = async () => {
    setPhoneError("");
    setPasswordError("");

    if (!phoneNumber) {
      setPhoneError("Phone number is required.");
    } else if (!/^\+?[1-9]\d{1,14}$/.test(phoneNumber)) {
      setPhoneError("Please enter a valid phone number.");
    }

    if (!password) {
      setPasswordError("Password is required.");
    } else if (password.length < 6) {
      setPasswordError("Password must be at least 6 characters long.");
    }

    const response = await fetch("https://api.example.com/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        phoneNumber,
        password,
      }),
    });

    if (!response.ok) {
      console.log("Sign-in failed:", response.statusText);
      return;
    }

    const data = await response.json();
    console.log("Sign-in response:", data);
  };

  return (
    <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 px-4 sm:px-6 md:px-10 py-6 backdrop-brightness-100">
      {/* left container */}
      <div className="w-full max-w-[640px] md:max-w-[500px] md:mr-16 md:mb-20 text-[#09405A] px-0 sm:px-2 md:px-0">
        <h1 className="font-bold text-[1.5rem] sm:text-[1.8rem] leading-tight">
          Welcome to Paint Quote System
        </h1>
        <div className="h-[2px] bg-[#09405A] mt-2 w-full max-w-[450px]"></div>
        <p className="text-[0.95rem] sm:text-[1rem] mt-4 sm:mt-5">
          Consequat adipisicing ea do labore irrure adipisicing <br></br>
          occaecat cupidatat excepteur duis mo
        </p>
      </div>
      {/* middle spacer */}
      <div className="hidden md:block w-[48px] lg:w-[150px]"></div>
      {/* right container */}
      <div className="w-full max-w-[640px] sm:max-w-[520px] md:max-w-[500px] bg-white/90 backdrop-blur-sm shadow-xl rounded-xl p-5 sm:p-7 md:p-8">
        <h1 className="text-center text-[1.5rem] sm:text-[1.75rem] font-bold text-gray-700 mb-2">
          Sign In
        </h1>
        <p className="text-center text-gray-500 mb-6 sm:mb-8 text-[0.95rem]">
          Enter details to sigh in your account
        </p>
        <div className="flex flex-col mb-4">
          <label className="mb-1 text-gray-600 font-medium text-[0.9rem] sm:text-[0.95rem]">
            <span>Phone Number</span>
          </label>
          <input
            type="tel"
            inputMode="tel"
            value={phoneNumber}
            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
            className="h-[44px] sm:h-[42px] w-full border border-gray-300 rounded-md px-3 text-[1rem] outline-none focus:ring-2 focus:ring-gray-300"
            placeholder="Enter phone number"
          />
        </div>
        {phoneError && (
          <p className="text-red-700 text-sm mt-1">{phoneError}</p>
        )}
        <div className="flex flex-col mb-4">
          <label className="mb-1 text-gray-600 font-medium text-[0.9rem] sm:text-[0.95rem] flex items-center justify-between">
            <span>Password</span>
            <a className="text-blue-500 hover:underline ml-2 cursor-pointer">
              Forget?
            </a>
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="h-[44px] sm:h-[42px] w-full border border-gray-300 rounded-md px-3 text-[1rem] outline-none focus:ring-2 focus:ring-gray-300"
              placeholder="Enter password"
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 text-sm"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <HiEyeOff /> : <HiEye />}
            </button>
          </div>
          {passwordError && (
            <p className="text-red-700 text-sm mt-1">{passwordError}</p>
          )}
        </div>

        {/* Remember login */}
        <div className="flex mt-3">
          <input
            type="checkbox"
            id="remember"
            className="mr-2 cursor-pointer"
          />
          <label
            htmlFor="remember"
            className="text-gray-600 text-[0.95rem] cursor-pointer"
          >
            <span>Remember me</span>
          </label>
        </div>

        {/* Sign in button */}
        <div className="flex justify-center mt-5">
          <button
            onClick={signInHandler}
            className="w-full sm:w-4/5 h-11 bg-blue-700 hover:bg-blue-600 text-white rounded-md text-[1rem] transition"
          >
            <span>Sign in</span>
          </button>
        </div>

        {/* Sign in */}
        <div className="text-center mt-5 text-gray-600 text-[0.95rem]">
          Already have an account?
          <a href="#" className="text-blue-500 hover:underline ml-1">
            <span>Sign up</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignIn;

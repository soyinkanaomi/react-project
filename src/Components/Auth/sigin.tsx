import React from "react";
import logo from "../../assets/Frame 8687.png"
export default function Signup () {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white  p-8 rounded-lg shadow-md w-full max-w-md ">
      {/* <div className="flex flex-col items-center justify-center min-h-screen bg-gray-500"> */}
      <div className="flex items-center justify-center">
        <img src={logo} alt="company logo" className="w-38 h-auto mb-2 rounded-lg  "/>
      </div>
        
        <h2
          className="text-center mb-6 font-bold text-lg font-['Poppins']"
          style={{ color: "rgb(48,52,71)" }}
        >
          Sign up to your account
        </h2>

        <form className="space-y-3">
          <div className="flex flex-col gap-2">
            <div
              className=" text-sm font-medium  font-['Poppins']  "
              style={{ color: "rgb(117,118,134)" }}
            >
              Full Name
            </div>
            <input
              type="text"
              placeholder="Enter Fullname"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div
              className=" text-sm font-medium  font-['Poppins']"
              style={{ color: "rgb(117,118,134)" }}
            >
              Email address
            </div>

            <input
              type="email"
              placeholder="Enter Email"
              required
              className="  w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div
              className=" text-sm font-medium  font-['Poppins']"
              style={{ color: "rgb(117,118,134)" }}
            >
              Password
            </div>

            <input
              type="password"
              placeholder="Enter Password"
              required
              className="  w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div
              className=" text-sm font-medium  font-['Poppins']"
              style={{ color: "rgb(117,118,134)" }}
            >
              Confirm Password
            </div>

            <input
              type="password"
              placeholder="Enter Confirm Password"
              required
              className="  w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          <button
            type="submit"
            className=" bg-[rgb(13,145,101)] w-full px-4 py-2 text-white  rounded-sm hover:bg-[rgb(23,184,131)] transition duration-200"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <a
            href="#"
            className="text-[rgb(13,145,101)] hover:underline  font-['Poppins'] text-sm"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}

import React from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md ">
        <h2
          className="text-center mb-6 font-bold text-lg font-['Poppins']"
          style={{ color: "rgb(48,52,71)" }}
        >
          Log in to your account
        </h2>

        <form className="space-y-4 ">
          <div className="flex flex-col gap-2">
            <div
              className=" text-sm font-medium  font-['Poppins']  "
              style={{ color: "rgb(117,118,134)" }}
            >
              Email address
            </div>
            <input
              type="email"
              placeholder="Enter Email"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-400"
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

          {/* <div className="flex items-center justify-between"> */}
          <div className=" text-sm font-medium  font-['Poppins'] pl-63">
            {" "}
            Forgot password?
          </div>
          {/* </div> */}

          <button
            type="submit"
            className=" bg-[rgb(13,145,101)] w-full px-4 py-2 text-white  rounded-sm hover:bg-[rgb(23,184,131)] transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <a
            href="#"
            className="text-[rgb(13,145,101)] hover:underline  font-['Poppins'] text-sm"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

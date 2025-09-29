import React from "react";
import profile from "../../assets/react.svg";

const ConfirmCard = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white rounded-xl shadow-lg p-6 text-center">
        <img
          src={profile}
          alt="Profile"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full mx-auto mb-4"
        />

        <h2 className="text-base sm:text-lg font-semibold text-gray-800">
          Jane Smith
        </h2>
        <p className="text-xs sm:text-sm text-gray-500">janesmith@email.com</p>

        <p className="mt-4 text-sm sm:text-base text-gray-700">
          Are you sure you want to log out?
        </p>

        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <button className="px-5 py-2 rounded-md border border-[rgb(13,145,101)] text-[rgb(13,145,101)] hover:bg-green-50 transition w-full sm:w-auto">
            No
          </button>
          <button className="px-6 py-2 rounded-md bg-[rgb(13,145,101)] text-white hover:bg-[rgb(23,184,131)] transition duration-200 w-full sm:w-auto">
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmCard;

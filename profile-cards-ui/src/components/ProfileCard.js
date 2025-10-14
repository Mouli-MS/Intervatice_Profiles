import React from "react";

export default function ProfileCard({ profile, onToggle }) {
  const { active, name, designation, image } = profile;

  return (
    <div
      className={`w-72 sm:w-64 p-6 rounded-2xl shadow-xl flex flex-col items-center bg-white backdrop-blur-md transition-all duration-500 ease-in-out transform hover:-translate-y-1 ${
        active ? "border-4 border-blue-500" : "border border-gray-300"
      }`}
    >
      {/* Profile Image */}
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-24 h-24 rounded-full object-cover border-4 border-gray-200 shadow-md"
        />
        {/* Status circle */}
        <span
          className={`absolute bottom-2 right-2 w-5 h-5 rounded-full border-2 border-white ${
            active ? "bg-green-500" : "bg-gray-400"
          }`}
        ></span>
      </div>

      {/* Status */}
      <div
        className={`mt-3 text-sm px-4 py-1 rounded-full font-semibold transition-all duration-500 ${
          active
            ? "bg-green-100 text-green-700 border border-green-400"
            : "bg-gray-100 text-gray-500 border border-gray-300"
        }`}
      >
        {active ? "Active" : "Inactive"}
      </div>

      {/* Name + Designation */}
      <h2 className="mt-3 font-bold text-lg text-gray-800">{name}</h2>
      <p className="text-gray-500 mb-4">{designation}</p>

      {/* Circle Icon (Tick / Cross) */}
      <div
        className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${
          active
            ? "bg-green-100 border-2 border-green-500"
            : "bg-red-100 border-2 border-red-500"
        }`}
      >
        {active ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </div>

      {/* Button */}
      <button
        onClick={() => onToggle(profile.id)}
        disabled={!active}
        className={`px-6 py-2 rounded-full font-semibold tracking-wide transition-all duration-500 ${
          active
            ? "bg-blue-500 text-white hover:bg-blue-600 shadow-md"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
      >
        Click Here
      </button>
    </div>
  );
}

import React from "react";

function Task() {
  return (
    <div className="min-h-screen flex bg-white">
      <div className="flex flex-1 items-center justify-center px-6 bg-white">
        <div className="w-full max-w-md text-gray-800">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800">
              Welcome Back
            </h2>
            <p className="text-gray-500 mt-2">
              Sign in to access your dashboard.
            </p>
          </div>
          <div className="mb-6">
            <label className="block text-sm mb-2 text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>
          <div className="mb-3">
            <label className="block text-sm mb-2 text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>
          <div className="text-right mb-6">
            <a className="text-sm text-teal-700 font-medium cursor-pointer">
              Forgot Password?
            </a>
          </div>
          <button className="w-full bg-teal-800 text-white py-2 rounded-md mb-4 hover:bg-teal-900 transition">
            Sign In
          </button>
          <div className="flex items-center justify-center my-6 text-gray-400">
            OR
          </div>
          <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md mb-4 flex items-center justify-center gap-2 hover:bg-gray-100 transition">
          <img
           src="https://www.svgrepo.com/show/475656/google-color.svg"
           alt="google"
           className="w-5 h-5"
          />
          Continue with Google
          </button>
          <button className="w-full border border-gray-300 text-gray-700 py-2 rounded-md mb-4 flex items-center justify-center gap-2 hover:bg-gray-100 transition">
          <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
          alt="apple"
          className="w-5 h-5"
          />
         Continue with Apple
          </button>
          <p className="text-sm text-center text-gray-500">
            Don’t have an account?{" "}
            <span className="text-teal-700 cursor-pointer font-medium">
              Sign Up
            </span>
          </p>
    
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-teal-900 items-center justify-center p-10 text-white">
        <div className="max-w-lg">

          <h1 className="text-4xl font-semibold mb-6">
            Hello My name is Mahesh
          </h1>

          <p className="text-lg text-teal-200 mb-6">
            I am a passionate web developer with an interest in creating
            dynamic and responsive websites. I have experience in HTML,
            CSS, JavaScript, React, and Tailwind CSS.
          </p>
          <div className="flex items-center justify-center">
            <div className="h-10 w-40 bg-black flex items-center justify-center rounded-md">
              <p className="text-white">Front End Developer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Task;
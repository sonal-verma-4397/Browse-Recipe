import { X } from "lucide-react";
import React, { useState } from "react";
import Button from '../components/button/index'

export default function AuthModal({ setShowAuthModal }) {
  const [showSignupForm, setShowSignupForm] = useState(false);

  return (
    <div className="w-screen h-screen bg-[rgba(0,0,0,0.6)] fixed z-[110] top-0 left-0 overflow-hidden flex justify-center items-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden relative">
        {/* Close button */}
        <div className="absolute top-4 right-4 z-10">
          <Button
            onClick={function () {
              setShowAuthModal(false)
            }}
            className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-full"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Header with orange gradient */}
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 px-8 py-6 text-white">
          <h2 className="text-2xl font-bold text-center">
            {showSignupForm ? "Create Account" : "Welcome Back"}
          </h2>
          <p className="text-orange-100 text-center mt-1">
            {showSignupForm ? "Join us today" : "Sign in to continue"}
          </p>
        </div>

        {/* Form content */}
        <div className="p-8">
          {showSignupForm ? (
            <SignupForm
              close={() => setShowSignupForm(false)}
            />
          ) : (
            <LoginForm
              close={() => setShowSignupForm(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function SignupForm({ close }) {
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target;
    const formObj = new FormData(form);
    console.log(formObj);
    const Entries = formObj.entries()
    const formData = Object.fromEntries(Entries)
    console.log(formData)
    const res = await fetch("http://localhost:8000/auth/signup", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
    const resData = await res.json()
    console.log(resData);
  }
  return (
    <div className="space-y-6">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="userName" className="block text-sm font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="userName"
            id="userName"
            placeholder="Enter your name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Create a password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
          />
        </div>

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 text-lg font-semibold shadow-lg flex justify-center"
        >
          Create Account
        </Button>
      </form>

      <div className="text-center pt-4 border-t border-gray-200">
        <span className="text-gray-600">Already have an account? </span>
        <Button
          onClick={close}
          className="text-orange-600 hover:text-orange-700 font-semibold underline bg-transparent p-0 flex justify-center"
        >
          Sign In
        </Button>
      </div>
    </div>
  );
}

function LoginForm({ close }) {
  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target;

    const formObj = new FormData(form);
    const entries = formObj.entries()
    const formData = Object.fromEntries(entries);

    const res = await fetch("http://localhost:8000/auth/login", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
      credentials:"include"
    })
    const resData = await res.json()
    console.log(resData);

  }
  return (
    <div className="space-y-6">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginEmail" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            id="loginEmail"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="loginPassword" className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            id="loginPassword"
            placeholder="Enter your password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-colors"
          />
        </div>

        <div className="text-right">
          <Button className="text-orange-600 hover:text-orange-700 text-sm underline bg-transparent p-0 ">
            Forgot password?
          </Button>
        </div>

        <Button
          type="submit"
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-3 text-lg font-semibold shadow-lg flex justify-center"
        >
          Sign In
        </Button>
      </form>

      <div className="text-center pt-4 border-t border-gray-200">
        <span className="text-gray-600">New to our platform? </span>
        <Button
          onClick={close}
          className="text-orange-600 hover:text-orange-700 font-semibold underline bg-transparent p-0"
        >
          Create Account
        </Button>
      </div>
    </div>
  );
}
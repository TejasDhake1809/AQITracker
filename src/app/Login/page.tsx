"use client"

import React, { useState } from 'react';
import Link from 'next/link'; // Keep Link for potential future direct navigation, but not for form toggle

function AuthPage() {
  const [isLogin, setIsLogin] = useState<boolean>(true); // State to toggle between Login and Signup forms

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  const handleAdminLogin = (): void => {
    console.log('Admin Login attempt');
    alert('Admin Login functionality not implemented yet.'); // Replace with actual admin login API call
  };

  const handleSubmit = (e: React.FormEvent): void => { // Add type for event parameter
    e.preventDefault();
    if (isLogin) {
      // Handle login logic
      console.log('Login attempt');
      alert('Login functionality not implemented yet.'); // Replace with actual login API call
      // IF login is successful, THEN you might redirect to OTP or dashboard:
      // router.push('/otp'); // Assuming you have a router instance (e.g., useRouter from next/navigation)
    } else {
      // Handle signup logic
      console.log('Signup attempt');
      alert('Signup functionality not implemented yet.'); // Replace with actual signup API call
      // IF signup is successful, THEN you might redirect to OTP or dashboard:
      // router.push('/otp'); // Assuming you have a router instance (e.g., useRouter from next/navigation)
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-inter">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-8 md:p-10">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center">
          {isLogin ? 'Welcome Back!' : 'Join AQITracker'}
        </h2>
        <p className="text-center text-gray-600">
          {isLogin ? 'Sign in to access your personalized AQI dashboard.' : 'Create an account to start tracking your air quality.'}
        </p>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Email address"
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Password"
            />
          </div>

          {!isLogin && (
            <div>
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Confirm Password"
              />
            </div>
          )}

          {isLogin && (
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                  Remember me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500">
                  Forgot your password?
                </a>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 ease-in-out transform hover:scale-105"
            >
              {isLogin ? 'Sign In' : 'Sign Up'}
            </button>
          </div>
        </form>

        <div className="text-center space-y-2"> {/* Added space-y-2 for spacing */}
          <p className="text-sm text-gray-600">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            {/* Removed Link component from here to prevent immediate redirect */}
            <button
              onClick={toggleForm}
              className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none"
            >
              {isLogin ? 'Sign up now' : 'Sign in'}
            </button>
          </p>
          <p className="text-sm text-gray-600">
            Are you an administrator?{' '}
            <button
              onClick={handleAdminLogin}
              className="font-medium text-blue-600 hover:text-blue-500 focus:outline-none"
            >
              Admin Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;

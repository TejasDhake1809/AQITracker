"use client"

import React, { useState } from 'react';

function OtpVerificationPage() {
  const [otp, setOtp] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

  // The component now directly focuses on OTP verification.
  // The email/phone would be passed in as a prop or retrieved from context/state
  // from the preceding login flow. For this example, we assume it's known.

  const handleVerifyOtp = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setMessageType('');

    // Simulate API call to verify OTP
    console.log(`Verifying OTP: ${otp}`);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

    if (otp === '123456') { // Simple hardcoded OTP for demonstration. Replace with actual API call
      setMessage('OTP verified successfully! Redirecting...');
      setMessageType('success');
      // In a real app, you would redirect the user to their dashboard or next step
      console.log('OTP verification successful!');
    } else {
      setMessage('Invalid OTP. Please try again.');
      setMessageType('error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-inter">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-8 md:p-10">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center">
          Verify Your Account
        </h2>
        <p className="text-center text-gray-600">
          Enter the 6-digit code sent to your registered email or phone number.
        </p>

        {message && (
          <div className={`py-3 px-5 rounded-md text-sm font-medium ${
            messageType === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleVerifyOtp}>
          <div>
            <label htmlFor="otp" className="sr-only">OTP Code</label>
            <input
              id="otp"
              name="otp"
              type="text" // Use 'text' for OTP, as it can contain leading zeros
              maxLength={6}
              pattern="[0-9]{6}" // Restrict to 6 digits
              required
              className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm text-center tracking-wider"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              disabled={loading}
            />
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 ease-in-out transform hover:scale-105"
              disabled={loading}
            >
              {loading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                'Verify OTP'
              )}
            </button>
          </div>
        </form>

        {/* Removed "Didn't receive the code? Send again" as per new requirement */}
      </div>
    </div>
  );
}

export default OtpVerificationPage;

"use client"
import React from 'react'

const Footer = () => {
      return (
        <footer className="bg-gray-800 text-white py-6">
        <div className="max-w-4xl mx-auto text-center text-sm px-4">
          <p>&copy; {new Date().getFullYear()} AQITracker. All rights reserved.</p>
          <p className="mt-2">
            <a href="#" className="text-blue-300 hover:underline px-2">Privacy Policy</a> |
            <a href="#" className="text-blue-300 hover:underline px-2">Terms of Service</a>
          </p>
        </div>
      </footer>
      )
}

export default Footer
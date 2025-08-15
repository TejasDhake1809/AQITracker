import React from 'react';
import Footer from './components/Footer';
// You can use lucide-react for icons, or inline SVGs if preferred.
// For simplicity, I'm using inline SVGs for this example.
const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 text-blue-500 md:w-20 md:h-20">
    <circle cx="12" cy="12" r="10"></circle>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
    <path d="M2 12h20"></path>
    <path d="M12 2a14.5 14.5 0 0 1 10 0 14.5 14.5 0 0 1-10 0"></path>
  </svg>
);

const CloudOffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 text-green-500 md:w-20 md:h-20">
    <path d="M22 14a5 5 0 0 0-5 5v1h-1a7 7 0 0 0-7-7c-2 0-3 1-3 1"></path>
    <path d="M14.5 2.5a5 5 0 0 0-5 5v1h-1a7 7 0 0 0-7 7c-2 0-3 1-3 1"></path>
    <path d="m2 2 20 20"></path>
  </svg>
);

const TrendingUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 text-purple-500 md:w-20 md:h-20">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
    <polyline points="16 7 22 7 22 13"></polyline>
  </svg>
);


function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between font-inter">
      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4">
        {/* Changed max-w-4xl to w-full for fullscreen effect and increased vertical padding */}
        <div className="w-full mx-auto text-center space-y-8 py-24 px-6 sm:px-8 bg-white rounded-xl shadow-lg">
          {/* Hero Section */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
              Breathe Easier.<br className="hidden sm:inline" /> Know Your Air.
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
              Get real-time Air Quality Index (AQI) data for your location and stay informed about the air you breathe.
              Your health, our priority.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75">
              Check Your Local AQI Now
            </button>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
            <div className="flex flex-col items-center text-center space-y-3 p-6 bg-blue-50 rounded-lg shadow-sm">
              <GlobeIcon />
              <h3 className="text-xl font-semibold text-gray-800">Global Coverage</h3>
              <p className="text-gray-600">Access air quality data from cities and regions worldwide.</p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3 p-6 bg-green-50 rounded-lg shadow-sm">
              <CloudOffIcon />
              <h3 className="text-xl font-semibold text-gray-800">Pollutant Insights</h3>
              <p className="text-gray-600">Understand levels of PM2.5, PM10, Ozone, and more.</p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3 p-6 bg-purple-50 rounded-lg shadow-sm">
              <TrendingUpIcon />
              <h3 className="text-xl font-semibold text-gray-800">Historical Trends</h3>
              <p className="text-gray-600">Track air quality changes over time for informed decisions.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      
    </div>
  );
}

export default App;

import { Link } from "react-router-dom";
import { CheckCircle, Zap } from "lucide-react";

function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-50 via-blue-100 to-white overflow-hidden">
      {/* Decorative Background Shapes */}
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-blue-200 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-blue-300 rounded-full opacity-30 blur-3xl animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 relative z-10">
        <div className="grid grid-cols-1 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-6 text-center md:text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
              Take Full Control of Your Tasks
              <span className="block text-blue-600 mt-2">Organize smarter, work faster</span>
            </h1>

            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Plan, track, and complete tasks effortlessly. Boost your productivity with an intuitive task manager designed for modern workflows.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-lg hover:bg-blue-700 transition transform hover:scale-105 flex items-center gap-2 justify-center"
              >
                <Zap size={20} /> Get Started
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition flex items-center gap-2 justify-center"
              >
                Login
              </Link>
            </div>

            {/* Key Highlights */}
            <div className="mt-8 flex flex-col sm:flex-row gap-6 justify-center text-gray-700">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-blue-600" size={24} />
                Easy Task Tracking
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-blue-600" size={24} />
                Real-time Updates
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-blue-600" size={24} />
                Secure & Private
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

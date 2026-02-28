import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            SP
          </div>
          <span className="text-xl font-bold text-gray-800">Student Portfolio</span>
        </div>
        <div className="space-x-3">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 text-indigo-600 font-semibold hover:bg-indigo-50 rounded-lg transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-8 py-20 text-center">
        <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
          ✨ Showcase Your Work
        </div>
        <h1 className="text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Student Portfolio Hub</span>
          <br />
          Showcase Your Excellence
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          A modern platform for students to showcase projects, track progress, and receive feedback from teachers.
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => navigate("/signup")}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl transform hover:-translate-y-1 transition"
          >
            Start Free →
          </button>
          <button
            onClick={() => navigate("/login")}
            className="px-8 py-4 bg-white text-gray-800 font-bold rounded-xl border-2 border-gray-200 hover:border-indigo-600 transition"
          >
            View Demo
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-8 py-16 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer" onClick={() => navigate("/student/upload")}>
          <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <span className="text-3xl">📁</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Upload Projects</h3>
          <p className="text-gray-600">Easily upload and organize your projects with files, links, and descriptions.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer" onClick={() => navigate("/track-projects")}>
          <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
            <span className="text-3xl">📊</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Track Progress</h3>
          <p className="text-gray-600">Monitor your project milestones and completion status in real-time.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
            <span className="text-3xl">✅</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Get Feedback</h3>
          <p className="text-gray-600">Teachers can review your work and provide valuable feedback instantly.</p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 py-16 mt-16">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-3 gap-8 text-center text-white">
          <div>
            <div className="text-5xl font-bold mb-2">500+</div>
            <div className="text-indigo-200">Active Students</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">1,200+</div>
            <div className="text-indigo-200">Projects Uploaded</div>
          </div>
          <div>
            <div className="text-5xl font-bold mb-2">50+</div>
            <div className="text-indigo-200">Teachers</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>© 2024 Student Portfolio System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
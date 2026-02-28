import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const [projects] = useState([
    { id: 1, title: "E-commerce Website", score: 85, status: "Reviewed" },
    { id: 2, title: "Weather App", score: 92, status: "Reviewed" },
    { id: 3, title: "Portfolio Site", score: null, status: "Pending" }
  ]);
  const [reviews] = useState([
    { id: 1, project: "E-commerce Website", teacher: "Prof. Smith", comment: "Great work! Improve UI design.", date: "2024-01-15" },
    { id: 2, project: "Weather App", teacher: "Prof. Johnson", comment: "Excellent implementation!", date: "2024-01-20" }
  ]);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const avgScore = projects.filter(p => p.score).reduce((acc, p) => acc + p.score, 0) / projects.filter(p => p.score).length || 0;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Student Dashboard</h1>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 bg-indigo-700 px-4 py-2 rounded hover:bg-indigo-800">
            <span className="text-2xl">👤</span>
            <span>Profile</span>
          </button>
          <button onClick={() => navigate("/thankyou")} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
            Logout
          </button>
        </div>
      </nav>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm">Total Projects</h3>
            <p className="text-3xl font-bold text-indigo-600">{projects.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm">Average Score</h3>
            <p className="text-3xl font-bold text-green-600">{avgScore.toFixed(1)}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm">Pending Reviews</h3>
            <p className="text-3xl font-bold text-orange-600">{projects.filter(p => p.status === "Pending").length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm">Total Reviews</h3>
            <p className="text-3xl font-bold text-purple-600">{reviews.length}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-6 py-3 font-semibold ${activeTab === "overview" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600"}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`px-6 py-3 font-semibold ${activeTab === "projects" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600"}`}
            >
              My Projects
            </button>
            <button
              onClick={() => setActiveTab("scores")}
              className={`px-6 py-3 font-semibold ${activeTab === "scores" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600"}`}
            >
              Scores
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-6 py-3 font-semibold ${activeTab === "reviews" ? "border-b-2 border-indigo-600 text-indigo-600" : "text-gray-600"}`}
            >
              Reviews
            </button>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">Quick Actions</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() => navigate("/student/upload")}
                    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-lg text-left hover:shadow-lg transition"
                  >
                    <div className="text-3xl mb-2">📤</div>
                    <h3 className="text-xl font-bold mb-1">Upload New Project</h3>
                    <p className="text-indigo-100">Submit your latest work</p>
                  </button>
                  <button
                    onClick={() => setActiveTab("projects")}
                    className="bg-white border-2 border-gray-200 p-6 rounded-lg text-left hover:border-indigo-600 transition"
                  >
                    <div className="text-3xl mb-2">📁</div>
                    <h3 className="text-xl font-bold mb-1">View All Projects</h3>
                    <p className="text-gray-600">Manage your portfolio</p>
                  </button>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === "projects" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">My Projects</h2>
                  <button
                    onClick={() => navigate("/student/upload")}
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                  >
                    + Upload Project
                  </button>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {projects.map((project) => (
                    <div key={project.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                      <h3 className="font-bold text-lg mb-2">{project.title}</h3>
                      <div className="flex justify-between items-center">
                        <span className={`px-3 py-1 rounded text-sm ${project.status === "Reviewed" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>
                          {project.status}
                        </span>
                        {project.score && (
                          <span className="font-bold text-indigo-600">{project.score}/100</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Scores Tab */}
            {activeTab === "scores" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Project Scores</h2>
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Project Name</th>
                      <th className="p-3 text-left">Score</th>
                      <th className="p-3 text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id} className="border-t">
                        <td className="p-3">{project.title}</td>
                        <td className="p-3">
                          {project.score ? (
                            <span className="font-bold text-lg">{project.score}/100</span>
                          ) : (
                            <span className="text-gray-400">Not graded</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-3 py-1 rounded text-sm ${project.status === "Reviewed" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>
                            {project.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "reviews" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Teacher Reviews</h2>
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No reviews yet</p>
                  ) : (
                    reviews.map((review) => (
                      <div key={review.id} className="border rounded-lg p-4 bg-gray-50">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold text-lg">{review.project}</h3>
                            <p className="text-sm text-gray-600">by {review.teacher}</p>
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>
                        <p className="text-gray-700 bg-white p-3 rounded">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
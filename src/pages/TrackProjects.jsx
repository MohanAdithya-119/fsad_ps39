import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TrackProjects() {
  const [projects] = useState([
    { 
      id: 1, 
      title: "E-commerce Website", 
      student: "Alice Johnson", 
      submittedDate: "2024-01-15",
      reviewStatus: "Completed",
      reviewProgress: 100,
      score: 85,
      reviewer: "Prof. Smith"
    },
    { 
      id: 2, 
      title: "Weather App", 
      student: "Bob Williams", 
      submittedDate: "2024-01-18",
      reviewStatus: "In Progress",
      reviewProgress: 60,
      score: null,
      reviewer: "Prof. Johnson"
    },
    { 
      id: 3, 
      title: "Task Manager", 
      student: "Carol Davis", 
      submittedDate: "2024-01-20",
      reviewStatus: "Completed",
      reviewProgress: 100,
      score: 92,
      reviewer: "Prof. Davis"
    },
    { 
      id: 4, 
      title: "Blog Platform", 
      student: "David Brown", 
      submittedDate: "2024-01-22",
      reviewStatus: "Pending",
      reviewProgress: 0,
      score: null,
      reviewer: "Not Assigned"
    },
    { 
      id: 5, 
      title: "Chat Application", 
      student: "Emma Wilson", 
      submittedDate: "2024-01-23",
      reviewStatus: "In Progress",
      reviewProgress: 30,
      score: null,
      reviewer: "Prof. Smith"
    },
    { 
      id: 6, 
      title: "Portfolio Website", 
      student: "Frank Miller", 
      submittedDate: "2024-01-25",
      reviewStatus: "Completed",
      reviewProgress: 100,
      score: 88,
      reviewer: "Prof. Johnson"
    }
  ]);

  const navigate = useNavigate();

  const getStatusColor = (status) => {
    if (status === "Completed") return "bg-green-100 text-green-800";
    if (status === "In Progress") return "bg-yellow-100 text-yellow-800";
    return "bg-orange-100 text-orange-800";
  };

  const completedCount = projects.filter(p => p.reviewStatus === "Completed").length;
  const inProgressCount = projects.filter(p => p.reviewStatus === "In Progress").length;
  const pendingCount = projects.filter(p => p.reviewStatus === "Pending").length;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Track Projects</h1>
        <button onClick={() => navigate("/")} className="bg-white text-indigo-600 px-4 py-2 rounded hover:bg-gray-100 font-semibold">
          Back to Home
        </button>
      </nav>

      <div className="p-6 max-w-7xl mx-auto">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm mb-2">Total Projects</h3>
            <p className="text-4xl font-bold text-indigo-600">{projects.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm mb-2">Completed Reviews</h3>
            <p className="text-4xl font-bold text-green-600">{completedCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm mb-2">In Progress</h3>
            <p className="text-4xl font-bold text-yellow-600">{inProgressCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-sm mb-2">Pending</h3>
            <p className="text-4xl font-bold text-orange-600">{pendingCount}</p>
          </div>
        </div>

        {/* Projects Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold text-gray-800">Project Review Status</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left font-semibold">Project Title</th>
                  <th className="p-4 text-left font-semibold">Student</th>
                  <th className="p-4 text-left font-semibold">Submitted</th>
                  <th className="p-4 text-left font-semibold">Reviewer</th>
                  <th className="p-4 text-left font-semibold">Status</th>
                  <th className="p-4 text-left font-semibold">Progress</th>
                  <th className="p-4 text-left font-semibold">Score</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-semibold text-gray-800">{project.title}</td>
                    <td className="p-4 text-gray-600">{project.student}</td>
                    <td className="p-4 text-gray-600">{project.submittedDate}</td>
                    <td className="p-4 text-gray-600">{project.reviewer}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(project.reviewStatus)}`}>
                        {project.reviewStatus}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              project.reviewProgress === 100 ? 'bg-green-500' : 
                              project.reviewProgress > 0 ? 'bg-yellow-500' : 'bg-gray-300'
                            }`}
                            style={{ width: `${project.reviewProgress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-semibold text-gray-600">{project.reviewProgress}%</span>
                      </div>
                    </td>
                    <td className="p-4">
                      {project.score ? (
                        <span className="font-bold text-lg text-indigo-600">{project.score}/100</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackProjects;
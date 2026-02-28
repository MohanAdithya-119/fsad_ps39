import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [stats] = useState({
    totalStudents: 45,
    totalTeachers: 8,
    totalProjects: 120,
    pendingReviews: 15
  });
  const [users] = useState([
    { id: 1, name: "John Doe", email: "john@student.com", role: "Student" },
    { id: 2, name: "Jane Smith", email: "jane@teacher.com", role: "Teacher" },
    { id: 3, name: "Alice Johnson", email: "alice@student.com", role: "Student" },
    { id: 4, name: "Bob Williams", email: "bob@student.com", role: "Student" },
    { id: 5, name: "Prof. Davis", email: "davis@teacher.com", role: "Teacher" }
  ]);
  const [pendingProjects] = useState([
    { id: 1, studentName: "Alice Johnson", projectTitle: "E-commerce App", submittedDate: "2024-01-20", status: "Pending" },
    { id: 2, studentName: "Bob Williams", projectTitle: "Chat Application", submittedDate: "2024-01-21", status: "Pending" },
    { id: 3, studentName: "Carol Davis", projectTitle: "Task Manager", submittedDate: "2024-01-22", status: "Pending" },
    { id: 4, studentName: "David Brown", projectTitle: "Blog Platform", submittedDate: "2024-01-23", status: "Pending" },
    { id: 5, studentName: "Emma Wilson", projectTitle: "Weather Dashboard", submittedDate: "2024-01-24", status: "Pending" },
    { id: 6, studentName: "Frank Miller", projectTitle: "Social Media Clone", submittedDate: "2024-01-25", status: "Pending" },
    { id: 7, studentName: "Grace Lee", projectTitle: "Fitness Tracker", submittedDate: "2024-01-26", status: "Pending" }
  ]);
  const [activeTab, setActiveTab] = useState("overview");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-purple-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Admin Portal</h1>
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 bg-purple-700 px-4 py-2 rounded hover:bg-purple-800">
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
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm">Total Students</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm">Total Teachers</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalTeachers}</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm">Total Projects</h3>
            <p className="text-3xl font-bold text-purple-600">{stats.totalProjects}</p>
          </div>
          <div className="bg-white p-6 rounded shadow">
            <h3 className="text-gray-600 text-sm">Pending Reviews</h3>
            <p className="text-3xl font-bold text-orange-600">{stats.pendingReviews}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab("overview")}
              className={`px-6 py-3 font-semibold ${activeTab === "overview" ? "border-b-2 border-purple-600 text-purple-600" : "text-gray-600"}`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("pending")}
              className={`px-6 py-3 font-semibold ${activeTab === "pending" ? "border-b-2 border-purple-600 text-purple-600" : "text-gray-600"}`}
            >
              Pending Reviews ({pendingProjects.length})
            </button>
            <button
              onClick={() => setActiveTab("users")}
              className={`px-6 py-3 font-semibold ${activeTab === "users" ? "border-b-2 border-purple-600 text-purple-600" : "text-gray-600"}`}
            >
              User Management
            </button>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div>
                <h2 className="text-xl font-bold mb-4">System Overview</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border-2 border-orange-200 bg-orange-50 p-6 rounded-lg">
                    <div className="text-3xl mb-2">⏳</div>
                    <h3 className="text-xl font-bold mb-1">Pending Reviews</h3>
                    <p className="text-gray-600 mb-3">{pendingProjects.length} projects waiting for review</p>
                    <button
                      onClick={() => setActiveTab("pending")}
                      className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                    >
                      View All
                    </button>
                  </div>
                  <div className="border-2 border-purple-200 bg-purple-50 p-6 rounded-lg">
                    <div className="text-3xl mb-2">👥</div>
                    <h3 className="text-xl font-bold mb-1">User Management</h3>
                    <p className="text-gray-600 mb-3">Manage students and teachers</p>
                    <button
                      onClick={() => setActiveTab("users")}
                      className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                    >
                      Manage Users
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Pending Reviews Tab */}
            {activeTab === "pending" && (
              <div>
                <h2 className="text-xl font-bold mb-4">Projects Waiting for Review</h2>
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Student Name</th>
                      <th className="p-3 text-left">Project Title</th>
                      <th className="p-3 text-left">Submitted Date</th>
                      <th className="p-3 text-left">Status</th>
                      <th className="p-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingProjects.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-4 text-center text-gray-500">
                          No pending projects
                        </td>
                      </tr>
                    ) : (
                      pendingProjects.map((project) => (
                        <tr key={project.id} className="border-t hover:bg-gray-50">
                          <td className="p-3 font-semibold">{project.studentName}</td>
                          <td className="p-3">{project.projectTitle}</td>
                          <td className="p-3 text-gray-600">{project.submittedDate}</td>
                          <td className="p-3">
                            <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded text-sm">
                              {project.status}
                            </span>
                          </td>
                          <td className="p-3">
                            <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2 hover:bg-blue-600">
                              View
                            </button>
                            <button className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                              Assign
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* User Management Tab */}
            {activeTab === "users" && (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold">User Management</h2>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">
                    + Add User
                  </button>
                </div>
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-3 text-left">Name</th>
                      <th className="p-3 text-left">Email</th>
                      <th className="p-3 text-left">Role</th>
                      <th className="p-3 text-left">Status</th>
                      <th className="p-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-4 text-center text-gray-500">
                          No users found
                        </td>
                      </tr>
                    ) : (
                      users.map((user) => (
                        <tr key={user.id} className="border-t hover:bg-gray-50">
                          <td className="p-3">{user.name}</td>
                          <td className="p-3">{user.email}</td>
                          <td className="p-3">{user.role}</td>
                          <td className="p-3">
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                              Active
                            </span>
                          </td>
                          <td className="p-3">
                            <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm mr-2 hover:bg-blue-600">
                              Edit
                            </button>
                            <button className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
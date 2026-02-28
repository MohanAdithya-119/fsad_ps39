import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-600 text-white p-4 flex justify-between">
        <h1 className="text-xl font-bold">Teacher Dashboard</h1>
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
        <h2 className="text-2xl font-bold mb-6">Student Projects</h2>

        <div className="bg-white rounded shadow">
          <table className="w-full">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Student Name</th>
                <th className="p-3 text-left">Project Title</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-gray-500">
                    No projects submitted yet
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="border-t">
                    <td className="p-3">{student.name}</td>
                    <td className="p-3">{student.projectTitle}</td>
                    <td className="p-3">{student.status}</td>
                    <td className="p-3">
                      <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
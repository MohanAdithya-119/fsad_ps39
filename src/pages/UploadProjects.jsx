import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UploadProject() {
  const [formData, setFormData] = useState({
    studentName: "",
    phoneNumber: "",
    email: "",
    projectTitle: "",
    description: "",
    startDate: "",
    endDate: "",
    submissionDate: "",
    githubLink: "",
    liveLink: ""
  });
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add API call here
    console.log(formData, file);
    alert("Project submitted successfully!");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-indigo-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Upload Project</h1>
        <button onClick={() => navigate("/")} className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800">
          Back to Home
        </button>
      </nav>

      <div className="p-6 max-w-3xl mx-auto">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Submit Your Project</h2>
          
          <form onSubmit={handleSubmit}>
            {/* Student Details Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-indigo-600">Student Details</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name *"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <input
                type="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border rounded-lg mt-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            {/* Project Details Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-indigo-600">Project Details</h3>
              <input
                type="text"
                placeholder="Project Title *"
                value={formData.projectTitle}
                onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
              <textarea
                placeholder="Project Description *"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-indigo-500 outline-none"
                required
              />
            </div>

            {/* Dates Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-indigo-600">Project Timeline</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Start Date *</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">End Date *</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Submission Date *</label>
                  <input
                    type="date"
                    value={formData.submissionDate}
                    onChange={(e) => setFormData({ ...formData, submissionDate: e.target.value })}
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Links Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-indigo-600">Project Links</h3>
              <input
                type="url"
                placeholder="GitHub Repository Link"
                value={formData.githubLink}
                onChange={(e) => setFormData({ ...formData, githubLink: e.target.value })}
                className="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <input
                type="url"
                placeholder="Live Demo Link"
                value={formData.liveLink}
                onChange={(e) => setFormData({ ...formData, liveLink: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>

            {/* File Upload Section */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3 text-indigo-600">Upload Project Files</h3>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-500 transition">
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full"
                  accept=".zip,.rar,.pdf,.doc,.docx"
                />
                <p className="text-sm text-gray-500 mt-2">Accepted formats: ZIP, RAR, PDF, DOC</p>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button 
                type="submit" 
                className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
              >
                Submit Project
              </button>
              <button
                type="button"
                onClick={() => navigate("/")}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UploadProject;
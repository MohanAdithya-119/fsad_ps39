import { useNavigate } from "react-router-dom";

function Sidebar() {

  const navigate = useNavigate();

  return (

    <div className="w-64 h-screen bg-indigo-700 text-white flex flex-col">

      {/* Logo */}
      <div className="p-5 text-2xl font-bold border-b border-indigo-500">
        🎓 Portfolio
      </div>


      {/* Menu */}
      <div className="flex flex-col p-4 space-y-2">

        <button
          onClick={() => navigate("/student")}
          className="text-left p-2 rounded hover:bg-indigo-500"
        >
          Dashboard
        </button>

        <button
          className="text-left p-2 rounded hover:bg-indigo-500"
        >
          My Projects
        </button>

        <button
          className="text-left p-2 rounded hover:bg-indigo-500"
        >
          Profile
        </button>

      </div>

    </div>

  );

}

export default Sidebar;
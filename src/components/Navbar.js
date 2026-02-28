import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    navigate("/login");
  };

  return (

    <div className="bg-white shadow p-4 flex justify-between items-center">

      <h1 className="font-semibold text-lg">
        Student Dashboard
      </h1>

      <div className="flex items-center gap-4">

        <span>
          Welcome, <b>Student</b>
        </span>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;
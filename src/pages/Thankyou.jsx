import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ThankYou() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl mb-6">👋</div>
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Thank You!</h1>
        <p className="text-xl text-gray-600 mb-8">You have been successfully logged out.</p>
        <div className="space-y-4">
          <p className="text-gray-500">Redirecting to home page...</p>
          <button
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Go to Home Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default ThankYou;
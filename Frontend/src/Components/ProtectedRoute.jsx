import { useContext, useEffect } from "react";
import { Navigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import { MdError } from "react-icons/md";

const ProtectedRoute = ({ children, allowedRole }) => {
  const { isLoggedin, userData, checkAuth } = useContext(AppContent);

  useEffect(() => {
    if (!isLoggedin) {
      checkAuth();
    }
  }, []);

  // ⏳ Waiting for auth check – Loader
  if (!isLoggedin && userData === null) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-blue-600 mb-6"></div>
        <p className="text-xl text-gray-700 font-semibold">
          Checking credentials...
        </p>
      </div>
    );
  }

  // ❌ not logged in
  if (!isLoggedin) {
    return <Navigate to="/login" replace />;
  }

  // ❌ wrong role
  if (allowedRole && userData?.userType !== allowedRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-400 via-indigo-400 to-purple-400 px-4">
        <div className="bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 max-w-md text-center animate-fadeIn">
          <MdError size={30} className="text-red-500 mx-auto mb-6" />
          <h1 className="text-xl md:text-2xl font-bold text-red-500 mb-2">
            Access Denied
          </h1>
          <p className="text-grey text-lg md:text-xl">
            Admin privileges are required to access this page
          </p>
          <button
            onClick={() => window.history.back()}
            className="mt-6 px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold rounded-xl shadow-lg transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

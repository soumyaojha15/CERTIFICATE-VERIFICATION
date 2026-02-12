import { useContext, useState } from "react";
import { MdEmail, MdLock, MdVerified } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { FiKey } from "react-icons/fi";
import { FaUserPlus } from "react-icons/fa";

const ModernLogin = () => {
  const { backendUrl, checkAuth } = useContext(AppContent);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/login",
        { email, password },
        { withCredentials: true }
      );

      if (data.success) {
        await checkAuth();
        toast.success("Login successful");
        navigate("/");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-900 via-indigo-900 to-purple-900 px-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 shadow-2xl">

        {/* Header */}
        <div className="text-center mb-8">
          <MdVerified className="text-5xl text-yellow-400 mx-auto mb-3" />
          <h1 className="text-3xl font-extrabold text-white">
            Certificate Verification
          </h1>
          <p className="text-gray-300 mt-2">
            Secure access to verified records
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="space-y-5">

          {/* Email */}
          <div className="relative">
            <MdEmail className="absolute left-3 top-3 text-blue-300" size={20} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <MdLock className="absolute left-3 top-3 text-blue-300" size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 py-3 rounded-xl font-bold tracking-wide transition transform hover:scale-[1.02]"
          >
            Login Securely
          </button>
        </form>

        {/* Links */}
        <div className="text-center mt-6 space-y-3">
          <p className="text-gray-300">
            Don’t have an account?
            <Link
              to="/signup"
              className="ml-2 text-yellow-400 font-semibold hover:underline inline-flex items-center gap-1"
            >
              <FaUserPlus /> Register
            </Link>
          </p>

          <Link
            to="/forgot-password"
            className="text-sm text-gray-300 hover:text-yellow-400 inline-flex items-center gap-1"
          >
            <FiKey /> Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ModernLogin;

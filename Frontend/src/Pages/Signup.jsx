import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdPerson, MdEmail, MdLock, MdVerified } from "react-icons/md";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const ModernSignUp = () => {
  const [role, setRole] = useState("user");

  const { backendUrl, setIsLoggedin } = useContext(AppContent);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        backendUrl + "/api/auth/register",
        { name, email, password, role },
        { withCredentials: true }
      );

      if (data.success) {
        setIsLoggedin(true);
        toast.success("Account created successfully");
        navigate("/");
      } else {
        toast.error(data.message || "Registration failed");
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
            Create an Account
          </h1>
          <p className="text-gray-300 mt-2">
            Join the certificate verification network
          </p>
        </div>

        {/* Form */}
        <form onSubmit={onSubmitHandler} className="space-y-5">

          {/* Name */}
          <div className="relative">
            <MdPerson className="absolute left-3 top-3 text-blue-300" size={20} />
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Role */}
          <div>
            <p className="text-gray-200 font-semibold mb-2">
              Choose account type
            </p>

            <div className="flex gap-4">
              <label className="flex-1 flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-3 cursor-pointer transition">
                <input
                  type="radio"
                  name="role"
                  checked={role === "user"}
                  onChange={() => setRole("user")}
                  className="accent-yellow-400"
                />
                <span className="text-white">User</span>
              </label>

              <label className="flex-1 flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl px-4 py-3 cursor-pointer transition">
                <input
                  type="radio"
                  name="role"
                  checked={role === "admin"}
                  onChange={() => setRole("admin")}
                  className="accent-blue-400"
                />
                <span className="text-white">Admin</span>
              </label>
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 py-3 rounded-xl font-bold transition transform hover:scale-[1.02]"
          >
            Create Account
          </button>
        </form>

        {/* Login */}
        <p className="text-center text-gray-300 mt-6">
          Already have an account?
          <Link
            to="/login"
            className="ml-2 text-yellow-400 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ModernSignUp;

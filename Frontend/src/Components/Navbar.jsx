import { useContext, useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";

import {
  MdVerified,
  MdSearch,
  MdBusiness,
  MdInfo,
  MdLogin,
  MdPersonAdd,
  MdLogout,
  MdMenu,
  MdClose,
  MdDashboard,
} from "react-icons/md";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const {
    backendUrl,
    isLoggedin,
    setIsLoggedin,
    userData,
    setUserData,
    checkAuth,
  } = useContext(AppContent);

  useEffect(() => {
    checkAuth();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(
        backendUrl + "/api/auth/logout",
        {},
        { withCredentials: true },
      );
      setIsLoggedin(false);
      setUserData(null);
    } catch (error) {
      console.error(error);
    }
  };

  const baseLink =
    "flex items-center gap-2 px-2 py-1 text-sm font-medium hover:text-blue-600 transition";

  const activeLink = "text-blue-600 border-b-2 border-blue-600";

  return (
    <nav className="fixed top-0 left-0 w-full bg-white border-b z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4 sm:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <MdVerified className="text-blue-600 text-2xl" />
          <span className="text-lg font-semibold text-gray-800">
            CertVerify
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 text-gray-700">
          <NavLink
            to="/verify"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeLink : ""}`
            }
          >
            <MdSearch /> Verify Certificate
          </NavLink>

          <NavLink
            to="/admin/certificates"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeLink : ""}`
            }
          >
            <MdVerified /> Certificates
          </NavLink>

          {/* STUDENT DASHBOARD */}
          {isLoggedin && userData?.userType === "user" && (
            <NavLink
              to="/student/verify"
              className={({ isActive }) =>
                `${baseLink} ${isActive ? activeLink : ""}`
              }
            >
              <MdDashboard /> Student Dashboard
            </NavLink>
          )}

          {/* ADMIN DASHBOARD */}
          {isLoggedin && userData?.userType === "admin" && (
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `${baseLink} ${isActive ? activeLink : ""}`
              }
            >
              <MdDashboard /> Admin Dashboard
            </NavLink>
          )}

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${baseLink} ${isActive ? activeLink : ""}`
            }
          >
            <MdInfo /> About
          </NavLink>
        </ul>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-3">
          {!isLoggedin ? (
            <>
              <Link
                to="/login"
                className="flex items-center gap-1 px-4 py-2 text-sm border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50"
              >
                <MdLogin /> Login
              </Link>

              <Link
                to="/signup"
                className="flex items-center gap-1 px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <MdPersonAdd /> Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              <MdLogout /> Logout
            </button>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-700"
        >
          {open ? <MdClose /> : <MdMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4">
          <NavLink
            to="/verify"
            onClick={() => setOpen(false)}
            className={baseLink}
          >
            <MdSearch /> Verify Certificate
          </NavLink>

          <NavLink
            to="/certificates"
            onClick={() => setOpen(false)}
            className={baseLink}
          >
            <MdVerified /> Certificates
          </NavLink>

          {/* STUDENT DASHBOARD */}
          {isLoggedin && userData?.role === "user" && (
            <NavLink
              to="/student/dashboard"
              onClick={() => setOpen(false)}
              className={baseLink}
            >
              <MdDashboard /> Student Dashboard
            </NavLink>
          )}

          {/* ADMIN DASHBOARD */}
          {isLoggedin && userData?.role === "admin" && (
            <NavLink
              to="/admin/dashboard"
              onClick={() => setOpen(false)}
              className={baseLink}
            >
              <MdDashboard /> Admin Dashboard
            </NavLink>
          )}

          <NavLink
            to="/about"
            onClick={() => setOpen(false)}
            className={baseLink}
          >
            <MdInfo /> About
          </NavLink>

          <hr />

          {!isLoggedin ? (
            <>
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="block text-center border border-blue-600 text-blue-600 px-4 py-2 rounded-md"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={() => setOpen(false)}
                className="block text-center bg-blue-600 text-white px-4 py-2 rounded-md"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className="w-full bg-red-600 text-white px-4 py-2 rounded-md"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

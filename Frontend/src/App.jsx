import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "../src/Pages/Login";
import ModernSignUp from "../src/Pages/Signup";
import About from "../src/Pages/About";
import Home from "../src/Pages/Home";
import { ToastContainer } from "react-toastify";

import UploadStudents from "./Pages/AdminUpload";
import AdminCertificates from "./Pages/AdminCertificates";
import VerifyCertificate from "./Pages/verifyCertificate";
import AdminDashboard from "./Pages/Admindashboard";
import VerifyStudentCertificate from "./Pages/StudentDashboard";
import EditCertificate from "./Pages/EditCertificate";
import ProtectedRoute from "./Components/ProtectedRoute";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<ModernSignUp />} />
        <Route path="/about" element={<About />} />
        <Route path="/verify" element={<VerifyCertificate />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/upload"
          element={
            <ProtectedRoute allowedRole="admin">
              <UploadStudents />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/certificates"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminCertificates />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/edit-certificate/:certificateId"
          element={
            <ProtectedRoute allowedRole="admin">
              <EditCertificate />
            </ProtectedRoute>
          }
        />

        {/* STUDENT ROUTES */}
        <Route
          path="/student/verify"
          element={
            <ProtectedRoute allowedRole="user">
              <VerifyStudentCertificate />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

export default App;

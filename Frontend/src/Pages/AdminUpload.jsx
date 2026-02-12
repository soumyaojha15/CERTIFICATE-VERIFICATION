import { useState, useContext, useEffect } from "react";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MdCloudUpload,
  MdCheckCircle,
  MdError,
  MdHourglassTop,
} from "react-icons/md";

const UploadStudents = () => {
  const { backendUrl, userData, checkAuth } = useContext(AppContent);

  const [loadingUser, setLoadingUser] = useState(true);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      setLoadingUser(true);
      await checkAuth();
      setLoadingUser(false);
    };
    fetchUser();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleUpload = async () => {
    if (loadingUser) {
      toast.info("Checking user authentication, please wait...");
      return;
    }

    if (!userData || userData.userType !== "admin") {
      toast.error("Only admin can upload certificates");
      return;
    }

    if (!file) {
      toast.error("Please select an Excel file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setUploading(true);
      const { data } = await axios.post(
        backendUrl + "/api/admin/upload-certificates",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      if (data.success) {
        setResult(data);
        toast.success(`Upload successful: ${data.inserted} records inserted`);
        if (data.duplicates.length > 0) {
          toast.info(
            `Duplicate certificate IDs skipped: ${data.duplicates.join(", ")}`,
          );
        }
      } else {
        toast.error(data.message || "Upload failed");
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  // Loading user auth
  if (loadingUser) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg font-medium">
        <MdHourglassTop size={24} className="mr-2 animate-spin" /> Checking
        authentication...
      </div>
    );
  }

  // Access denied for non-admins
  if (!userData || userData.userType !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl font-bold">
        Access Denied — Only Admins can upload student certificates
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Admin Bulk Certificate Upload
        </h2>

        {/* File input */}
        <div className="flex flex-col items-center gap-4">
          <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-400 transition">
            <MdCloudUpload size={48} className="text-blue-500 mb-2" />
            <span className="text-gray-500">
              {file ? file.name : "Click to select Excel file (.xlsx)"}
            </span>
            <input
              type="file"
              accept=".xlsx"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          {/* Upload button */}
          <button
            onClick={handleUpload}
            disabled={uploading || !file}
            className={`w-full py-3 rounded-xl font-bold text-white transition ${
              uploading || !file
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading ? "Uploading..." : "Upload Certificates"}
          </button>
        </div>

        {/* Result display */}
        {result && (
          <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Upload Summary</h3>
            <div className="flex items-center gap-2 text-green-600 mb-1">
              <MdCheckCircle />{" "}
              <span>{result.inserted} certificates inserted successfully</span>
            </div>
            {result.duplicates.length > 0 && (
              <div className="flex flex-col gap-1 text-yellow-600 mt-2">
                <div className="flex items-center gap-2">
                  <MdError /> <span>Duplicate certificate IDs skipped:</span>
                </div>
                <div className="text-sm ml-6 wrap-break-word">
                  {result.duplicates.join(", ")}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        <div className="mt-6 text-gray-500 text-sm">
          <p>
            Ensure your Excel file has the following headers:
            <strong>
              {" "}
              certificateId, studentName, studentEmail, internshipDomain,
              startDate, endDate
            </strong>
          </p>
          <p>Invalid rows or duplicates will be skipped automatically.</p>
        </div>
      </div>
    </div>
  );
};

export default UploadStudents;

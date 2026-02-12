import { useState, useContext } from "react";
import { AppContent } from "../Context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MdCloudUpload,
  MdCheckCircle,
  MdError,
  MdDownload,
  MdVerified,
} from "react-icons/md";

const AdminDashboard = () => {
  const { backendUrl, userData } = useContext(AppContent);
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [verifyId, setVerifyId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [verifying, setVerifying] = useState(false);

  if (!userData || userData.userType !== "admin") {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-md text-center">
          <MdError size={48} className="text-red-500 mx-auto mb-4" />
          <p className="text-xl font-bold text-red-600">Access Denied</p>
          <p className="text-gray-600 mt-2">Admin privileges required</p>
        </div>
      </div>
    );
  }

  const handleViewAllCertificates = () => navigate("/admin/certificates");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setUploadResult(null);
  };

  const handleUpload = async () => {
    if (!file) return toast.error("Select an Excel file");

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
        }
      );

      if (data.success) {
        setUploadResult(data);
        toast.success(`Uploaded ${data.inserted} certificates`);
      } else toast.error(data.message || "Upload failed");
    } catch (error) {
      toast.error(error.response?.data?.message || "Server error");
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!verifyId.trim()) return toast.error("Enter Certificate ID");

    setVerifying(true);
    setCertificate(null);

    try {
      const { data } = await axios.post(
        backendUrl + "/api/student/verify",
        { certificateId: verifyId },
        { withCredentials: true }
      );

      if (data.success) {
        setCertificate(data.certificate);
        toast.success("Certificate found!");
      } else toast.error(data.message || "Certificate not found");
    } catch (error) {
      toast.error(error.response?.data?.message || "Server error");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-500 via-indigo-500 to-purple-500 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">
            Admin Dashboard
          </h1>
          <p className="text-white text-lg">
            Manage certificates and verify authenticity
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Upload Card */}
          <Card title="Upload Certificates" icon={<MdCloudUpload size={28} />} gradient="from-blue-400 to-blue-500">
            <label className="flex flex-col items-center justify-center h-32 md:h-40 w-full border-2 border-dashed border-blue-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-300 bg-blue-50">
              <div className="text-center">
                <MdCloudUpload
                  size={32}
                  className="text-blue-500 mx-auto mb-1 md:mb-2"
                />
                <p className="font-semibold text-gray-700 text-sm md:text-base">
                  {file ? file.name : "Select Excel file"}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 md:mt-1">.xlsx format</p>
              </div>
              <input type="file" accept=".xlsx" className="hidden" onChange={handleFileChange} />
            </label>

            <button
              onClick={handleUpload}
              disabled={uploading || !file}
              className={`w-full mt-4 md:mt-6 py-2 md:py-3 rounded-xl font-bold text-white transition-all duration-300 ${
                uploading || !file
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 active:scale-95"
              }`}
            >
              {uploading ? "Uploading..." : "Upload"}
            </button>

            {uploadResult && (
              <div className="mt-4 md:mt-6 p-3 md:p-4 bg-green-50 border-l-4 border-green-500 rounded-lg space-y-1">
                <p className="flex items-center gap-1 text-green-700 font-semibold text-sm md:text-base">
                  <MdCheckCircle /> {uploadResult.inserted} inserted
                </p>
                {uploadResult.duplicates.length > 0 && (
                  <p className="text-sm text-amber-700 flex items-center gap-1">
                    <MdError size={16} /> {uploadResult.duplicates.length} duplicates skipped
                  </p>
                )}
              </div>
            )}
          </Card>

          {/* Verify Card */}
          <Card title="Verify Certificate" icon={<MdVerified size={28} />} gradient="from-green-400 to-green-500">
            <form onSubmit={handleVerify} className="space-y-3">
              <input
                type="text"
                placeholder="Certificate ID"
                value={verifyId}
                onChange={(e) => setVerifyId(e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 text-gray-700 transition-all"
              />
              <button
                type="submit"
                disabled={verifying}
                className={`w-full py-2 rounded-xl text-white font-bold transition-all duration-300 ${
                  verifying
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 active:scale-95"
                }`}
              >
                {verifying ? "Verifying..." : "Verify"}
              </button>
            </form>

            {certificate && (
              <div className="mt-4 p-3 md:p-4 bg-green-50 rounded-xl space-y-2 border border-green-100 text-sm md:text-base">
                <div className="flex items-start gap-2 pb-2 border-b border-green-200">
                  <MdCheckCircle size={20} className="text-green-600 shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-gray-800">{certificate.studentName}</p>
                    <p className="text-gray-600">{certificate.internshipDomain}</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p>
                    <span className="text-gray-600">ID:</span>{" "}
                    <span className="font-medium">{certificate.certificateId}</span>
                  </p>
                  <p>
                    <span className="text-gray-600">Duration:</span>{" "}
                    <span className="font-medium">
                      {new Date(certificate.startDate).toLocaleDateString()} -{" "}
                      {new Date(certificate.endDate).toLocaleDateString()}
                    </span>
                  </p>
                </div>

                {certificate.pdfPath ? (
                  <a
                    href={backendUrl + certificate.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 mt-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all active:scale-95 text-sm md:text-base"
                  >
                    <MdDownload /> Download PDF
                  </a>
                ) : (
                  <p className="text-amber-600 mt-2 text-sm flex items-center gap-1">
                    <MdError /> PDF pending generation
                  </p>
                )}
              </div>
            )}
          </Card>

          {/* View All Card */}
          <Card title="All Certificates" icon={<MdVerified size={28} />} gradient="from-purple-400 to-purple-500">
            <p className="text-gray-600 text-center mb-3 md:mb-4 text-sm md:text-base">
              View and manage all uploaded certificates
            </p>
            <button
              onClick={handleViewAllCertificates}
              className="w-full py-2 md:py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold transition-all active:scale-95 text-sm md:text-base"
            >
              Get All Certificates
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Card Component
const Card = ({ title, icon, gradient, children }) => (
  <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
    <div className={`p-4 md:p-6 flex items-center gap-3 bg-linear-to-r ${gradient}`}>
      {icon}
      <h2 className="text-lg md:text-2xl font-bold text-white">{title}</h2>
    </div>
    <div className="p-4 md:p-6 flex flex-col gap-3">{children}</div>
  </div>
);

export default AdminDashboard;

import { useState, useContext } from "react";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { MdSearch, MdCheckCircle, MdError, MdDownload } from "react-icons/md";
import Navbar from "../Components/Navbar";

const VerifyStudentCertificate = () => {
  const { backendUrl, userData } = useContext(AppContent);

  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!userData || userData.userType !== "user") {
    return <p className="p-8 text-red-600">Access denied. Students only.</p>;
  }

  // Verify certificate by ID
  const handleVerify = async (e) => {
    e.preventDefault();
    if (!certificateId.trim()) return toast.error("Enter Certificate ID");

    setLoading(true);
    setCertificate(null);

    try {
      const { data } = await axios.post(
        backendUrl + "/api/student/verify",
        { certificateId },
        { withCredentials: true }
      );

      if (data.success) {
        setCertificate(data.certificate);
        toast.success("Certificate found!");
      } else {
        toast.error(data.message || "Certificate not found");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Navbar */}
      <Navbar />

      <section className="relative pt-24 min-h-screen bg-linear-to-br from-blue-700 via-indigo-700 to-purple-800 text-white flex flex-col justify-center items-center px-6">
        <div className="max-w-4xl text-center">
          {/* Header */}
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
            <span className="text-white">Verify</span>{" "}
            <span className="text-yellow-300">Your Certificate</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl mb-12">
            Get your certificate using your Certificate
            ID
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleVerify}
            className="flex flex-col md:flex-row gap-4 justify-center items-center mb-12"
          >
            <input
              type="text"
              placeholder="Enter Certificate ID..."
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
              className="w-full md:w-96 px-5 py-4 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 placeholder-white/70 text-white focus:ring-2 focus:ring-yellow-300 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className={`px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-yellow-400 hover:bg-yellow-300 hover:scale-105"
              }`}
            >
              {loading ? "Verifying..." : <MdSearch size={24} />}
            </button>
          </form>

          {/* Certificate Result */}
          {certificate && (
            <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 shadow-2xl max-w-lg mx-auto animate-fadeIn">
              {/* Verified Badge */}
              <div className="flex items-center justify-center gap-3 text-green-600 font-bold text-xl mb-6">
                <MdCheckCircle size={28} />
                Certificate Verified Successfully
              </div>

              {/* Certificate Details */}
              <div className="space-y-4 text-white text-lg font-medium">
                <Detail
                  label="Certificate ID"
                  value={certificate.certificateId}
                />
                <Detail label="Student Name" value={certificate.studentName} />
                <Detail label="Email" value={certificate.studentEmail} />
                <Detail
                  label="Internship Domain"
                  value={certificate.internshipDomain}
                />
                <Detail
                  label="Duration"
                  value={`${new Date(certificate.startDate).toLocaleDateString()} - ${new Date(certificate.endDate).toLocaleDateString()}`}
                />
              </div>

              {/* Download Button */}
              <div className="mt-8 flex justify-center">
                {certificate.pdfPath ? (
                  <a
                    href={backendUrl + certificate.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-linear-to-r from-green-500 to-emerald-600 hover:scale-105 text-white py-4 px-8 rounded-xl font-semibold transition-all shadow-lg"
                  >
                    <MdDownload size={22} />
                    Download Certificate
                  </a>
                ) : (
                  <div className="flex items-center gap-2 text-yellow-300 font-medium">
                    <MdError size={20} />
                    Certificate PDF not generated yet
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

// Detail component
const Detail = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-white/80">{label}:</span>
    <span className="text-white font-semibold">{value}</span>
  </div>
);

export default VerifyStudentCertificate;

import { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AppContent } from "../Context/AppContext";
import { toast } from "react-toastify";
import {
  MdPictureAsPdf,
  MdCheckCircle,
  MdEdit,
} from "react-icons/md";
import { useNavigate } from "react-router-dom";

const AdminCertificates = () => {
  const navigate = useNavigate();
  const { backendUrl, userData } = useContext(AppContent);

  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generatingId, setGeneratingId] = useState(null);

  const fetchCertificates = async () => {
    if (!userData) return;

    try {
      const { data } = await axios.get(
        backendUrl + "/api/admin/all-certificates",
        { withCredentials: true }
      );

      if (data.success) setCertificates(data.certificates);
      else toast.error(data.message);
    } catch (err) {
      toast.error("Failed to load certificates");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, [userData]);

  const handleGenerate = async (certificateId) => {
    setGeneratingId(certificateId);
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/generate",
        { certificateId },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("PDF generated");
        setCertificates((prev) =>
          prev.map((c) =>
            c.certificateId === certificateId
              ? { ...c, pdfPath: data.pdfPath }
              : c
          )
        );
      } else toast.error(data.message);
    } catch {
      toast.error("PDF generation failed");
    } finally {
      setGeneratingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-400 via-indigo-400 to-purple-400 px-4 md:px-8 py-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-3xl font-extrabold text-white">
          Certificate Management
        </h2>
        <p className="text-white">
          Manage, edit and generate certificates
        </p>
      </div>

      {loading ? (
        <p className="text-gray-600">Loading certificates...</p>
      ) : certificates.length === 0 ? (
        <p className="text-gray-600">No certificates available.</p>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden md:block overflow-x-auto bg-white rounded-xl shadow">
            <table className="min-w-full">
              <thead className="bg-gray-100 text-gray-700 text-sm">
                <tr>
                  <th className="px-4 py-3 text-left">Certificate ID</th>
                  <th className="px-4 py-3 text-left">Student Name</th>
                  <th className="px-4 py-3 text-left">Domain</th>
                  <th className="px-4 py-3 text-left">Duration</th>
                  <th className="px-4 py-3 text-left">Status</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {certificates.map((cert) => (
                  <tr
                    key={cert.certificateId}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">
                      {cert.certificateId}
                    </td>
                    <td className="px-4 py-3 font-semibold">
                      {cert.studentName}
                    </td>
                    <td className="px-4 py-3">{cert.internshipDomain}</td>
                    <td className="px-4 py-3 text-sm">
                      {new Date(cert.startDate).toLocaleDateString()} –{" "}
                      {new Date(cert.endDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {cert.pdfPath ? (
                        <span className="flex items-center gap-1 text-green-600 font-semibold">
                          <MdCheckCircle /> Generated
                        </span>
                      ) : (
                        <span className="text-yellow-600 font-semibold">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <ActionButtons
                        cert={cert}
                        backendUrl={backendUrl}
                        generatingId={generatingId}
                        onGenerate={handleGenerate}
                        onEdit={() =>
                          navigate(
                            `/admin/edit-certificate/${cert.certificateId}`
                          )
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {certificates.map((cert) => (
              <div
                key={cert.certificateId}
                className="bg-white rounded-xl shadow p-4"
              >
                <div className="font-bold text-lg mb-2">
                  {cert.studentName}
                </div>

                <Info label="Certificate ID" value={cert.certificateId} />
                <Info label="Domain" value={cert.internshipDomain} />
                <Info
                  label="Duration"
                  value={`${new Date(
                    cert.startDate
                  ).toLocaleDateString()} – ${new Date(
                    cert.endDate
                  ).toLocaleDateString()}`}
                />

                <div className="mt-4">
                  <ActionButtons
                    cert={cert}
                    backendUrl={backendUrl}
                    generatingId={generatingId}
                    onGenerate={handleGenerate}
                    onEdit={() =>
                      navigate(
                        `/admin/edit-certificate/${cert.certificateId}`
                      )
                    }
                    mobile
                  />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ActionButtons = ({
  cert,
  backendUrl,
  generatingId,
  onGenerate,
  onEdit,
  mobile,
}) => (
  <div className={`flex gap-2 ${mobile ? "flex-col" : ""}`}>
    <button
      onClick={() => onGenerate(cert.certificateId)}
      disabled={generatingId === cert.certificateId}
      className={`flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-white font-semibold ${
        generatingId === cert.certificateId
          ? "bg-gray-400"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      <MdPictureAsPdf />
      {generatingId === cert.certificateId
        ? "Generating..."
        : cert.pdfPath
        ? "Regenerate PDF"
        : "Generate PDF"}
    </button>

    {cert.pdfPath && (
      <a
        href={backendUrl + cert.pdfPath}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
      >
        <MdCheckCircle /> Download
      </a>
    )}

    <button
      onClick={onEdit}
      className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white font-semibold"
    >
      <MdEdit /> Edit
    </button>
  </div>
);

const Info = ({ label, value }) => (
  <div className="flex justify-between text-sm border-b py-1">
    <span className="text-gray-500">{label}</span>
    <span className="font-medium text-gray-800">{value}</span>
  </div>
);

export default AdminCertificates;

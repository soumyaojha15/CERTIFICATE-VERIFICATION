import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AppContent } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const EditCertificate = () => {
  const { backendUrl } = useContext(AppContent);
  const { certificateId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    studentName: "",
    studentEmail: "",
    internshipDomain: "",
    startDate: "",
    endDate: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch certificate details
  useEffect(() => {
    const fetchCertificate = async () => {
      try {
        const { data } = await axios.get(
          `${backendUrl}/api/admin/certificate/${certificateId}`,
          { withCredentials: true }
        );

        if (data.success) {
          const cert = data.certificate;
          setForm({
            studentName: cert.studentName,
            studentEmail: cert.studentEmail,
            internshipDomain: cert.internshipDomain,
            startDate: cert.startDate.split("T")[0],
            endDate: cert.endDate.split("T")[0],
          });
        } else {
          toast.error(data.message || "Certificate not found");
          navigate("/admin/certificates");
        }
      } catch (err) {
        toast.error("Server error");
        navigate("/admin/certificates");
      } finally {
        setLoading(false);
      }
    };

    fetchCertificate();
  }, [certificateId, backendUrl, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/admin/certificate/update`,
        { certificateId, ...form },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Certificate updated successfully!");
        navigate("/admin/certificates");
      } else {
        toast.error(data.message || "Update failed");
      }
    } catch (err) {
      toast.error("Server error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="p-6">Loading certificate...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center items-start pt-12">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Edit Certificate</h2>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            name="studentName"
            value={form.studentName}
            onChange={handleChange}
            placeholder="Student Name"
            className="px-3 py-2 border rounded-lg w-full"
          />
          <input
            type="email"
            name="studentEmail"
            value={form.studentEmail}
            onChange={handleChange}
            placeholder="Student Email"
            className="px-3 py-2 border rounded-lg w-full"
          />
          <input
            type="text"
            name="internshipDomain"
            value={form.internshipDomain}
            onChange={handleChange}
            placeholder="Internship Domain"
            className="px-3 py-2 border rounded-lg w-full"
          />
          <div className="flex gap-2">
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="px-3 py-2 border rounded-lg w-1/2"
            />
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="px-3 py-2 border rounded-lg w-1/2"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={() => navigate("/admin/certificates")}
            className="px-4 py-2 rounded-lg bg-gray-400 hover:bg-gray-500 text-white font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className={`px-4 py-2 rounded-lg text-white font-semibold ${
              saving ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditCertificate;

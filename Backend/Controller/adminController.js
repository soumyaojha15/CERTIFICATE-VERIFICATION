
import CertificateModel from "../Model/certificateModel.js";

// Get Certifiicate
export const getCertificateById = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await CertificateModel.findOne({ certificateId });

    if (!certificate) {
      return res.status(404).json({ success: false, message: "Certificate not found" });
    }

    res.status(200).json({ success: true, certificate });
  } catch (error) {
    console.error("Get certificate error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Update Certificate
export const updateCertificate = async (req, res) => {
  try {
    const { certificateId, studentName, studentEmail, internshipDomain, startDate, endDate } = req.body;

    const certificate = await CertificateModel.findOne({ certificateId });
    if (!certificate) {
      return res.status(404).json({ success: false, message: "Certificate not found" });
    }

    // Update fields
    certificate.studentName = studentName;
    certificate.studentEmail = studentEmail;
    certificate.internshipDomain = internshipDomain;
    certificate.startDate = new Date(startDate);
    certificate.endDate = new Date(endDate);

    await certificate.save();

    res.status(200).json({ success: true, message: "Certificate updated successfully" });
  } catch (error) {
    console.error("Update certificate error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

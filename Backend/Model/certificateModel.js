import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    certificateId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    studentName: {
      type: String,
      required: true,
    },
    internshipDomain: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    issuedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pdfPath: {
      type: String, // path to the generated certificate PDF
      default: "",
    },
  },
  { timestamps: true }
);

const CertificateModel =
  mongoose.models.Certificate ||
  mongoose.model("Certificate", certificateSchema);

export default CertificateModel;

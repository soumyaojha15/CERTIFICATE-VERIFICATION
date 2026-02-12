import XLSX from "xlsx";
import CertificateModel from "../Model/certificateModel.js";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

// Bulk Upload
const parseExcelDate = (value) => {
  if (typeof value === "number") {
    return new Date((value - 25569) * 86400 * 1000);
  }
  return new Date(value);
};

export const uploadCertificates = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Excel file is required",
      });
    }

    const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    if (sheetData.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Excel sheet is empty",
      });
    }

    const certificates = [];
    const duplicateIds = [];
    const skippedRows = [];

    for (let i = 0; i < sheetData.length; i++) {
      const row = sheetData[i];

      const certificateId = row["CertificateID"];
      const studentName = row["StudentName"];
      const internshipDomain = row["InternshipDomain"];
      const startDate = row["StartDate"];
      const endDate = row["EndDate"];

      if (
        !certificateId ||
        !studentName ||
        !internshipDomain ||
        !startDate ||
        !endDate
      ) {
        skippedRows.push(i + 2);
        continue;
      }

      const exists = await CertificateModel.findOne({ certificateId });
      if (exists) {
        duplicateIds.push(certificateId);
        continue;
      }

      certificates.push({
        certificateId: certificateId.toString(),
        studentName,
        internshipDomain,
        startDate: parseExcelDate(startDate),
        endDate: parseExcelDate(endDate),
        issuedBy: req.userId,
      });
    }

    if (certificates.length > 0) {
      await CertificateModel.insertMany(certificates);
    }

    return res.status(201).json({
      success: true,
      message: "Certificates uploaded successfully",
      inserted: certificates.length,
      duplicates: duplicateIds,
      skippedRows,
    });
  } catch (error) {
    console.error("Excel upload error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during upload",
    });
  }
};

// Generate Certificates

export const generateCertificate = async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate ID is required" });
    }

    const certificate = await CertificateModel.findOne({ certificateId });
    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }

    const startDate = new Date(certificate.startDate).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      },
    );
    const endDate = new Date(certificate.endDate).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const pdfDoc = new PDFDocument({
      size: "A4",
      layout: "landscape",
      margin: 0,
    });

    const pdfDir = path.join(process.cwd(), "certificates");
    if (!fs.existsSync(pdfDir)) fs.mkdirSync(pdfDir);

    const pdfPath = path.join(pdfDir, `${certificate.certificateId}.pdf`);
    const writeStream = fs.createWriteStream(pdfPath);
    pdfDoc.pipe(writeStream);

    const pageWidth = pdfDoc.page.width;
    const pageHeight = pdfDoc.page.height;
    const outerMargin = 30;
    const innerMargin = 50;

    // Background colour
    pdfDoc.rect(0, 0, pageWidth, pageHeight).fill("#E3F2FD");

    // Double Border
    pdfDoc
      .rect(
        outerMargin,
        outerMargin,
        pageWidth - 2 * outerMargin,
        pageHeight - 2 * outerMargin,
      )
      .lineWidth(5)
      .strokeColor("#00796b")
      .stroke();

    pdfDoc
      .rect(
        innerMargin,
        innerMargin,
        pageWidth - 2 * innerMargin,
        pageHeight - 2 * innerMargin,
      )
      .lineWidth(2)
      .strokeColor("#004d40")
      .stroke();

    // Ribbon
    const ribbonWidth = 300;
    const ribbonHeight = 30;
    const ribbonX = (pageWidth - ribbonWidth) / 2;
    const ribbonY = 40;
    pdfDoc.rect(ribbonX, ribbonY, ribbonWidth, ribbonHeight).fill("#004d40");

    pdfDoc
      .font("Times-Bold")
      .fontSize(18)
      .fillColor("#fff")
      .text("EXCELLENCE AWARD", ribbonX, ribbonY + 6, {
        width: ribbonWidth,
        align: "center",
        underline: false,
      });

    // Main Title
    let currentY = 140;
    pdfDoc
      .font("Times-Bold")
      .fontSize(42)
      .fillColor("#00796b")
      .text("Certificate of Achievement", 0, currentY, {
        align: "center",
        underline: false,
      });

    currentY += 80;

    // Subtitle
    pdfDoc
      .font("Times-Roman")
      .fontSize(22)
      .fillColor("#004d40")
      .text("This certificate is proudly presented to", 0, currentY, {
        align: "center",
        underline: false,
      });

    currentY += 50;

    // Student Name
    pdfDoc
      .font("Times-Bold")
      .fontSize(38)
      .fillColor("#ff8f00")
      .text(certificate.studentName, 0, currentY, {
        align: "center",
        underline: false,
      });

    currentY += 60;

    // Description
    pdfDoc
      .font("Times-Italic")
      .fontSize(20)
      .fillColor("#004d40")
      .text(
        `For outstanding performance in the internship on "${certificate.internshipDomain}"`,
        0,
        currentY,
        {
          align: "center",
          underline: false,
        },
      );

    currentY += 40;

    // Duration
    pdfDoc
      .font("Times-Roman")
      .fontSize(18)
      .fillColor("#00796b")
      .text(`Duration: ${startDate} - ${endDate}`, 0, currentY, {
        align: "center",
        underline: false,
      });

    currentY += 30;

    // Under guidance of mentors
    pdfDoc
      .font("Times-Italic")
      .fontSize(18)
      .fillColor("#374151")
      .text("Under the guidance of mentors", 0, currentY, {
        align: "center",
        underline: false,
      });

    currentY += 50;

    // Decorative line
    pdfDoc
      .moveTo(innerMargin + 50, currentY)
      .lineTo(pageWidth - innerMargin - 50, currentY)
      .lineWidth(1.5)
      .strokeColor("#00796b")
      .stroke();

    // Signature
    const signatureY = pageHeight - 100;
    const signatureX = innerMargin + 40;
    const signatureWidth = 200;

    pdfDoc
      .moveTo(signatureX, signatureY)
      .lineTo(signatureX + signatureWidth, signatureY)
      .strokeColor("#004d40")
      .lineWidth(1.5)
      .stroke();

    pdfDoc
      .font("Times-Roman")
      .fontSize(16)
      .fillColor("#004d40")
      .text("Authorized Signature", signatureX + 20, signatureY + 8, {
        underline: false,
      });

    // Certificate ID
    const idX = pageWidth - innerMargin - 230;
    pdfDoc
      .fontSize(12)
      .fillColor("#555")
      .text(
        `Certificate ID: ${certificate.certificateId}`,
        idX,
        signatureY + 8,
        { underline: false },
      );

    pdfDoc.end();

    writeStream.on("finish", async () => {
      certificate.pdfPath = `/certificates/${certificate.certificateId}.pdf`;
      await certificate.save();

      return res.status(200).json({
        success: true,
        message: "Certificate generated successfully",
        pdfPath: certificate.pdfPath,
      });
    });

    writeStream.on("error", (err) => {
      console.error("PDF generation error", err);
      return res
        .status(500)
        .json({ success: false, message: "PDF generation failed" });
    });
  } catch (error) {
    console.error("Certificate generation error", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// get All Certificates
export const getAllCertificates = async (req, res) => {
  try {
    const certificates = await CertificateModel.find({ issuedBy: req.userId });
    return res.status(200).json({ success: true, certificates });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Student certificate verification by ID
export const verifyCertificate = async (req, res) => {
  try {
    const { certificateId } = req.body;

    if (!certificateId) {
      return res
        .status(400)
        .json({ success: false, message: "Certificate ID is required" });
    }

    const certificate = await CertificateModel.findOne({ certificateId });

    if (!certificate) {
      return res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }

    return res.status(200).json({
      success: true,
      certificate: {
        certificateId: certificate.certificateId,
        studentName: certificate.studentName,
        studentEmail: certificate.studentEmail,
        internshipDomain: certificate.internshipDomain,
        startDate: certificate.startDate,
        endDate: certificate.endDate,
        issuedBy: certificate.issuedBy,
        pdfPath: certificate.pdfPath || null,
      },
    });
  } catch (error) {
    console.error("Certificate verification error:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

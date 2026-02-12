import express from "express";
import multer from "multer";
import userAuth from "../Middleware/userAuth.js";
import adminAuth from "../Middleware/AdminAuthMidleWare.js";
import { uploadCertificates, generateCertificate, getAllCertificates } from "../Controller/certificateController.js";
import { getCertificateById, updateCertificate } from "../Controller/adminController.js";
const adminrouter = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

//Bulk Upload
adminrouter.post(
  "/upload-certificates",
  userAuth,
  adminAuth,
  upload.single("file"),
  uploadCertificates
);

// Generate Certificate PDF 
adminrouter.post(
  "/generate",
  userAuth,
  adminAuth,
  generateCertificate
);
adminrouter.get("/all-certificates", userAuth, adminAuth, getAllCertificates);
adminrouter.get("/certificate/:certificateId", userAuth, adminAuth, getCertificateById);
adminrouter.put("/certificate/update", userAuth, adminAuth, updateCertificate);

export default adminrouter;

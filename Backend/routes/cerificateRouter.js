import { verifyCertificate } from "../Controller/certificateController.js";
import express from "express";
const studentRouter = express.Router();

studentRouter.post("/verify", verifyCertificate);

export default studentRouter;

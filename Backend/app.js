import express from "express";
import connectDB from "./config/mongodb.js";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import authRouter from "./routes/authRouter.js";
import userRouter from "./routes/userRourter.js";
import adminRouter from "./routes/admin.js";
import studentRouter from "./routes/cerificateRouter.js";
import userAuth from "./Middleware/userAuth.js";

dotenv.config();

const app = express();
connectDB();

const allowedOrigins = ["http://localhost:5173"];

app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: allowedOrigins, credentials: true }));

app.get("/", (req, res) => {
  res.send("Hello World! from soumya");
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/student", studentRouter);

app.get("/certificates/:filename", userAuth, (req, res) => {
  const filePath = path.join(
    process.cwd(),
    "certificates",
    req.params.filename,
  );

  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("File download error:", err);
      res
        .status(404)
        .json({ success: false, message: "Certificate not found" });
    }
  });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

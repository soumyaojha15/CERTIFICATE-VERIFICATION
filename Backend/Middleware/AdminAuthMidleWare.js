import UserModel from "../Model/userModel.js";

const adminAuth = async (req, res, next) => {
  try {
    const admin = await UserModel.findById(req.userId);

    if (!admin || admin.userType !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Authorization failed",
    });
  }
};

export default adminAuth;

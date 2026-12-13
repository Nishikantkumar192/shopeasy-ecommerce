const express = require("express");
const {
  register,
  login,
  logout,
  isLoggedIn,
  forgetPassword,
  sendOtp,
  updateUserDetails,
} = require("../controller/auth_controller");
const { isUserExist,isEmailTokenExist, Rate_Limiter } = require("../middleware");
const router = express.Router();

router.get("/isLoggedIn", isUserExist, isLoggedIn);
router.get("/UserExist", isUserExist);
router.put("/update-profile",isUserExist,updateUserDetails);
router.post("/register", register);
router.post("/login",Rate_Limiter, login);
router.get("/logout", logout);
router.post("/sendOtp",Rate_Limiter, sendOtp);
router.post("/forget-password",isEmailTokenExist,forgetPassword);
module.exports = router;

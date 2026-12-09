const User = require("../models/user.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../config/nodemailer.js");
const { wrapAsync } = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");

module.exports.register = wrapAsync(async (req, res, next) => {
  const { username, email, password } = req.body;
  const user = await User.findOne({ email });
  if (user) {
    return next(
      new ExpressError(
        409,
        "An account with this email already exists. Please use another email.",
      ),
    );
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({
    username,
    email,
    password: hashedPassword,
  });
  await newUser.save();
  const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
    expiresIn: "14d",
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 14 * 24 * 60 * 60 * 1000,
  });
  const emailSend = {
    from: `ShopEasy Team <${process.env.SENDER_EMAIL}>`,
    to: email,
    subject: "Welcome to ShopEasy – Your Account Has Been Created",
    html: `
    <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 30px;">
      <div style="max-width: 500px; margin: auto; background: #ffffff; padding: 30px; border-radius: 10px;">

        <h1 style="color: #2563eb; text-align: center;">
          ShopEasy
        </h1>

        <h2 style="color: #333333;">
          Welcome Aboard!
        </h2>u

        <p style="color: #555555; font-size: 15px; line-height: 1.6;">
          Thank you for joining <strong>ShopEasy</strong>!
          Your account has been successfully created, and you're now logged in.
        </p>

        <p style="color: #555555; font-size: 15px; line-height: 1.6;">
          Just one more step! Please verify your email address
          to activate your account and enjoy a seamless shopping experience.
        </p>

        <hr style="border: none; border-top: 1px solid #eeeeee; margin: 25px 0;">

        <p style="color: #777777; font-size: 13px; text-align: center;">
          If you didn't create this account, please ignore this email.
        </p>

        <p style="color: #333333; text-align: center; font-weight: bold;">
          Happy Shopping!<br>
          Team ShopEasy
        </p>

      </div>
    </div>
  `,
  };
  await transporter.sendMail(emailSend);
  return res.json({
    success: true,
    message: "You have registered successfully",
    user: newUser,
  });
});

module.exports.login = wrapAsync(async (req, res, next) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return next(new ExpressError(401, "Invalid Credentials"));
  }
  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) {
    return next(new ExpressError(401, "Invalid Credentials"));
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "14d",
  });
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 14 * 24 * 60 * 60 * 1000,
  });
  return res.json({ success: true, message: "Logged-in successfully", user });
});

module.exports.logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  return res.json({ success: true, message: "Logout successfully" });
};

module.exports.sendOtp = wrapAsync(async (req, res, next) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) next(new ExpressError(404, "User not found"));
  const emailToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "5m",
  });
  res.cookie("emailToken", emailToken, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 5 * 60 * 1000,
  });
  const otp = Math.floor(100000 + Math.random() * 900000);
  const hashedOtp= await bcrypt.hash(otp.toString(),10);
  user.resetOtp = hashedOtp;
  await user.save();
  await transporter.sendMail({
    from: process.env.SENDER_EMAIL,
    to: email,
    subject: "Secure Password Reset Code",
    html: `
    <h2>Password Reset Request</h2>
    <p>
        For your security, use the following OTP to reset your password:
    </p>
    <h2>OTP: ${otp}</h2>
    <p>
        This OTP is valid for 5 minutes and should not be shared with anyone.
    </p>
    <p>
        If you did not initiate this request, please contact support immediately.
    </p>
    <p>
        Best regards,<br>
        ShopEasy Team
    </p>
`,
  });
  res.json({ success: true, message: "OTP send successfully" });
});

module.exports.forgetPassword = wrapAsync(async (req, res, next) => {
  const userId = req.user.id; //id of user which has requested for forget password
  const user = await User.findById(userId);
  const { otp, password } = req.body;
  if (user.resetOtp === "")
    return next(new ExpressError(403, "Invalid OTP"));
  const isMatched=await bcrypt.compare(otp.toString(),user.resetOtp);
  if(!isMatched) return next(new ExpressError(403,"Invalid OTP"));
  const hashedPassword = await bcrypt.hash(password, 10);
  user.resetOtp = "";
  user.password = hashedPassword;
  await user.save();
  res.clearCookie("emailToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });
  return res.json({ success: true, message: "Password changed successfully" });
});

module.exports.isLoggedIn = wrapAsync(async (req, res) => {
  const { userId, loginUser } = req.user;
  let user = null;
  if (loginUser === "user") user = await User.findById(userId);
  else {
    user = {
      userId,
      username: "Guest",
      role: "guest",
    };
  }
  return res.json({ success: true, user });
});

module.exports.updateUserDetails = async (req, res, next) => {
  try {
    const { userId, loginUser } = req.user;

    if (loginUser !== "user") {
      return next(new ExpressError(403, "Permission Denied"));
    }

    const { phone_no, address } = req.body;
    if (!phone_no?.trim() || !address?.trim()) {
      return next(
        new ExpressError(400, "Phone number and address are required"),
      );
    }

    const user = await User.findById(userId);

    if (!user) {
      return next(new ExpressError(404, "User not found"));
    }

    user.phone_no = phone_no.trim();
    user.address = address.trim();

    await user.save();

    return res.json({
      status: true,
      message: "Details updated successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};

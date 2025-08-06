import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/forgot-password", {
        email,
      });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to send OTP");
    }
  };

  const handleResetPassword = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/reset-password", {
        email,
        otp,
        new_password: newPassword,
      });
      setMessage(res.data.message);
      setTimeout(() => {
        navigate("/admin-login");
      }, 2000);
    } catch (err) {
      setMessage(err.response?.data?.error || "Password reset failed");
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/hand.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-10"></div>

      {/* Main Content */}
      <div className="relative z-20 flex items-center justify-center h-full px-4">
        <div className="w-full max-w-md p-6 bg-white bg-opacity-90 rounded-2xl shadow-lg space-y-6">
          <h2 className="text-2xl font-bold text-center text-gray-800">Forgot Password</h2>

          {step === 1 && (
            <>
              <p className="text-sm text-gray-600 text-center">
                Enter your admin email to receive a reset OTP.
              </p>
              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={handleSendOtp}
                className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Send OTP
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <p className="text-sm text-gray-600 text-center">
                Enter the OTP and your new password.
              </p>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                onClick={handleResetPassword}
                className="w-full p-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
              >
                Reset Password
              </button>
            </>
          )}

          {message && (
            <p
              className={`text-center text-sm ${
                message.toLowerCase().includes("success")
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          <div className="text-center mt-2">
            <button
              onClick={() => navigate("/admin-login")}
              className="text-sm text-blue-600 hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminForgotPassword;

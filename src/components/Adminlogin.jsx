import React, { useState } from "react";
import axios from "axios";
axios.defaults.withCredentials = true; // ✅ Add this line!
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1); // 1 = login, 2 = enter OTP
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/admin/login", {
        email,
        password,
      });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      setMessage(err.response?.data?.error || "Login error");
    }
  };

  const handleVerifyOtp = async () => {
    try {
     const res = await axios.post(
  "http://localhost:5000/api/admin/verify-otp",
  { email, otp },
  { withCredentials: true }  // optional, but explicit
);

      setMessage(res.data.message);
      setLoggedIn(true);
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/staff-dashboard");
    } catch (err) {
      setMessage(err.response?.data?.error || "OTP verification failed");
    }
  };

  const handleLogout = async () => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/admin/logout",
      { email },
      { withCredentials: true } // ✅ ensure session is cleared
    );
    setMessage(res.data.message);
    setLoggedIn(false);
    setStep(1);
    setPassword("");
    setOtp("");
    localStorage.removeItem("adminLoggedIn");
  } catch (err) {
    setMessage(err.response?.data?.error || "Logout failed");
  }
};


  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/videos/hand.mp4"
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-10" />

      {/* Login Card */}
      <div className="relative z-20 flex items-center justify-center h-full">
        <div className="w-full max-w-md p-6 bg-white bg-opacity-90 backdrop-blur-md rounded-2xl shadow-2xl space-y-4">
          <h2 className="text-2xl font-bold text-center text-gray-800">Admin Login</h2>

          {!loggedIn && step === 1 && (
            <>
              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="password"
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
              />

              <div className="flex justify-between text-sm mt-1">
                <span></span>
                <button
                  onClick={() => navigate("/admin-forgot-password")}
                  className="text-blue-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full mt-3 p-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Send OTP
              </button>
            </>
          )}

          {!loggedIn && step === 2 && (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <button
                onClick={handleVerifyOtp}
                className="w-full p-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Verify OTP & Login
              </button>
            </>
          )}

          {loggedIn && (
            <>
              <p className="text-green-700 text-center font-semibold">✅ Admin logged in</p>
              <button
                onClick={handleLogout}
                className="w-full p-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Logout
              </button>
            </>
          )}

          {message && <p className="text-center text-sm text-gray-700">{message}</p>}
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

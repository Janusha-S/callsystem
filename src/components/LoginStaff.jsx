import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function StaffLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
  
    try {
    const res = await fetch('http://localhost:5000/api/staff/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  credentials: 'include',   // <-- ADD THIS LINE
  body: JSON.stringify({
    username: form.username.trim(),
    password: form.password.trim(),
  }),
});

  
      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('staff_username', form.username.trim());  // Save username here
        
        setMessage('Login successful!');
        navigate('/staff-board');
      } else {
        setMessage(data.error || 'Login failed');
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <div className="page-container">
      {/* Background Video */}
      <video
        className="background-video"
        autoPlay
        muted
        loop
        playsInline
        src="/videos/hand.mp4"
        type="video/mp4"
      />

      {/* Dark overlay to improve text visibility */}
      <div className="overlay" />

      {/* Login Box */}
      <div className="login-container" role="main" aria-label="Staff Login Form">
        <h2>Staff Login</h2>
        {message && <p className="message" role="alert">{message}</p>}

        <form onSubmit={handleLogin} className="form">
          <div className="input-group">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              placeholder="Enter your username"
              autoComplete="username"
              aria-required="true"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              autoComplete="current-password"
              aria-required="true"
            />
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Admin Login Link */}
        <p className="admin-link">
          <Link to="/admin-login">Login as Admin</Link>
        </p>
      </div>

      <style>{`
        .page-container {
          position: relative;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #c0392b;
        }

        .background-video {
          position: fixed;
          top: 50%;
          left: 50%;
          min-width: 100%;
          min-height: 100%;
          width: auto;
          height: auto;
          z-index: -2;
          transform: translate(-50%, -50%);
          object-fit: cover;
          filter: brightness(0.5);
        }

        .overlay {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(57, 43, 43, 0.6);
          z-index: -1;
        }

        .login-container {
          background-color: rgba(91, 80, 80, 0.95);
          padding: 40px 50px;
          border-radius: 16px;
          box-shadow: 0 8px 40px rgba(158, 138, 138, 0.45);
          width: 380px;
          max-width: 90vw;
          text-align: center;
          color: rgb(133, 111, 109);
          z-index: 1;
          user-select: none;
        }

        h2 {
          margin-bottom: 30px;
          font-weight: 700;
          font-size: 32px;
          letter-spacing: 1.3px;
          color: rgb(240, 238, 238);
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 22px;
          text-align: left;
        }

        .input-group label {
          display: block;
          margin-bottom: 6px;
          font-weight: 700;
          color: rgb(236, 234, 234);
          user-select: text;
        }

        input[type="text"],
        input[type="password"] {
          width: 100%;
          padding: 14px 16px;
          font-size: 16px;
          border: 2.5px solid #e74c3c;
          border-radius: 12px;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
          box-sizing: border-box;
          user-select: text;
        }

        input[type="text"]:focus,
        input[type="password"]:focus {
          outline: none;
          border-color: #c0392b;
          box-shadow: 0 0 12px rgba(192, 57, 43, 0.6);
          background-color: #fff;
        }

        .btn {
          padding: 16px;
          background-color: #c0392b;
          border: none;
          border-radius: 14px;
          color: white;
          font-weight: 800;
          font-size: 18px;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.15s ease;
          user-select: none;
        }

        .btn:hover:not(:disabled) {
          background-color: #922b21;
          transform: scale(1.03);
        }

        .btn:disabled {
          background-color: #e6a19a;
          cursor: not-allowed;
        }

        .message {
          margin-bottom: 20px;
          padding: 14px;
          border-radius: 12px;
          background-color: #f8d7da;
          color: #721c24;
          font-weight: 700;
          text-align: center;
          user-select: none;
        }

        .admin-link {
          margin-top: 20px;
          font-size: 15px;
          color: #eee;
        }

        .admin-link a {
          color: #ffffff;
          text-decoration: underline;
        }

        @media (max-width: 440px) {
          .login-container {
            width: 90%;
            padding: 30px 25px;
          }
          h2 {
            font-size: 26px;
          }
          .btn {
            font-size: 16px;
            padding: 14px;
          }
        }
      `}</style>
    </div>
  );
}

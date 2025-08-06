import React, { useState } from 'react';

export default function StaffRegister() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
    role: 'staff', // default role
  });

  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username || !form.password || !form.email) {
      setMessage('All fields are required');
      return;
    }

    try {
      const res = await fetch('http://localhost:3003/api/staff/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Registration successful! Wait for admin approval.');
        setForm({ username: '', password: '', email: '', role: 'staff' });
      } else {
        setMessage(data.error || 'Registration failed');
      }
    } catch (error) {
      setMessage('Error: ' + error.message);
    }
  };

  return (
    <div className="register-container">
      <h2>Staff Register</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit} className="form">
        <div className="input-group">
          <label>Username:</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            placeholder="Enter username"
            required
          />
        </div>
        <div className="input-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>
        <div className="input-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
        </div>
        <button type="submit" className="btn">Register</button>
      </form>
      <p className="login-link">
        Already have an account?{' '}
        <a href="/login-staff">Login here</a>
      </p>

      <style>{`
        .register-container {
          max-width: 400px;
          margin: 50px auto;
          padding: 30px;
          border-radius: 10px;
          background-color: #fff0f0;
          box-shadow: 0 4px 12px rgba(255, 0, 0, 0.2);
          font-family: Arial, sans-serif;
          color: #8b0000;
        }

        h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #b22222;
        }

        .form {
          display: flex;
          flex-direction: column;
        }

        .input-group {
          margin-bottom: 15px;
          display: flex;
          flex-direction: column;
        }

        label {
          margin-bottom: 5px;
          font-weight: 600;
        }

        input[type="text"],
        input[type="email"],
        input[type="password"] {
          padding: 10px;
          border: 1.5px solid #b22222;
          border-radius: 6px;
          font-size: 14px;
          transition: border-color 0.3s ease;
        }

        input[type="text"]:focus,
        input[type="email"]:focus,
        input[type="password"]:focus {
          border-color: #ff4c4c;
          outline: none;
        }

        .btn {
          padding: 12px;
          background-color: #b22222;
          border: none;
          border-radius: 6px;
          color: white;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 10px;
        }

        .btn:hover {
          background-color: #ff4c4c;
        }

        .message {
          padding: 10px;
          margin-bottom: 15px;
          border-radius: 5px;
          background-color: #ffdede;
          color: #900000;
          font-weight: 600;
          text-align: center;
        }

        .login-link {
          margin-top: 15px;
          font-size: 14px;
          text-align: center;
        }

        .login-link a {
          color: #b22222;
          text-decoration: none;
          font-weight: 600;
        }

        .login-link a:hover {
          text-decoration: underline;
          color: #ff4c4c;
        }
      `}</style>
    </div>
  );
}

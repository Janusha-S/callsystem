import React, { useState } from 'react';
import { FaUserPlus } from 'react-icons/fa';
import { useNavigate, Link } from 'react-router-dom';

const RegisterClient = () => {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (email && password && confirmPassword && companyName) {
      setLoading(true);
      setError('');

      try {
        const response = await fetch('http://localhost:5000/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, companyName }),
        });

        const data = await response.json();
        setLoading(false);

        if (response.ok) {
          alert('Registration successful! Please login.');
          navigate('/login-client');
        } else {
          setError(data.message || 'Error during registration.');
        }
      } catch (err) {
        console.error(err);
        setLoading(false);
        setError('Failed to connect to the server.');
      }
    } else {
      setError('⚠️ All fields are required');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-black text-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative w-full h-screen">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          src="/videos/hand.mp4"
          autoPlay
          loop
          muted
        />

        <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/60" />

        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-full max-w-md px-8 py-12 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20">
            <div className="flex items-center justify-center mb-8">
              <FaUserPlus className="text-4xl text-[#991B1B] mr-2" />
              <h2 className="text-3xl font-extrabold tracking-wide">Client Registration</h2>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">
              {error && <p className="text-center text-sm text-red-400">{error}</p>}
              <input
                type="text"
                placeholder="Company Name"
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#991B1B]"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#991B1B]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#991B1B]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full px-4 py-3 rounded-lg bg-white/20 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-[#991B1B]"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
              <button
                type="submit"
                className={`w-full bg-[#991B1B] hover:bg-[#7f1d1d] text-white font-semibold py-3 rounded-lg transition duration-300 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={loading}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </form>
            <p className="text-center text-sm text-white/80 mt-6">
              Already have an account?{' '}
              <Link to="/login-client" className="text-[#F87171] hover:text-[#F87171]/80 font-semibold underline transition">
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-2">ITS Lanka</h2>
            <p>
              We provide a complete range of IT service solutions. We bring innovations and
              excellence to businesses together with our technology partners.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/its_lanka/" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-instagram" />
              </a>
              <a href="https://www.facebook.com/itslankapvtltd" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-facebook" />
              </a>
              <a href="https://www.linkedin.com/company/its-lanka-pvt-ltd/about/" target="_blank" rel="noreferrer" className="text-xl hover:text-gray-400">
                <i className="fab fa-linkedin" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Services</h3>
            <ul className="space-y-1 text-sm">
              <li>• IT Product Rental</li>
              <li>• Accessories</li>
              <li>• Spare Parts</li>
              <li>• AMC</li>
              <li>• Network Solutions</li>
              <li>• CCTV Solutions</li>
              <li>• Managed Service</li>
              <li>• Helpdesk Service</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-2">Contact Us</h3>
            <p className="text-sm">No.47, 2nd Lane, Dehiwala, 10350,<br />Sri Lanka</p>
            <p className="text-sm mt-2">
              📞 +94 11 302 4340<br />
              📱 +94 77 439 0238<br />
              📱 +94 77 317 4422
            </p>
            <div className="mt-4">
              <h4 className="text-md font-semibold mb-1">Email Us:</h4>
              <ul className="text-sm space-y-1">
                <li>📧 <a href="mailto:Info@itslanka.lk" className="hover:underline">Info@itslanka.lk</a></li>
                <li>📧 <a href="mailto:Chaminda@itslanka.lk" className="hover:underline">Chaminda@itslanka.lk</a></li>
                <li>📧 <a href="mailto:Vathani@itslanka.lk" className="hover:underline">Vathani@itslanka.lk</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center text-sm text-gray-400 border-t border-gray-700 pt-4">
          © {new Date().getFullYear()} ITS Lanka. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default RegisterClient;

import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaAddressCard, FaBell, FaMoon, FaLock, FaShieldAlt } from 'react-icons/fa';

// Dummy data for settings (could be dynamically fetched from a backend)
const userSettings = {
  email: 'mas@holding.com',
  phone: '123-456-7890',
  address: '123 Mas Street, City Center, Country',
  notifications: true,
  darkMode: false,
  twoFactor: false, // Dummy 2FA setting
};

const SettingsPage = () => {
  const [email, setEmail] = useState(userSettings.email);
  const [phone, setPhone] = useState(userSettings.phone);
  const [address, setAddress] = useState(userSettings.address);
  const [notifications, setNotifications] = useState(userSettings.notifications);
  const [darkMode, setDarkMode] = useState(userSettings.darkMode);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [twoFactor, setTwoFactor] = useState(userSettings.twoFactor);

  const handleSave = () => {
    alert('Settings updated successfully!');
  };

  const handlePasswordChange = () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match');
    } else {
      alert('Password changed successfully');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  const handleTwoFactorToggle = () => {
    setTwoFactor(!twoFactor);
  };

  return (
    <div style={settingsPageStyles.container}>
      <div style={settingsPageStyles.settingsSection}>
        <h2 style={settingsPageStyles.pageTitle}>Settings</h2>

        {/* Profile Settings */}
        <div style={settingsPageStyles.formGroup}>
          <label style={settingsPageStyles.label}>
            <FaEnvelope style={settingsPageStyles.icon} /> Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={settingsPageStyles.input}
          />
        </div>
        <div style={settingsPageStyles.formGroup}>
          <label style={settingsPageStyles.label}>
            <FaPhone style={settingsPageStyles.icon} /> Phone
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={settingsPageStyles.input}
          />
        </div>
        <div style={settingsPageStyles.formGroup}>
          <label style={settingsPageStyles.label}>
            <FaAddressCard style={settingsPageStyles.icon} /> Address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            style={settingsPageStyles.input}
          />
        </div>

        {/* Notifications and Dark Mode */}
        <div style={settingsPageStyles.checkboxGroup}>
          <label style={settingsPageStyles.checkboxLabel}>
            <FaBell style={settingsPageStyles.icon} />
            Enable Notifications
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              style={settingsPageStyles.checkbox}
            />
          </label>
        </div>
        <div style={settingsPageStyles.checkboxGroup}>
          <label style={settingsPageStyles.checkboxLabel}>
            <FaMoon style={settingsPageStyles.icon} />
            Enable Dark Mode
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
              style={settingsPageStyles.checkbox}
            />
          </label>
        </div>

        {/* Password Change Section */}
        <div style={settingsPageStyles.passwordChangeSection}>
          <h3 style={settingsPageStyles.sectionTitle}>
            <FaLock style={settingsPageStyles.icon} /> Change Password
          </h3>
          <div style={settingsPageStyles.formGroup}>
            <label style={settingsPageStyles.label}>New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={settingsPageStyles.input}
            />
          </div>
          <div style={settingsPageStyles.formGroup}>
            <label style={settingsPageStyles.label}>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={settingsPageStyles.input}
            />
          </div>
          <button
            onClick={handlePasswordChange}
            style={settingsPageStyles.saveButton}
          >
            Change Password
          </button>
        </div>

        {/* Two-Factor Authentication Section */}
        <div style={settingsPageStyles.twoFactorSection}>
          <h3 style={settingsPageStyles.sectionTitle}>
            <FaShieldAlt style={settingsPageStyles.icon} /> Two-Factor Authentication
          </h3>
          <div style={settingsPageStyles.checkboxGroup}>
            <label style={settingsPageStyles.checkboxLabel}>
              <input
                type="checkbox"
                checked={twoFactor}
                onChange={handleTwoFactorToggle}
                style={settingsPageStyles.checkbox}
              />
              Enable Two-Factor Authentication
            </label>
          </div>
        </div>

        {/* Save Settings */}
        <div style={settingsPageStyles.saveButtonContainer}>
          <button onClick={handleSave} style={settingsPageStyles.saveButton}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

const settingsPageStyles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f5f5f5',
    padding: '20px',
    transition: 'all 0.3s ease',
  },
  settingsSection: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    width: '60%',
    padding: '20px',
    transition: 'transform 0.3s ease',
  },
  pageTitle: {
    color: '#800000',
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '20px',
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#800000',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    color: '#800000',
    fontSize: '18px',
    fontWeight: 'bold',
    marginBottom: '8px',
    display: 'block',
  },
  input: {
    width: '100%',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    marginTop: '8px',
  },
  checkboxGroup: {
    marginBottom: '15px',
  },
  checkboxLabel: {
    color: '#800000',
    fontSize: '18px',
    display: 'flex',
    alignItems: 'center',
  },
  checkbox: {
    marginRight: '10px',
  },
  icon: {
    marginRight: '10px',
    fontSize: '20px',
    color: '#800000',
  },
  passwordChangeSection: {
    marginTop: '30px',
    borderTop: '1px solid #ddd',
    paddingTop: '20px',
  },
  twoFactorSection: {
    marginTop: '30px',
    borderTop: '1px solid #ddd',
    paddingTop: '20px',
  },
  saveButtonContainer: {
    textAlign: 'center',
    marginTop: '30px',
  },
  saveButton: {
    backgroundColor: '#800000',
    color: '#fff',
    padding: '12px 20px',
    fontSize: '18px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  saveButtonHover: {
    backgroundColor: '#a53f3f',
  },
};

export default SettingsPage;

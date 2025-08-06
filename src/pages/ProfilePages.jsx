import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const ProfilePages = () => {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState({
    email: "",
    password: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  // Staff states
  const [staffList, setStaffList] = useState([]);
  const [selectedStaffUsername, setSelectedStaffUsername] = useState('');
  const [staff, setStaff] = useState({ username: '', password: '', email: '', role: '', approved: false, performed_by: 'admin' });
  const [newStaff, setNewStaff] = useState({ username: '', password: '', email: '', performed_by: 'admin' });
  const [companies, setCompanies] = useState([]);
  const [clientList, setClientList] = useState([]);
const [selectedClientId, setSelectedClientId] = useState('');
const [selectedClientUsername, setSelectedClientUsername] = useState('');

  // Client states
  const [client, setClient] = useState({ username: '', password: '', company_id: '', performed_by: 'admin' });

  // Admin profile update states
  const [profile, setProfile] = useState({ email: '', password: '', performed_by: 'admin' });
 
  // Fetch staff usernames on mount
  useEffect(() => {
    fetchStaffUsernames();
    fetchClients(); 
  }, []);

   // Fetch admin profile on mount
   useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.put('/admin/update_profile', profile);

        setAdminData({
          email: res.data.email,
          password: res.data.password,
        });
      } catch (error) {
        console.error("Error fetching profile:", error);
        setMessage("Failed to load profile");
      }
    };
 // Handle form submit
 const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.put("/api/admin/update_profile", adminData);
    setMessage(res.data.message);
    setIsEditing(false);
  } catch (error) {
    console.error("Error updating profile:", error);
    setMessage("Failed to update profile");
  }
};
    fetchProfile();
  }, []);
  
  const fetchStaffUsernames = async () => {
    try {
      const res = await axios.get('http://localhost:5000/admin/get_staff_usernames');
      setStaffList(res.data);
      if (res.data.length > 0) {
        setSelectedStaffUsername(res.data[0]);
        fetchStaffDetails(res.data[0]);
      }
    } catch (error) {
      console.error('Error fetching staff usernames:', error);
    }
  };


  const fetchClients = async () => {
    try {
      const res = await axios.get('http://localhost:5000/admin/get_client_usernames');
      setClientList(res.data);  // Only usernames
      if (res.data.length > 0) {
        setSelectedClientUsername(res.data[0]);
        handleClientSelect(res.data[0]);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };
  
 
  const fetchStaffDetails = async (username) => {
    try {
      const res = await axios.get(`http://localhost:5000/admin/get_staff/${username}`);
      setStaff({ 
        username: res.data.username,
        password: res.data.password,
        email: res.data.email,
        role: res.data.role,
        approved: res.data.approved,
        performed_by: 'admin'
      });
    } catch (error) {
      console.error('Error fetching staff details:', error);
      setStaff({ username: '', password: '', email: '', role: '', approved: false, performed_by: 'admin' });
    }
  };

  // Handlers for adding new staff
  const handleAddStaff = async () => {
    try {
      await axios.post('http://localhost:5000/admin/add_staff', newStaff);
      alert('Staff added successfully!');
      setNewStaff({ username: '', password: '', email: '', performed_by: 'admin' });
      fetchStaffUsernames();
    } catch (error) {
      console.error(error);
      alert('Error adding staff');
    }
  };

  // Handlers for editing staff
  const handleEditStaff = async () => {
    try {
      await axios.put(`http://localhost:5000/admin/edit_staff/${selectedStaffUsername}`, staff);
      alert('Staff updated successfully!');
      fetchStaffUsernames();
      setSelectedStaffUsername(staff.username);
      fetchStaffDetails(staff.username);
    } catch (error) {
      console.error(error);
      alert('Error updating staff');
    }
  };

  // Handler for deleting staff
  const handleDeleteStaff = async () => {
    if (!window.confirm(`Are you sure you want to delete staff "${selectedStaffUsername}"?`)) return;

    try {
      await axios.delete(`http://localhost:5000/admin/delete_staff/${selectedStaffUsername}`, { data: { performed_by: 'admin' } });
      alert('Staff deleted successfully!');
      fetchStaffUsernames();
      setSelectedStaffUsername('');
      setStaff({ username: '', password: '', email: '', role: '', approved: false, performed_by: 'admin' });
    } catch (error) {
      console.error(error);
      alert('Error deleting staff');
    }
  };

  // Client handlers
  const handleAddClient = async () => {
    try {
      await axios.post('http://localhost:5000/admin/add_client', client);
      alert('Client added successfully!');
      setClient({ username: '', password: '', company_id: '', performed_by: 'admin' });
    } catch (error) {
      console.error(error);
      alert('Error adding client');
    }
  };
  
 
  
  
  const handleClientSelect = (username) => {
    if (!username) return; // 🛑 Prevent calling API with empty value
  
    setSelectedClientUsername(username);
  
    fetch(`http://localhost:5000/admin/get_client/${username}`)
      .then(res => res.json())
      .then(data => {
        setClient({
          username: data.username,
          password: data.password,
          company_id: data.company_id,
          performed_by: 'admin'
        });
      })
      .catch(error => console.error("Error fetching client details:", error));
  };
  
  const handleDeleteClient = async () => {
    if (!window.confirm(`Are you sure you want to delete client "${selectedClientUsername}"?`)) return;
  
    try {
      await axios.delete(`http://localhost:5000/admin/delete_client/${selectedClientUsername}`, {
        data: { performed_by: 'admin' }
      });
      alert('Client deleted successfully!');
      setSelectedClientUsername('');
      setClient({ username: '', password: '', company_id: '', performed_by: 'admin' });
      fetchClients();
    } catch (error) {
      console.error(error);
      alert('Error deleting client');
    }
  };
  
 
  
  const handleUpdateClient = () => {
    fetch(`http://localhost:5000/admin/edit_client/${selectedClientUsername}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...client,
        performed_by: 'admin'
      })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message || data.error);
        fetchClients(); // Refresh the dropdown after update
      })
      .catch(error => {
        console.error("Error updating client:", error);
        alert("Error updating client");
      });
  };
  
  // Admin profile update handlers
  const handleProfileUpdate = async () => {
    try {
      await axios.put('http://localhost:5000/api/admin/update_profile', profile);
      alert('Admin profile updated!');
    } catch (error) {
      console.error(error);
      alert('Error updating profile');
    }
  };

  // Basic button component — you can replace with your UI library component
  const Button = ({ children, className = "", ...props }) => (
    <button
      className={`px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-white text-gray-800 p-6">
      <header className="text-red-600 text-3xl font-bold mb-6">Admin Dashboard</header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <button
          onClick={() => navigate("/companies")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Go to Companies Page
        </button>

        {/* Add New Staff Form */}
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow">
          <h2 className="text-red-600 font-bold text-lg mb-2">Add Staff</h2>
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Username"
            value={newStaff.username}
            onChange={(e) => setNewStaff({ ...newStaff, username: e.target.value })}
          />
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Password"
            type="password"
            value={newStaff.password}
            onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
          />
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Email"
            value={newStaff.email}
            onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
          />
          <button
            onClick={handleAddStaff}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
          >
            Add Staff
          </button>
        </div>

        {/* Edit/Delete Staff Form */}
        <div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow">
          <h2 className="text-red-600 font-bold text-lg mb-2">Edit/Delete Staff</h2>

          {/* Select Staff Username */}
          <select
            className="w-full p-2 mb-2 border border-red-300 rounded"
            value={selectedStaffUsername}
            onChange={(e) => {
              setSelectedStaffUsername(e.target.value);
              fetchStaffDetails(e.target.value);
            }}
          >
            <option value="" disabled>Select Staff</option>
            {staffList.map((username) => (
              <option key={username} value={username}>
                {username}
              </option>
            ))}
          </select>

          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Username"
            value={staff.username}
            onChange={(e) => setStaff({ ...staff, username: e.target.value })}
          />
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Password"
            type="password"
            value={staff.password}
            onChange={(e) => setStaff({ ...staff, password: e.target.value })}
          />
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Email"
            value={staff.email}
            onChange={(e) => setStaff({ ...staff, email: e.target.value })}
          />
          <input
            className="w-full p-2 mb-2 border border-red-300 rounded"
            placeholder="Role"
            value={staff.role}
            onChange={(e) => setStaff({ ...staff, role: e.target.value })}
          />
          <label className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={staff.approved}
              onChange={(e) => setStaff({ ...staff, approved: e.target.checked })}
              className="mr-2"
            />
            Approved
          </label>
          <button
            onClick={handleEditStaff}
            className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 mb-2"
            disabled={!selectedStaffUsername}
          >
            Update Staff
          </button>
          <button
            onClick={handleDeleteStaff}
            className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
            disabled={!selectedStaffUsername}
          >
            Delete Staff
          </button> 
        </div>

        {/* Client Form */}
 {/* Edit Client Section */}

 {/* Add New Client Form */}
<div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow">
  <h2 className="text-red-600 font-bold text-lg mb-2">Add Client</h2>
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Username"
    value={client.username || ""}
    onChange={(e) => setClient({ ...client, username: e.target.value })}
  />
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Password"
    type="password"
    value={client.password || ""}
    onChange={(e) => setClient({ ...client, password: e.target.value })}
  />
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Company ID"
    value={client.company_id || ""}
    onChange={(e) => setClient({ ...client, company_id: e.target.value })}
  />
  <button
    onClick={handleAddClient}
    className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
  >
    Add Client
  </button>
</div>

{/* Edit/Delete Client Form */}
<div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow">
  <h2 className="text-red-600 font-bold text-lg mb-2">Edit/Delete Client</h2>

  {/* Select Client Username */}
  <select
    className="w-full p-2 mb-2 border border-red-300 rounded"
    value={selectedClientUsername}
    onChange={(e) => handleClientSelect(e.target.value)}
  >
    <option value="" disabled>Select Client</option>
    {clientList.map((username) => (
      <option key={username} value={username}>
        {username}
      </option>
    ))}
  </select>

  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Username"
    value={client.username || ""}
    onChange={(e) => setClient({ ...client, username: e.target.value })}
  />
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Password"
    type="password"
    value={client.password || ""}
    onChange={(e) => setClient({ ...client, password: e.target.value })}
  />
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Company ID"
    value={client.company_id || ""}
    onChange={(e) => setClient({ ...client, company_id: e.target.value })}
  />

  <button
    onClick={handleUpdateClient}
    className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 mb-2"
    disabled={!selectedClientUsername}
  >
    Update Client
  </button>

  <button
    onClick={handleDeleteClient}
    className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700"
    disabled={!selectedClientUsername}
  >
    Delete Client
  </button>
</div>
{/* Admin Profile Update Form */}
<div className="bg-red-50 border border-red-200 p-4 rounded-xl shadow">
  <h2 className="text-red-600 font-bold text-lg mb-2">Update Admin Profile</h2>
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="Email"
    type="email"
    value={profile.email}
    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
  />
  <input
    className="w-full p-2 mb-2 border border-red-300 rounded"
    placeholder="New Password"
    type="password"
    value={profile.password}
    onChange={(e) => setProfile({ ...profile, password: e.target.value })}
  />
  <button
    onClick={handleProfileUpdate}
    className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
  >
    Update Profile
  </button>
</div>


      </div>
    </div>
  );
};

export default ProfilePages;

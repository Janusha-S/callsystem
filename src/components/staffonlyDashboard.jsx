import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { Menu } from 'lucide-react';
import "../pages/StaffBoard.css";
import { useNavigate } from 'react-router-dom'; 

const StaffBoard = () => {
  const [years, setYears] = useState([]);
  const [data, setData] = useState({});
  const [filteredData, setFilteredData] = useState({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState({});
  const [newRecord, setNewRecord] = useState({});
  const [editMode, setEditMode] = useState({});
  const [searchQuery, setSearchQuery] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const loggedInStaffUsername = localStorage.getItem('staff_username');
  const defaultRecord = {
    date: new Date().toISOString().split('T')[0],
    customer_name: '',
    contact_person: '',
    phone_number: '',
    job_ref_no: '',
    serial_number: '',
    model_no: '',
    item_location: '',
    logged_issue: '',
    assigned_engineer: '',
    sales_rep: '',
    current_status: '',
    customer_email: '',
    customer_location: '',
    handover_date: '',
    defective_part_estimate_by_engineer: '',
    latest_update: '',
    company_id: '',
  };
useEffect(() => {
  const checkSession = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/staff/session-check", {
        credentials: "include",
      });
      const data = await res.json();

      if (!res.ok || !data.loggedIn) {
        alert("Session expired. You will be logged out.");
        localStorage.removeItem("staff_username");
        window.location.href = "/login-staff";
      }
    } catch (err) {
      console.error("Session check failed", err);
      window.location.href = "/login-staff";
    }
  };

  // Check immediately
  checkSession();

  // ⏱ Check every minute
  const interval = setInterval(checkSession, 60000);
  return () => clearInterval(interval);
}, []);


  useEffect(() => {
    loadYearsAndData();
  }, []);

  const loadYearsAndData = async () => {
    setLoading(true);
    try {
      const yearRes = await axios.get("http://localhost:5001/api/available-years");
      const yearList = yearRes.data;
      setYears(yearList);

      const responses = await Promise.all(
        yearList.map((year) => axios.get(`http://localhost:5001/api/data/${year}`))
      );

      const newData = {};
      yearList.forEach((year, index) => {
        newData[`data_${year}`] = responses[index].data;
      });

      setData(newData);
      setFilteredData(newData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
    setLoading(false);
  };

  const handleShowForm = (tableName) => {
    setShowForm((prev) => ({ ...prev, [tableName]: true }));
    setNewRecord((prev) => ({ ...prev, [tableName]: { ...defaultRecord } }));
  };



  const handleInputChange = (tableName, field, value) => {
    setNewRecord((prev) => ({
      ...prev,
      [tableName]: {
        ...prev[tableName],
        [field]: value,
      },
      
    }));
  };

  const logStaffActivity = async (action, tableName, recordId, details) => {
    const loggedInStaffUsername = localStorage.getItem('staff_username');
    console.log('Logging activity with username:', loggedInStaffUsername, action, tableName, recordId, details);
    
    if (!loggedInStaffUsername) {
      console.warn('No staff username found in localStorage, skipping log');
      return;
    }
    try {
      await axios.post('http://localhost:5000/staff/track_activity', {
        staff_username: loggedInStaffUsername,
        action,
        table_modified: tableName,
        record_id: recordId,
        details,
      });
    } catch (err) {
      console.error('Failed to log activity:', err);
    }
  };
  

  const handleSaveRecord = async (tableName) => {
    try {
      const year = tableName.replace('data_', '');
      const recordToSave = newRecord[tableName];
      await axios.post(`http://localhost:5001/api/data/${year}`, recordToSave);
      await loadYearsAndData();
      await logStaffActivity(
        'Added Record',
        tableName,
        null,
        `Added job for ${recordToSave.customer_name}`
      );
      
      setShowForm((prev) => ({ ...prev, [tableName]: false }));
      setNewRecord((prev) => ({ ...prev, [tableName]: {} }));
    } catch (error) {
      console.error('Error saving record:', error);
      alert('Failed to save record.');
    }
  };

  const handleEditClick = (tableName, index, record) => {
    setEditMode({ tableName, index });
    setNewRecord({ [tableName]: { ...record } });
  };

  const handleEditChange = (field, value) => {
    const tableName = editMode.tableName;
    setNewRecord((prev) => ({
      ...prev,
      [tableName]: {
        ...prev[tableName],
        [field]: value,
      },
    }));
  };

  const handleEditSave = async (tableName, recordId) => {
    try {
      const updatedData = newRecord[tableName];
  
      await axios.put(`http://localhost:5001/staff/edit_row/${tableName}/${recordId}`, updatedData);
  
      // ✅ Only log after success
      await logStaffActivity(
        'Edited Record',
        tableName,
        recordId,
        `Edited job: ${updatedData.job_ref_no || ''} for ${updatedData.customer_name}`
      );
  
      setEditMode({});
      await loadYearsAndData();
    } catch (err) {
      console.error("❌ AxiosError:", err.response?.data || err.message);
      alert("Failed to update row");
    }
  };
  

  const handleEditCancel = () => {
    setEditMode({});
    setNewRecord({});
  };

  const handleSearch = (tableName, query) => {
    setSearchQuery((prev) => ({ ...prev, [tableName]: query }));
    const lowerQuery = query.toLowerCase();
    const originalData = data[tableName] || [];
    const filtered = originalData.filter((record) =>
      Object.values(record).some(
        (val) => val && val.toString().toLowerCase().includes(lowerQuery)
      )
    );
    setFilteredData((prev) => ({ ...prev, [tableName]: filtered }));
  };
  const scrollToYear = (year) => {
    const section = document.getElementById(`section-${year}`);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  
  
  const handleLogout = () => {
    localStorage.removeItem("token");  // Clear auth token
    window.location.href = "/login-staff";  // Redirect to login page route
  };
  

  
  const renderTable = (tableName, tableData) => {
    const year = tableName.replace('data_', '');
    return (
      <div key={tableName} id={`section-${year}`} className="bg-white rounded-xl shadow-md mb-10 overflow-hidden scroll-mt-24">
        <div className="flex justify-between items-center p-4 bg-[#800000] text-white">
          <h2 className="text-lg font-semibold">{year} Records</h2>
        </div>

        <div className="p-4">
          <input
            type="text"
            value={searchQuery[tableName] || ''}
            onChange={(e) => handleSearch(tableName, e.target.value)}
            placeholder="Search..."
            className="w-full md:w-1/3 p-2 border border-gray-300 rounded-md text-sm"
          />
        </div>

        <div className="w-full overflow-x-auto max-h-[500px] overflow-y-auto">
  <table className="min-w-[1200px] text-sm border">

        <thead className="bg-[#a00000] text-white uppercase">
  <tr>
    {Object.keys(tableData[0] || {}).map((field, idx) => (
      <th
        key={idx}
        className="sticky top-0 bg-[#a00000] z-10 p-1 border font-medium text-[10px] md:text-xs text-center"
      >
        {field.replace(/_/g, ' ')}
      </th>
    ))}
    <th className="sticky top-0 bg-[#a00000] z-10 p-2 border text-center">Actions</th>
  </tr>
</thead>


<tbody>
  {tableData.map((record, index) => {
    const isEditing = editMode.tableName === tableName && editMode.index === index;
    const recordId = record.id || record.job_ref_no;

    return (
      <tr key={index} className="even:bg-gray-100 hover:bg-gray-200">
        {Object.keys(record).map((field, idx) => (
          <td key={idx} className="p-2 border text-center">
            {isEditing ? (
              <input
                type="text"
                value={newRecord[tableName]?.[field] || ''}
                onChange={(e) => handleEditChange(field, e.target.value)}
                className="w-full text-xs border rounded px-1"
              />
            ) : (
              record[field]
            )}
          </td>
        ))}
        <td className="p-2 border text-center">
          {isEditing ? (
            <div className="flex gap-1 justify-center">
              <button
                onClick={() => handleEditSave(tableName, recordId)}
                className="bg-green-600 hover:bg-green-700 text-white text-xs px-2 py-1 rounded"
              >
                Save
              </button>
              <button
                onClick={handleEditCancel}
                className="bg-gray-600 hover:bg-gray-700 text-white text-xs px-2 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleEditClick(tableName, index, record)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-2 py-1 rounded"
            >
              Edit
            </button>
          )}
        </td>
      </tr>
    );
  })}

  {showForm[tableName] && (
    <tr className="bg-gray-100">
      {Object.keys(tableData[0] || {}).map((field) => (
        <td key={field} className="p-2 border">
          <input
            type="text"
            value={newRecord[tableName]?.[field] || ''}
            onChange={(e) => handleInputChange(tableName, field, e.target.value)}
            className="w-full p-1 border rounded-md text-xs"
            placeholder={field.replace(/_/g, ' ')}
          />
        </td>
      ))}
      <td className="p-2 border text-center">
        <div className="flex justify-center gap-2">
          <button
            onClick={() => handleSaveRecord(tableName)}
            className="bg-green-600 hover:bg-green-700 text-white text-xs py-1 px-2 rounded"
          >
            Save
          </button>
          <button
            onClick={() => setShowForm((prev) => ({ ...prev, [tableName]: false }))}
            className="bg-gray-600 hover:bg-gray-700 text-white text-xs py-1 px-2 rounded"
          >
            Cancel
          </button>
        </div>
      </td>
    </tr>
  )}
</tbody>

          </table>
        </div>

        {!showForm[tableName] && (
          <div className="flex justify-center py-4">
            <button
              onClick={() => handleShowForm(tableName)}
              className="bg-[#800000] hover:bg-[#a00000] text-white font-bold text-xs px-6 py-2 rounded-full shadow-md"
            >
              + Add New
            </button>
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-white">
        <div className="text-2xl font-bold text-[#800000]">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Top Fixed Navigation Bar */}
      <div className="bg-white shadow-md sticky top-0 z-50 px-4 py-3">
        <div className="flex flex-wrap justify-between items-center">
          
          {/* Left Side: Company ID Page and Logout */}
          <div className="flex gap-3 items-center">
            <a
              href="/company-ids"
              className="px-4 py-1 text-sm rounded bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Company ID Page
            </a>
            <button
              onClick={handleLogout}
              className="px-4 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
  
          {/* Right Side: Year Navigation */}
          <div className="flex flex-wrap gap-3 justify-start items-center overflow-x-auto mt-2 sm:mt-0">
            {years.map((year) => (
              <button
                key={year}
                onClick={() => scrollToYear(year)}
                className="px-4 py-1 text-sm rounded bg-[#800000] text-white hover:bg-[#a00000] transition"
              >
                {year}
              </button>
            ))}
          </div>
        </div>
      </div>
  
      {/* Main Content */}
      <main className="p-4 space-y-8">
        {Object.keys(filteredData).map((tableName) =>
          renderTable(tableName, filteredData[tableName])
        )}
      </main>
    </div>
  );
  
  
};

export default StaffBoard;

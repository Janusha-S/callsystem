import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import '../pages/staff-dashboard.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import socket from './socket';
import { useRef } from 'react';



const StaffDashboard = () => {
  const [years, setYears] = useState([]);
  const [data, setData] = useState({});
  const [filteredData, setFilteredData] = useState({});
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState({});
  const [newRecord, setNewRecord] = useState({});
  const [searchQuery, setSearchQuery] = useState({});
  const navigate = useNavigate();
  const [editRecord, setEditRecord] = useState(null);
  const [editTable, setEditTable] = useState('');
  const [editIndex, setEditIndex] = useState(null);
  const [tableColumns, setTableColumns] = useState([]);
  const [newRemarkCount, setNewRemarkCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);
const [unseenRemarks, setUnseenRemarks] = useState([]);
 const rowRefs = useRef({});
  const [newColumn, setNewColumn] = useState({ table: '', column: '', type: '' });
  const [newTable, setNewTable] = useState({ name: '', columns: [{ name: '', type: 'TEXT' }] });
  const [selectedTable, setSelectedTable] = useState(''); // ✅ REQUIRED for delete column
  const [selectedColumn, setSelectedColumn] = useState(''); // ✅ REQUIRED for delete column

  
  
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
    remarks: '',
    handover_date: '',
    customer_email: '',
    customer_location: '',
    defective_part_estimate_by_engineer: '',
    latest_update: '',
    remarks_on_21_9_2020: '',
    company_id: '',
  };
  const loadYearsAndData = async () => {
    setLoading(true);
    try {
      const yearRes = await axios.get('http://localhost:5001/api/available-years');
      const yearsList = yearRes.data;
      setYears(yearsList);

      const responses = await Promise.all(
        yearsList.map(year => axios.get(`http://localhost:5001/api/data/${year}`))
      );

      const columnResponses = await Promise.all(
        yearsList.map(year => axios.get(`http://localhost:5001/api/columns/${year}`))
      );
     
      
      const newData = {};
      const newColumns = {};
      yearsList.forEach((year, index) => {
        const table = `data_${year}`;
        newData[table] = responses[index].data;
        newColumns[table] = columnResponses[index].data;
      });

      setData(newData);
      setFilteredData(newData);
      setTableColumns(newColumns); // ✅ this is now defined
    } catch (error) {
      console.error('Error loading years/data:', error);
    }
    setLoading(false);
  };

  


  
  useEffect(() => {
    loadYearsAndData(); // ✅ This now works
  }, []);
  // First useEffect: Handle Socket.IO
useEffect(() => {
  const isLoggedIn = localStorage.getItem("adminLoggedIn");
  if (!isLoggedIn) {
    navigate("/admin-login"); // redirect to login if not authenticated
  }
}, []);

 useEffect(() => {
  const checkSession = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/session-check", {
        withCredentials: true,
      });
      if (!res.data.loggedIn) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("adminLoggedIn");
        navigate("/admin-login");
      }
    } catch (err) {
      console.error("Session check failed:", err);
      navigate("/admin-login");
    }
  };

  const interval = setInterval(checkSession, 60000); // check every 1 min
  return () => clearInterval(interval);
}, []);

// ✅ WebSocket listener
useEffect(() => {
  const handleConnect = () => {
    console.log("✅ Connected to socket server");
  };

const handleNewRemark = async ({ recordId, remark, year }) => {
  alert("📬 New client remark received!");

  const tableName = `data_${year}`;

  // Update the row in data state
  setData(prev => {
    const updated = prev[tableName]?.map(item =>
      item.id === recordId ? { ...item, client_remark: remark } : item
    );
    return { ...prev, [tableName]: updated };
  });

  // Update the row in filteredData state if you have that too
  setFilteredData(prev => {
    const updated = prev[tableName]?.map(item =>
      item.id === recordId ? { ...item, client_remark: remark } : item
    );
    return { ...prev, [tableName]: updated };
  });

  // Refresh unseen remarks (if you do this)
  await fetchUnseen();
};


  socket.on("connect", handleConnect);
  socket.on("new_client_remark", handleNewRemark);

  return () => {
    socket.off("connect", handleConnect);
    socket.off("new_client_remark", handleNewRemark);
  };
}, []);


// ✅ One-time fetch of unseen remarks on page load
useEffect(() => {
  // Call once on mount
  fetchUnseen();

  // Set interval for polling every 10 seconds
  const interval = setInterval(fetchUnseen, 10000);

  // Clear interval on unmount
  return () => clearInterval(interval);
}, []);


// ✅ Define fetchUnseen once, reused across effects
const fetchUnseen = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/unseen-remarks');

    const data = Array.isArray(res.data) ? res.data : [];
    console.log("Fetched unseen remarks:", data);
    setUnseenRemarks(data);
    setNewRemarkCount(data.length); // For notification badges
  } catch (err) {
    console.error('Failed to fetch unseen remarks', err);
    setUnseenRemarks([]);
  }
};



  const handleShowForm = (tableName) => {
    setShowForm(prev => ({ ...prev, [tableName]: true }));
    setNewRecord(prev => ({ ...prev, [tableName]: { ...defaultRecord } }));
  };

  const handleInputChange = (tableName, field, value) => {
    setNewRecord(prev => ({
      ...prev,
      [tableName]: {
        ...prev[tableName],
        [field]: value,
      },
    }));
  };

 

  const handleSaveRecord = async (tableName) => {
    const entry = newRecord[tableName];
    if (!entry) return;
  
    const allEmpty = Object.entries(entry)
      .filter(([key]) => key !== 'company_id')
      .every(([_, value]) => !value || value.trim() === '');
  
    if (allEmpty) {
      alert("Please fill at least one field before saving.");
      return;
    }
  
    try {
      const year = tableName.split('_')[1];
      const response = await axios.post(`http://localhost:5001/api/add/data_${year}`, entry);
      const savedRecord = response.data;
  
      if (savedRecord && savedRecord.id) {
        setData(prev => {
          const updated = [...(prev[tableName] || []), savedRecord];
          return { ...prev, [tableName]: updated };
        });
  
        setFilteredData(prev => {
          const updated = [...(prev[tableName] || []), savedRecord];
          return { ...prev, [tableName]: updated };
        });
      }
  
      alert("✅ Record added successfully!");
      setShowForm(prev => ({ ...prev, [tableName]: false }));
      setNewRecord(prev => ({ ...prev, [tableName]: {} }));
    } catch (error) {
      console.error('Error saving record:', error);
    }
    await loadYearsAndData(); // Uncomment this if nothing else works

  };

  
  
  const handleCancelForm = (tableName) => {
    setShowForm(prev => ({ ...prev, [tableName]: false }));
    setNewRecord(prev => ({ ...prev, [tableName]: {} }));
  };
const handleEditRecord = (tableName, record) => {
  setEditTable(tableName);
  setEditIndex(record.id);  // store id instead of index
  setEditRecord({ ...record });
};


  const handleEditChange = (field, value) => {
    setEditRecord(prev => ({ ...prev, [field]: value }));
  };
  const handleSaveEdit = async () => {
    if (!editRecord) return;
  
    const allEmpty = Object.entries(editRecord)
      .filter(([key]) => key !== 'company_id')
      .every(([_, value]) => !value || value.trim() === '');
  
    if (allEmpty) {
      alert("Please fill at least one field before saving.");
      return;
    }
  
    try {
      const year = editTable.split('_')[1];
      const response = await axios.put(`http://localhost:5001/api/update/data_${year}/${editRecord.id}`, editRecord);
      const updatedRecord = response.data;
  
      // Use id instead of index to replace the record
      setData(prev => {
        const updated = prev[editTable].map(item =>
          item.id === updatedRecord.id ? updatedRecord : item
        );
        return { ...prev, [editTable]: updated };
      });
  
      setFilteredData(prev => {
        const updated = prev[editTable].map(item =>
          item.id === updatedRecord.id ? updatedRecord : item
        );
        return { ...prev, [editTable]: updated };
      });
  
      setEditRecord(null);
      setEditTable('');
      setEditIndex(null);
      alert("✅ Record updated successfully!");
    } catch (error) {
      console.error('Error updating record:', error);
      alert("❌ Failed to update record");

    }
    await loadYearsAndData(); // Uncomment this if nothing else works

  };
  
  const handleClickRemark = (remark) => {
  const { recordId, tableName } = remark; // adjust if your data structure differs
  const rowElement = rowRefs.current[recordId];
  if (rowElement) {
    rowElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Optionally, add highlight class to row
    rowElement.classList.add('highlight-row');
    setTimeout(() => {
      rowElement.classList.remove('highlight-row');
    }, 3000); // Remove highlight after 3 seconds
  }
  setShowNotifications(false); // close dropdown after click
};

  
  const handleDeleteColumn = async () => {
    try {
      await axios.post("http://localhost:5001/api/delete-column", {
        table: selectedTable,
        column: selectedColumn
      });
      alert("Column deleted.");
      await loadYearsAndData(); // Refresh columns and UI
    } catch (err) {
      alert("Error: " + err.response?.data?.error || err.message);
    }
  };
  
  const handleDeleteRecord = async (tableName, id) => {
    try {
      await axios.delete(`http://localhost:5001/api/delete/${tableName}/${id}`);
      setData(prev => ({
        ...prev,
        [tableName]: prev[tableName].filter(record => record.id !== id)
      }));
      alert('Record deleted successfully!');
    } catch (err) {
      alert('Error deleting record: ' + (err.response?.data?.error || err.message));
    }
    await loadYearsAndData();
  };
  

  const handleSearch = (tableName, query) => {
    setSearchQuery(prev => ({ ...prev, [tableName]: query }));
    const lower = query.toLowerCase();
    const filtered = data[tableName]?.filter(record =>
      Object.values(record).some(val =>
        val && val.toString().toLowerCase().includes(lower)
      )
    ) || [];
    setFilteredData(prev => ({ ...prev, [tableName]: filtered }));
  };

  
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
navigate("/admin-login");

  };
  

  const renderFormRow = (tableName) => (
    <tr className="bg-gray-100">
      {tableColumns[tableName]?.map((field) => (
        <td key={field} className="border p-1">
          <input
            className="text-xs border w-full p-1"
            type="text"
            value={newRecord[tableName]?.[field] || ''}
            onChange={(e) => handleInputChange(tableName, field, e.target.value)}
          />
        </td>
      ))}
  
      {/* ✅ Add this Actions column */}
      <td className="border p-1">
        <button className="text-green-600 text-xs mr-2" onClick={() => handleSaveRecord(tableName)}>Save</button>
        <button className="text-red-600 text-xs" onClick={() => handleCancelForm(tableName)}>Cancel</button>
      </td>
    </tr>
  );
  

  if (loading) return <div className="p-4">Loading...</div>;
 
const markRemarkSeen = async (tableName, id, year) => {
  try {
      await axios.put('http://localhost:5000/api/mark-remark-seen', {

      table: tableName,
      id,
      year,
    });

    
setFilteredData((prevData) => {
      const updated = prevData[tableName].map((record) =>
        record.id === id ? { ...record, remark_seen: true } : record
      );
      return { ...prevData, [tableName]: updated };
    });

    setUnseenRemarks((prev) =>
      prev.filter((remark) => !(remark.id === id && remark.year === year))
    );

    setNewRemarkCount((prev) => Math.max(prev - 1, 0));
    await fetchUnseen(); // ✅ REFRESH unseen remarks
  } catch (err) {
    console.error("Failed to mark remark seen:", err);
  }
};
  
 return (
  <div className="bg-gray-50 min-h-screen">
    <Navbar />

    <div className="max-w-7xl mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Staff Dashboard</h1>

  <button
        onClick={() => navigate("/admin-tracking")}
        className="bg-[#991B1B] text-white px-4 py-2 rounded-md shadow hover:bg-red-800 transition"
      >
        Go to Tracking
      </button>
      
      <div className="relative ml-auto">
        <button onClick={() => setShowNotifications(!showNotifications)} className="relative">
          🔔
          {newRemarkCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full">
              {newRemarkCount}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute right-0 mt-2 w-80 bg-white shadow-lg border rounded p-3 z-50 max-h-64 overflow-y-auto">
            <h3 className="text-sm font-semibold mb-2">Unseen Client Remarks</h3>
            {unseenRemarks.length === 0 ? (
              <p className="text-xs text-gray-500">No new remarks</p>
            ) : (
              unseenRemarks.map((r, i) => (
                <div
                  key={`${r.year}-${r.id}`}
                  className="text-sm border-b py-1 cursor-pointer hover:bg-gray-100"
                onClick={async () => {
  setSearchQuery({}); // Reset search so full table shown
  setShowNotifications(false);

  // Wait 200ms so table re-renders full rows
  await new Promise(resolve => setTimeout(resolve, 200));

 const rowElement = rowRefs.current[`${r.year}_${r.id}`];
if (rowElement) {
    rowElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    rowElement.classList.add('highlight-row');
    setTimeout(() => {
      rowElement.classList.remove('highlight-row');
    }, 3000);
}


  await markRemarkSeen(`data_${r.year}`, r.id, r.year);
}}

                >
            📌 <strong>{r.year}</strong> - {r.client_remark.slice(0, 60)}...
          </div>
        ))
      )}
    </div>
  )}
</div>

 {/* ✅ Place the notification right here */}
 {newRemarkCount > 0 && (
      <div className="bg-yellow-100 text-yellow-800 p-2 rounded mb-4">
        🚨 You have {newRemarkCount} new client remark{newRemarkCount > 1 ? 's' : ''}!
      </div>
    )}
        <div className="sticky top-16 z-10 bg-white py-3 px-6 border-b flex items-center gap-4 overflow-x-auto shadow-sm">
  <button
    onClick={() => navigate('/profiles')}
    className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded text-sm"
  >
    Profile
  </button>
  <button
              onClick={handleLogout}
              className="px-4 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700 transition"
            >
              Logout
            </button>
  
  {years.map((year) => (
    <button
      key={year}
      onClick={() => {
        const section = document.getElementById(`section-${year}`);
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }}
      className="bg-blue-100 hover:bg-blue-300 text-blue-900 text-sm px-3 py-1 rounded"
    >
      {year}
    </button>
  ))}
</div>



        {/* ----- Action Panel: Table/Column Management ----- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {/* Create Table */}
          
             <div className="p-4 border rounded-lg bg-white w-full max-w-4xl mx-auto shadow-md">
  <h2 className="text-lg font-semibold mb-4">Create New Table</h2>
 {/* Table Name Input */}
 <div className="mb-4">
    <input
      type="text"
      placeholder="Table Name"
      value={newTable.name}
      onChange={(e) => setNewTable({ ...newTable, name: e.target.value })}
      className="border p-2 w-full text-sm"
    />
  </div>
  {newTable.columns.map((col, idx) => (
    <div key={idx} className="flex gap-2 mb-2">
      <input
        className="border p-2 text-sm w-1/2"
        placeholder="Column Name"
        value={col.name}
        onChange={(e) => {
          const updated = [...newTable.columns];
          updated[idx].name = e.target.value;
          setNewTable({ ...newTable, columns: updated });
        }}
      />
      <select
        className="border p-2 text-sm w-1/2"
        value={col.type}
        onChange={(e) => {
          const updated = [...newTable.columns];
          updated[idx].type = e.target.value;
          setNewTable({ ...newTable, columns: updated });
        }}
      >
        <option value="TEXT">TEXT</option>
        <option value="INTEGER">INTEGER</option>
        <option value="DATE">DATE</option>
        <option value="BOOLEAN">BOOLEAN</option>
      </select>
    </div>
  ))}

  <div className="mt-4 flex gap-3">
    <button
      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 text-sm rounded"
      onClick={() =>
        setNewTable(prev => ({
          ...prev,
          columns: [...prev.columns, { name: '', type: 'TEXT' }]
        }))
      }
    >
      + Add Column
    </button>

    <button
      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 text-sm rounded"
      onClick={async () => {
        try {
          await axios.post('http://localhost:5001/api/create-table', newTable);
          alert('Table created!');
          setNewTable({ name: '', columns: [{ name: '', type: 'TEXT' }] });
          window.location.reload();
        } catch (err) {
          alert("Error creating table: " + err.response?.data?.error || err.message);
        }
      }}
    >
      Create Table
    </button>
  </div>
</div>
  
           

          {/* Add Column */}
          <div className="bg-white p-6 rounded-lg border shadow">
            <h2 className="text-lg font-semibold text-blue-700 mb-4">Add Column</h2>
            <select
  className="w-full border px-3 py-2 rounded mb-2"
  value={newColumn.table}
  onChange={(e) => setNewColumn({ ...newColumn, table: e.target.value })}
>
  <option value="">Select Table</option>
  {years.map((year) => (
    <option key={year} value={`data_${year}`}>{`data_${year}`}</option>
  ))}
</select>

            <input
              className="w-full border px-3 py-2 rounded mb-2"
              placeholder="Column Name"
              onChange={(e) => setNewColumn({ ...newColumn, column: e.target.value })}
            />
            <select
              className="w-full border px-3 py-2 rounded mb-3"
              onChange={(e) => setNewColumn({ ...newColumn, type: e.target.value })}
            >
              <option value="">Select Type</option>
              <option value="TEXT">Text</option>
              <option value="INTEGER">Integer</option>
              <option value="DATE">Date</option>
            </select>
            <button
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm"
              onClick={async () => {
                try {
                  await axios.post('http://localhost:5001/api/alter-table', newColumn);
                  alert('Column added.');
                  await loadYearsAndData();
                } catch (err) {
                  alert('Error: ' + err.response?.data?.error || err.message);
                }
              }}
            >
              Add Column
            </button>
          </div>

          {/* Delete Column */}
          <div className="bg-white p-6 rounded-lg border shadow">
            <h2 className="text-lg font-semibold text-blue-700 mb-4">Delete Column</h2>
            <select
              className="w-full border px-3 py-2 rounded mb-3"
              value={selectedTable}
              onChange={(e) => setSelectedTable(e.target.value)}
            >
              <option value="">Select Table</option>
              {years.map((year) => (
                <option key={year} value={`data_${year}`}>{`data_${year}`}</option>
              ))}
            </select>
            <select
              className="w-full border px-3 py-2 rounded mb-3"
              value={selectedColumn}
              onChange={(e) => setSelectedColumn(e.target.value)}
              disabled={!selectedTable}
            >
              <option value="">Select Column</option>
              {(tableColumns[selectedTable] || []).map((col) => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>
            <button
              className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded text-sm"
              onClick={handleDeleteColumn}
              disabled={!selectedTable || !selectedColumn}
            >
              Delete Column
            </button>
          </div>
        </div>

        {/* ----- Table Display for Each Year ----- */}
        {years.map((year) => {
          const tableName = `data_${year}`;
          return (
            <div key={year} id={`section-${year}`} className="mb-12 bg-white shadow rounded-lg p-6 border scroll-mt-24">

              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-blue-700">Year {year}</h2>
                <input
                  className="border px-3 py-1 rounded text-sm w-64"
                  type="text"
                  placeholder="Search..."
                  value={searchQuery[tableName] || ''}
                  onChange={(e) => handleSearch(tableName, e.target.value)}
                />
              </div>

              <div className="flex gap-4 mb-6">
               
                <button
                  onClick={() => handleShowForm(tableName)}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow text-sm"
                >
                  Add Record
                </button>
              </div>

              <table className="w-full text-sm border-separate border-spacing-0 rounded-lg overflow-hidden shadow-md text-gray-700">

              <thead className="bg-[#800000] text-white text-sm">

                  <tr>
                    {tableColumns[tableName]?.map((field) => (
                      <th key={field} className="border px-3 py-2 text-left capitalize">
                        {field.replace(/_/g, ' ')}
                      </th>
                    ))}
                    <th className="border px-3 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                {showForm[tableName] && renderFormRow(tableName)}


                  {filteredData[tableName]?.map((record, index) => (
                 <tr
  key={record.id}
  data-record-id={record.id}
  ref={(el) => { rowRefs.current[`${year}_${record.id}`] = el; }}
>


                      {tableColumns[tableName]?.map((field) => (
                     
                  <td key={field} className="border px-2 py-1">
  {editRecord && editTable === tableName && editIndex === record.id ? (
    <input
      className="text-xs border p-1 w-full"
      type="text"
      value={editRecord?.[field] ?? ''}
      onChange={(e) => handleEditChange(field, e.target.value)}
    />
  ) : field === "remark_seen" ? (
    record.remark_seen ? (
      <span className="text-green-600 font-semibold text-xs">Seen</span>
    ) : (
      <button
        onClick={() => markRemarkSeen(tableName, record.id, year)}
        className="text-xs text-blue-500 underline"
      >
        Mark as Seen
      </button>
    )
  ) : (
    record[field]
  )}
</td>

                     
                      ))}
                      <td className="border px-2 py-1">
                       {editRecord && editTable === tableName && editIndex === record.id ? (

                          <>
                            <button className="text-green-600 text-xs mr-2" onClick={handleSaveEdit}>Save</button>
                            <button
                              className="text-red-600 text-xs"
                              onClick={() => {
                                setEditRecord(null);
                                setEditTable('');
                                setEditIndex(null);
                              }}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="text-blue-600 text-xs mr-2"
                            onClick={() => handleEditRecord(tableName, record)}

                            >
                              Edit
                            </button>
                            <button
                              className="text-red-600 text-xs"
                              onClick={() => handleDeleteRecord(tableName, record.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default StaffDashboard;

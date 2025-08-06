import { useEffect, useState } from "react";

import axios from "axios";


import { useNavigate } from "react-router-dom";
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
  remarks_on_21_9_2020: '',
  handover_date: '',
  customer_email: '',
  customer_location: '',
  defective_part_estimate_by_engineer: '',
  latest_update: '',
  company_id: '',
};

function ClientDashboardPage() {

  const dashboardStyles = {
    container: {
      padding: "30px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#ffffff",
      minHeight: "100vh",
      color: "#333",
      maxWidth: "1200px",
      margin: "0 auto",
    },
    heading: {
      textAlign: "center",
      color: "#800000",
      marginBottom: "40px",
      fontWeight: "700",
      fontSize: "28px",
    },
    loading: {
      textAlign: "center",
      fontSize: "18px",
      color: "#555",
    },
    tableTitle: {
      marginBottom: "10px",
      color: "#800000",
      textTransform: "capitalize",
      fontWeight: "600",
      fontSize: "20px",
    },
    tableWrapper: {
      overflowX: "auto",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(128,0,0,0.15)",
      marginBottom: "50px",
      backgroundColor: "#fff",
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0",
      borderRadius: "10px",
      overflow: "hidden",
      fontSize: "14px",
      color: "#444",
    },
    tableHead: {
      backgroundColor: "#800000",
      color: "#fff",
      userSelect: "none",
    },
    th: {
      padding: "14px 12px",
      textAlign: "left",
      fontWeight: "700",
      whiteSpace: "nowrap",
    },
    td: {
      padding: "12px 10px",
      borderBottom: "1px solid #eee",
      verticalAlign: "top",
      whiteSpace: "nowrap",
      fontSize: "13px",
    },
    rowEven: {
      backgroundColor: "#fafafa",
    },
    rowOdd: {
      backgroundColor: "#fff",
    },
  };

  const [data, setData] = useState({});
  const companyId = localStorage.getItem("company_id");
   const navigate = useNavigate();
  useEffect(() => {
    fetchData();
  }, []);


  useEffect(() => {
  const checkSession = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/client/session-check", {
        withCredentials: true,
      });
      if (!res.data.loggedIn) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("clientLoggedIn");
        localStorage.removeItem("company_id");
        navigate("/login-client");
      }
    } catch (err) {
      console.error("Client session check failed:", err);
    }
  };

  const interval = setInterval(checkSession, 60000); // Every 60 seconds
  return () => clearInterval(interval);
}, []);


useEffect(() => {
  const isClientLoggedIn = localStorage.getItem("clientLoggedIn");
  if (!isClientLoggedIn) {
    navigate("/login-client");
  }
}, []);
  const fetchData = async () => {
    try {
      const response = await axios.get(`http://localhost:5001/api/client-data/${companyId}`);
      setData(response.data);
    } catch (error) {
      console.error("Error fetching client data", error);
    }
  };
 
const handleLogout = async () => {
  await axios.post("http://localhost:5000/api/client/logout", {}, { withCredentials: true });
  localStorage.removeItem("clientLoggedIn");
  localStorage.removeItem("company_id");
  navigate("/login-client");
};


  const [updatedRemarks, setUpdatedRemarks] = useState({});

const handleRemarkChange = (index, value) => {
  setUpdatedRemarks(prev => ({ ...prev, [index]: value }));
};

const submitRemark = async (recordId, index, year) => {
  const client_remark = updatedRemarks[index];
  if (!client_remark) return alert("Please enter a remark");

  try {
    await axios.put(`http://localhost:5000/api/client-remark/${recordId}`, {
      client_remark,
      remark_seen: "unseen", // Optional
      year, // Pass the year to backend
    });
    alert("Remark submitted");
    fetchData(); // Refresh the data
  } catch (error) {
    console.error("Error submitting remark", error);
    alert("Failed to submit remark");
  }
};

  return (
    <div style={dashboardStyles.container}>
      <h1 style={dashboardStyles.heading}>Client Dashboard</h1>
      <button
              onClick={handleLogout}
              className="px-4 py-1 text-sm rounded bg-red-600 text-white hover:bg-red-700 transition"
            >
              Logout
            </button>
            
      <button onClick={fetchData}>🔄 Refresh Data</button>
      
      
    
      {Object.keys(data).length === 0 ? (
        <p style={dashboardStyles.loading}>Loading...</p>
      ) : (
        Object.entries(data).map(([tableName, tableData]) => (
          <div key={tableName} style={dashboardStyles.tableWrapper}>
            <h2 style={dashboardStyles.tableTitle}>
              {tableName.replace('data_', 'Year ')}
            </h2>
            <div style={{ overflowX: "auto" }}>
              <table style={dashboardStyles.table}>
              <thead style={dashboardStyles.tableHead}>
  <tr>
    {Object.keys(tableData[0] || {}).map((key, index) => (
      key !== "client_remark" && key !== "remark_seen" && (
        <th key={index} style={dashboardStyles.th}>
          {key.replaceAll("_", " ").replaceAll("remarks on", "Remarks (").replaceAll("2020", "2020)")}
        </th>
      )
    ))}
    <th style={dashboardStyles.th}>Client Remark</th>
    <th style={dashboardStyles.th}>Submit</th>
  </tr>
</thead>

<tbody>
  {tableData.map((item, index) => {
    // Extract the year from the table name or job_ref_no
    const year = tableName.split("_")[1] || new Date().getFullYear();

    return (
      <tr key={index} style={index % 2 === 0 ? dashboardStyles.rowEven : dashboardStyles.rowOdd}>
        {Object.entries(item).map(([key, value], i) => (
          key !== "client_remark" && key !== "remark_seen" && (
            <td key={i} style={dashboardStyles.td}>{value}</td>
          )
        ))}

        {/* Client Remark input */}
        <td style={dashboardStyles.td}>
          <input
            type="text"
            placeholder="Enter remark"
            value={updatedRemarks[index] || ""}
            onChange={(e) => handleRemarkChange(index, e.target.value)}
            className="border px-1 text-xs w-full"
          />
        </td>

        {/* Submit Button */}
        <td style={dashboardStyles.td}>
          <button
            onClick={() => submitRemark(item.id || item.job_ref_no, index, year)}
            className="bg-blue-600 text-white text-xs px-2 py-1 rounded"
          >
            Submit
          </button>
        </td>
      </tr>
    );
  })}
</tbody>


              </table>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ClientDashboardPage;

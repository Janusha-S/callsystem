import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CompanyIDPage() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/companies')
      .then(res => {
        setCompanies(res.data.companies || []);
      })
      .catch(err => console.error('Error fetching companies:', err));
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Company IDs</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Company ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Company Name</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(companies) && companies.length > 0 ? (
            companies.map(c => (
              <tr key={c.company_id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{c.company_id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{c.company_name}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="2" style={{ textAlign: 'center', padding: '8px' }}>
                No companies data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CompanyIDPage;

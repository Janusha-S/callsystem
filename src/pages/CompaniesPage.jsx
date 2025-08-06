import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [companyName, setCompanyName] = useState('');

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = () => {
    axios.get('http://localhost:5000/api/companies')
      .then(res => {
        setCompanies(res.data.companies || []);
      })
      .catch(err => console.error('Error fetching companies:', err));
  };

  const handleAddCompany = () => {
    if (!companyName.trim()) {
      alert('Please enter company name');
      return;
    }

    axios.post('http://localhost:5000/api/companies', { company_name: companyName })
      .then(() => {
        alert('Company added!');
        setCompanyName('');
        fetchCompanies();
      })
      .catch(err => console.error('Error adding company:', err));
  };

  // New function to delete a company
  const handleDeleteCompany = (companyId) => {
    if (!window.confirm('Are you sure you want to delete this company?')) return;

    axios.delete(`http://localhost:5000/api/companies/${companyId}`)
      .then(() => {
        alert('Company deleted!');
        // Update the companies list after deletion
        setCompanies(companies.filter(c => c.company_id !== companyId));
      })
      .catch(err => console.error('Error deleting company:', err));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Companies</h2>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Company ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Company Name</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(companies) && companies.length > 0 ? (
            companies.map(c => (
              <tr key={c.company_id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{c.company_id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{c.company_name}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                  <button
                    onClick={() => handleDeleteCompany(c.company_id)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center', padding: '8px' }}>
                No companies data available
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>Add New Company</h3>

      <input
        type="text"
        placeholder="Company Name"
        value={companyName}
        onChange={e => setCompanyName(e.target.value)}
        style={{ padding: '8px', marginRight: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
      />

      <button
        onClick={handleAddCompany}
        style={{ padding: '8px 16px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Add Company
      </button>
    </div>
  );
}

export default CompaniesPage;

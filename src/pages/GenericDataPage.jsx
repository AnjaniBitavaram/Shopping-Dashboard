import React, { useState, useEffect } from 'react';
import { Download, Plus, Edit2, Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import Modal from '../components/Modal';
import './Pages.css';

const generateMockData = (title) => {
  if (title === "Orders") return {
    columns: ["Order ID", "Date", "Customer", "Status", "Total"],
    data: [ ["#ORD-001", "Today", "John Doe", "Completed", "$120.00"], ["#ORD-002", "Yesterday", "Jane Smith", "Pending", "$45.50"], ["#ORD-003", "Yesterday", "Alice Brown", "Processing", "$210.00"], ["#ORD-004", "2 days ago", "Bob Johnson", "Completed", "$89.99"], ["#ORD-005", "3 days ago", "Charlie Davis", "Cancelled", "$315.00"] ]
  };
  if (title === "Products") return {
    columns: ["Product ID", "Name", "Category", "Inventory", "Status"],
    data: [ ["#PRD-99", "Wireless Earbuds", "Electronics", "342 in stock", "Active"], ["#PRD-42", "Mechanical Keyboard", "Electronics", "82 in stock", "Active"], ["#PRD-17", "Desk Mat", "Office", "12 in stock", "Low Stock"], ["#PRD-05", "Webcam 1080p", "Electronics", "0 in stock", "Out of Stock"] ]
  };
  if (title === "Customers") return {
    columns: ["Name", "Email", "Role", "Last Active", "Spent"],
    data: [ ["John Doe", "john@example.com", "Retailer", "2 hrs ago", "$1,240"], ["Jane Smith", "jane@demo.com", "Wholesaler", "1 day ago", "$5,000"], ["Alice Brown", "alice@company.com", "Retailer", "Just now", "$420"], ["Mark Taylor", "mark.t@mail.com", "Distributor", "5 hrs ago", "$8,350"] ]
  };
  if (title === "Invoices") return {
    columns: ["Invoice #", "Client", "Issued Date", "Amount", "Status"],
    data: [ ["INV-2025-01", "Acme Corp", "Jan 12, 2025", "$4,500", "Paid"], ["INV-2025-02", "Global Tech", "Jan 14, 2025", "$2,100", "Pending"], ["INV-2025-03", "StartUp Inc", "Jan 18, 2025", "$850", "Overdue"] ]
  };
  return {
    columns: ["ID", "Metric", "Value", "Status"],
    data: [ ["1", "User Engagement", "High", "Active"], ["2", "System Health", "99.9%", "Good"], ["3", "Pending Tasks", "14", "Pending"] ]
  };
};

export const GenericDataPage = ({ title }) => {
  const [columns, setColumns] = useState([]);
  const [data, setData] = useState([]);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('Add'); // 'Add' or 'Edit'
  const [editIndex, setEditIndex] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const mock = generateMockData(title);
    setColumns(mock.columns);
    setData(mock.data);
  }, [title]);

  const handleExportPDF = (e) => {
    e.preventDefault();
    try {
      const doc = new jsPDF();
      doc.text(`${title} Report`, 14, 15);
      
      if (typeof autoTable === 'function') {
        autoTable(doc, { head: [columns], body: data, startY: 20 });
      } else if (typeof doc.autoTable === 'function') {
        doc.autoTable({ head: [columns], body: data, startY: 20 });
      }
      
      doc.save(`${title.toLowerCase().replace(' ', '_')}_export.pdf`);
      
      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'success',
        title: 'PDF Exported Successfully',
        showConfirmButton: false,
        timer: 3000
      });
    } catch (error) {
      console.error("PDF Export failed:", error);
      Swal.fire('Export Error', 'The PDF generator module failed to load. Please check bundle mappings.', 'error');
    }
  };

  const handleAddNew = () => {
    setModalMode('Add');
    const initialForm = {};
    columns.forEach(col => initialForm[col] = '');
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleEdit = (rIdx, row) => {
    setModalMode('Edit');
    setEditIndex(rIdx);
    const initialForm = {};
    columns.forEach((col, cIdx) => initialForm[col] = row[cIdx]);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleDelete = (rIdx) => {
    Swal.fire({
      title: 'Delete this record?',
      text: "This action cannot be undone!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        const newData = [...data];
        newData.splice(rIdx, 1);
        setData(newData);
        Swal.fire('Deleted!', 'The record has been permanently removed.', 'success');
      }
    });
  };

  const handleSaveModal = (e) => {
    e.preventDefault();
    const rowArray = columns.map(col => formData[col] || '');
    
    if (modalMode === 'Add') {
      setData([rowArray, ...data]);
      Swal.fire('Added!', 'New record has been added successfully.', 'success');
    } else {
      const newData = [...data];
      newData[editIndex] = rowArray;
      setData(newData);
      Swal.fire('Updated!', 'The record has been updated successfully.', 'success');
    }
    setIsModalOpen(false);
  };

  const handleFormChange = (col, val) => {
    setFormData(prev => ({ ...prev, [col]: val }));
  };

  return (
    <div className="page-layout">
      <div className="page-header">
        <h1 className="page-title">{title}</h1>
        <div className="header-actions">
          <button className="btn-secondary" onClick={handleExportPDF} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)', cursor: 'pointer' }}>
            <Download size={16} /> Export PDF
          </button>
          <button className="btn-primary" onClick={handleAddNew} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', border: 'none', background: 'var(--accent-blue)', color: 'white', cursor: 'pointer' }}>
            <Plus size={16} /> Add New
          </button>
        </div>
      </div>

      <div className="widget-card table-container">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => {
                  let badgeClass = '';
                  let isBadge = cIdx === columns.length - 1; 
                  
                  if (isBadge) {
                    if (['Completed', 'Active', 'Good', 'Paid'].includes(cell)) badgeClass = 'status-badge success';
                    else if (['Pending', 'Processing', 'Low Stock'].includes(cell)) badgeClass = 'status-badge warning';
                    else badgeClass = 'status-badge error'; 
                  }
                  
                  return (
                    <td key={cIdx} style={cIdx === 0 ? { color: 'var(--text-muted)' } : {}}>
                      {isBadge ? <span className={badgeClass}>{cell}</span> : cell}
                    </td>
                  );
                })}
                <td>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => handleEdit(rIdx, row)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--accent-blue)' }} title="Edit"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(rIdx)} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--error-color)' }} title="Delete"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`${modalMode} ${title} Record`}>
        <form onSubmit={handleSaveModal}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {columns.map((col, idx) => {
              const isDate = col.toLowerCase().includes('date');
              const isStatus = col.toLowerCase().includes('status');
              
              return (
              <div key={idx} className="form-group" style={{ marginBottom: 0 }}>
                <label>{col}</label>
                {isDate ? (
                  <input 
                    type="date" 
                    className="form-input" 
                    value={formData[col] || ''} 
                    onChange={(e) => handleFormChange(col, e.target.value)}
                    required
                  />
                ) : isStatus ? (
                  <select 
                    className="form-input" 
                    value={formData[col] || ''} 
                    onChange={(e) => handleFormChange(col, e.target.value)}
                    required
                  >
                    <option value="" disabled>Select Status</option>
                    <option value="Completed">Completed</option>
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Active">Active</option>
                    <option value="Good">Good</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                    <option value="Paid">Paid</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                ) : (
                  <input 
                    type="text" 
                    className="form-input" 
                    value={formData[col] || ''} 
                    onChange={(e) => handleFormChange(col, e.target.value)}
                    placeholder={`Enter ${col.toLowerCase()}...`}
                    required
                  />
                )}
              </div>
            )})}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
              <button type="button" className="btn-secondary" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', border: 'none', background: 'var(--accent-blue)', color: 'white' }}>Save Record</button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

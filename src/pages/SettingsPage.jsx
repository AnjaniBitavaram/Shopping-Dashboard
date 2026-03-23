import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../store/dashboardSlice';
import Swal from 'sweetalert2';
import './Pages.css';

export const SettingsPage = () => {
  const dispatch = useDispatch();
  const globalProfile = useSelector(state => state.dashboard.profileData);
  const [formData, setFormData] = useState(globalProfile);
  
  useEffect(() => {
    setFormData(globalProfile);
  }, [globalProfile]);

  const handleSave = () => {
    dispatch(updateProfile(formData));
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Settings Saved Successfully',
      showConfirmButton: false,
      timer: 3000
    });
  };

  return (
    <div className="page-layout">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
      </div>
      <div className="settings-container">
        <div className="widget-card settings-card">
          <h3 style={{marginBottom: '16px'}}>Account Details</h3>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="form-input" />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="form-input" />
          </div>
          <div className="form-group">
            <label>Reporting Currency</label>
            <select className="form-input">
              <option>USD ($)</option>
              <option>EUR (€)</option>
              <option>GBP (£)</option>
            </select>
          </div>
          <button className="btn-primary" style={{marginTop: '16px', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer'}} onClick={handleSave}>Save Changes</button>
        </div>
        
        <div className="widget-card settings-card">
          <h3 style={{marginBottom: '16px'}}>Preferences & Notifications</h3>
          <div className="toggle-group">
            <span>Email Alerts for New Orders</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="toggle-group">
            <span>Weekly Report Digest</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="toggle-group">
            <span>Marketing Updates</span>
            <input type="checkbox" />
          </div>
          <div className="toggle-group">
            <span>Dark Mode Persistence</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
      </div>
    </div>
  );
};

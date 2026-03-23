import React, { useState } from 'react';
import { Search, Bell, Sun, Moon, Menu } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, updateProfile } from '../store/dashboardSlice';
import Modal from './Modal';
import Swal from 'sweetalert2';
import './Header.css';

const Header = () => {
  const { isDarkMode, toggleTheme, toggleSidebar } = useUI();
  const dispatch = useDispatch();
  const searchQuery = useSelector(state => state.dashboard.searchQuery);
  const globalProfile = useSelector(state => state.dashboard.profileData);
  
  // Profile Modal State
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileData, setProfileData] = useState(globalProfile);
  
  // Keep local form synced with global if global updates elsewhere
  React.useEffect(() => {
    setProfileData(globalProfile);
  }, [globalProfile]);

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };
  
  const handleImageImport = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setProfileData(prev => ({...prev, profileImg: e.target.result}));
      reader.readAsDataURL(file);
    }
  };
   
  const handleSaveProfile = (e) => {
    e.preventDefault();
    dispatch(updateProfile(profileData));
    setIsProfileModalOpen(false);
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'Profile Updated Successfully',
      showConfirmButton: false,
      timer: 3000
    });
  };

  return (
    <>
      <header className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="icon-btn mobile-menu-btn" onClick={toggleSidebar} aria-label="Toggle Menu">
            <Menu size={20} />
          </button>
          
          <div className="search-bar">
            <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search anything..." 
            value={searchQuery}
            onChange={handleSearch}
          />
          <span className="shortcut-key">⌘ K</span>
        </div>
        </div>
        
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button className="icon-btn notification-btn" aria-label="Notifications">
            <Bell size={20} />
            <span className="notification-dot"></span>
          </button>
          
          <div className="user-profile" onClick={() => setIsProfileModalOpen(true)} style={{ cursor: 'pointer' }} title="Edit Profile">
            <img src={globalProfile.profileImg} alt="User Profile" className="avatar" />
          </div>
        </div>
      </header>

      <Modal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} title="Edit Personal Details">
        <form onSubmit={handleSaveProfile}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '8px' }}>
              <img src={profileData.profileImg} alt="Preview" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--border-color)' }} />
              <div>
                <label className="btn-secondary" style={{ cursor: 'pointer', padding: '8px 16px', borderRadius: '8px', fontSize: '13px', display: 'inline-block', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}>
                  Import New Image
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageImport} />
                </label>
                <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: 'var(--text-secondary)' }}>Recommended format: JPG, PNG. Max 2MB.</p>
              </div>
            </div>
            
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Full Name</label>
              <input type="text" className="form-input" value={profileData.name} onChange={e => setProfileData({...profileData, name: e.target.value})} required />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Email Address</label>
              <input type="email" className="form-input" value={profileData.email} onChange={e => setProfileData({...profileData, email: e.target.value})} required />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Position / Role</label>
              <input type="text" className="form-input" value={profileData.position} onChange={e => setProfileData({...profileData, position: e.target.value})} />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
              <button type="button" className="btn-secondary" onClick={() => setIsProfileModalOpen(false)} style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }}>Cancel</button>
              <button type="submit" className="btn-primary" style={{ padding: '10px 20px', borderRadius: '8px', cursor: 'pointer', border: 'none', background: 'var(--accent-blue)', color: 'white' }}>Save Profile</button>
            </div>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default Header;

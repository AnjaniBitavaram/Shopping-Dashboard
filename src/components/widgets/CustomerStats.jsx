import React from 'react';
import { useSelector } from 'react-redux';
import { Building2, Truck, Store } from 'lucide-react';
import './CustomerStats.css';

const CustomerStats = () => {
  const { customerStats } = useSelector(state => state.dashboard);

  return (
    <div className="widget-card customer-stats">
      <div className="widget-header">
        <h3 className="widget-title">Customers</h3>
        <span className="widget-action">...</span>
      </div>
      <div className="stats-container">
        <div className="stat-item">
          <div className="stat-icon" style={{color: '#3751ff', backgroundColor: 'rgba(55, 81, 255, 0.1)'}}>
            <Store size={18} />
          </div>
          <div>
            <h4>{customerStats.retailers.toLocaleString()}</h4>
            <p>Retailers</p>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-icon" style={{color: '#2ed573', backgroundColor: 'rgba(46, 213, 115, 0.1)'}}>
            <Truck size={18} />
          </div>
          <div>
            <h4>{customerStats.distributors.toLocaleString()}</h4>
            <p>Distributors</p>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-icon" style={{color: '#ffa502', backgroundColor: 'rgba(255, 165, 2, 0.1)'}}>
            <Building2 size={18} />
          </div>
          <div>
            <h4>{customerStats.wholesalers.toLocaleString()}</h4>
            <p>Wholesalers</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CustomerStats;

import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Eye, Users, MousePointerClick, ShoppingBag } from 'lucide-react';
import './MetricCard.css';
import Modal from '../Modal';

const iconMap = {
  view: <Eye size={18} />,
  users: <Users size={18} />,
  click: <MousePointerClick size={18} />,
  bag: <ShoppingBag size={18} />
};

const MetricCard = ({ title, value, change, vs, trend, iconType }) => {
  const isUp = trend === 'up';
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="metric-card widget-card" onClick={() => setIsModalOpen(true)} style={{ cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
        <div className="metric-header">
          <span className="metric-title">{title}</span>
          <span className={`metric-icon metric-icon-${iconType}`}>
            {iconMap[iconType]}
          </span>
        </div>
        <div className="metric-value">{value}</div>
        <div className="metric-footer">
          <span className={`metric-trend trend-${isUp ? 'up' : 'down'}`}>
            {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {Math.abs(change)}%
          </span>
          <span className="metric-vs">{vs}</span>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`${title} Insights`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px' }}>
            <span>Current Value</span>
            <strong style={{ fontSize: '18px', color: 'var(--text-primary)' }}>{value}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px' }}>
            <span>Previous Period</span>
            <span>{vs.replace(' last period', '')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-primary)', padding: '12px', borderRadius: '8px' }}>
            <span>Net Change</span>
            <span className={`metric-trend trend-${isUp ? 'up' : 'down'}`} style={{ display: 'inline-flex', padding: 0, background: 'none' }}>
              {isUp ? '+' : '-'}{Math.abs(change)}%
            </span>
          </div>
          <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: '1.5' }}>
            This metric represents the total {title.toLowerCase()} across all integrated channels during the selected date range. Data is aggregated in real-time.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default MetricCard;

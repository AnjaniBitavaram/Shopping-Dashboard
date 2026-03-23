import React from 'react';
import { useSelector } from 'react-redux';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import './Charts.css';

const ActivityChart = () => {
  const { activeDays } = useSelector(state => state.dashboard);

  return (
    <div className="widget-card activity-chart">
      <div className="widget-header">
        <h3 className="widget-title">Most Day Active</h3>
        <span className="widget-action">...</span>
      </div>
      <div className="activity-value text-center" style={{marginBottom: '16px', textAlign: 'center'}}>
        <h2 style={{fontSize: '24px', color: 'var(--text-primary)'}}>8,162</h2>
      </div>
      <div className="chart-container" style={{ height: 180 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={activeDays} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#a4b0be', fontSize: 12}} />
            <Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} contentStyle={{ borderRadius: '8px', border: 'none' }} />
            <Bar dataKey="value" radius={[4, 4, 4, 4]}>
              {activeDays.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.day === 'Tue' ? '#3751ff' : '#ebeef5'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default ActivityChart;

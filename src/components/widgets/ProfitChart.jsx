import React from 'react';
import { useSelector } from 'react-redux';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Charts.css';

const ProfitChart = () => {
  const { totalProfit, profitChange, profitData } = useSelector(state => state.dashboard);

  return (
    <div className="widget-card profit-chart">
      <div className="widget-header">
        <div>
          <h3 className="widget-title">Total Profit</h3>
          <div className="profit-value">
            <h2>{totalProfit}</h2>
            <span className="trend-up">+{profitChange}% vs. last period</span>
          </div>
        </div>
      </div>
      <div className="chart-container" style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={profitData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3751ff" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3751ff" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#a4b0be', fontSize: 12}} />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Area type="monotone" dataKey="value" stroke="#3751ff" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
export default ProfitChart;

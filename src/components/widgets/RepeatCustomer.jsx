import React from 'react';
import { useSelector } from 'react-redux';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './Widgets.css';

const RepeatCustomer = () => {
  const { repeatCustomerRate } = useSelector(state => state.dashboard);
  const data = [
    { name: 'Rate', value: repeatCustomerRate },
    { name: 'Remaining', value: 100 - repeatCustomerRate }
  ];

  return (
    <div className="widget-card repeat-customer">
      <div className="widget-header">
        <h3 className="widget-title">Repeat Customer Rate</h3>
        <span className="widget-action">...</span>
      </div>
      
      <div className="gauge-container" style={{height: 180, position: 'relative'}}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={70}
              outerRadius={90}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              cornerRadius={10}
            >
              <Cell fill="var(--accent-green)" />
              <Cell fill="var(--bg-primary)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="gauge-value" style={{position: 'absolute', bottom: '0', left: '0', width: '100%', textAlign: 'center'}}>
          <h2 style={{fontSize: '36px', color: 'var(--text-primary)'}}>{repeatCustomerRate}%</h2>
        </div>
      </div>
      
      <div className="text-center" style={{marginTop: '16px', textAlign: 'center'}}>
        <p style={{fontSize: '13px', color: 'var(--text-secondary)'}}>On track for 80% target</p>
        <button className="btn-outline" style={{marginTop: '16px', width: '100%'}}>Show details</button>
      </div>
    </div>
  );
};
export default RepeatCustomer;

import React from 'react';
import { Calendar, ChevronDown, Download } from 'lucide-react';
import './Dashboard.css';
import MetricCard from './widgets/MetricCard';
import { useSelector } from 'react-redux';
import { 
  Eye, Users, MousePointerClick, ShoppingBag 
} from 'lucide-react';
import ProfitChart from './widgets/ProfitChart';
import ActivityChart from './widgets/ActivityChart';
import CustomerStats from './widgets/CustomerStats';
import RepeatCustomer from './widgets/RepeatCustomer';
import ProductTable from './widgets/ProductTable';
import AIAssistant from './widgets/AIAssistant';

const Dashboard = () => {
  const { metrics } = useSelector(state => state.dashboard);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="page-title">Dashboard</h1>
        
        <div className="header-actions">
          <div className="date-picker" onClick={() => alert("Selecting custom date range...")} style={{cursor: 'pointer'}}>
            <Calendar size={16} />
            <span>Jan 1, 2025 - Feb 1, 2025</span>
          </div>
          
          <div className="dropdown" onClick={() => alert("Changing period to Last 7 days...")} style={{cursor: 'pointer'}}>
            <span>Last 30 days</span>
            <ChevronDown size={14} />
          </div>
          
          <button className="btn-secondary" onClick={() => alert("Opening Widget Library...")}>Add widget</button>
          <button className="btn-primary" onClick={() => alert("Exporting Dashboard as PDF...")}>
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard 
          title="Page Views" 
          value={metrics.pageViews.value}
          change={metrics.pageViews.change}
          vs={metrics.pageViews.vs}
          trend={metrics.pageViews.trend}
          icon={<Eye size={20} />}
          iconColor="#3751ff"
        />
        <MetricCard 
          title="Visitors" 
          value={metrics.visitors.value}
          change={metrics.visitors.change}
          vs={metrics.visitors.vs}
          trend={metrics.visitors.trend}
          icon={<Users size={20} />}
          iconColor="#2ed573"
        />
        <MetricCard 
          title="Click" 
          value={metrics.click.value}
          change={metrics.click.change}
          vs={metrics.click.vs}
          trend={metrics.click.trend}
          icon={<MousePointerClick size={20} />}
          iconColor="#ff4757"
        />
        <MetricCard 
          title="Orders" 
          value={metrics.orders.value}
          change={metrics.orders.change}
          vs={metrics.orders.vs}
          trend={metrics.orders.trend}
          icon={<ShoppingBag size={20} />}
          iconColor="#9b59b6"
        />
      </div>

      <div className="dashboard-main-grid">
        <div className="grid-left">
          <ProfitChart />
          <CustomerStats />
          <ProductTable />
        </div>
        <div className="grid-right">
          <ActivityChart />
          <RepeatCustomer />
          <AIAssistant />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

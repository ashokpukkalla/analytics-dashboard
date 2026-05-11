import { DollarSign, Users, ShoppingCart, Eye } from 'lucide-react';
import StatCard from './components/StatCard';
import RevenueChart from './components/RevenueChart';
import TrafficChart from './components/TrafficChart';
import VisitorsChart from './components/VisitorsChart';
import OrdersTable from './components/OrdersTable';
import TopProducts from './components/TopProducts';
import './App.css';

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">A</div>
          <span className="logo-text">AnalyticsHub</span>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="nav-item active">
            <Eye size={18} />
            <span>Overview</span>
          </a>
          <a href="#" className="nav-item">
            <DollarSign size={18} />
            <span>Revenue</span>
          </a>
          <a href="#" className="nav-item">
            <Users size={18} />
            <span>Customers</span>
          </a>
          <a href="#" className="nav-item">
            <ShoppingCart size={18} />
            <span>Orders</span>
          </a>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <div>
            <h1 className="page-title">Dashboard Overview</h1>
            <p className="page-subtitle">Welcome back — here's what's happening today.</p>
          </div>
          <div className="header-right">
            <div className="avatar">AP</div>
          </div>
        </header>

        <section className="stats-grid">
          <StatCard title="Total Revenue" value="$382,800" change="+18.2% from last month" changeType="positive" icon={DollarSign} />
          <StatCard title="Active Users" value="12,480" change="+5.4% from last month" changeType="positive" icon={Users} />
          <StatCard title="Total Orders" value="3,093" change="+12.1% from last month" changeType="positive" icon={ShoppingCart} />
          <StatCard title="Page Views" value="98,240" change="-2.3% from last month" changeType="negative" icon={Eye} />
        </section>

        <section className="charts-row">
          <div className="chart-wide"><RevenueChart /></div>
          <div className="chart-narrow"><TrafficChart /></div>
        </section>

        <section className="charts-row">
          <div className="chart-wide"><VisitorsChart /></div>
          <div className="chart-narrow"><TopProducts /></div>
        </section>

        <section className="table-section">
          <OrdersTable />
        </section>
      </main>
    </div>
  );
}

export default App;

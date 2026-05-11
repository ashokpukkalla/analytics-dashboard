import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { weeklyVisitors } from '../data/mockData';

export default function VisitorsChart() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Weekly Visitors</h3>
          <p className="chart-subtitle">Visitors & page views this week</p>
        </div>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={weeklyVisitors} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <Tooltip
              contentStyle={{
                borderRadius: '8px',
                border: '1px solid #e5e7eb',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              }}
            />
            <Legend />
            <Bar dataKey="visitors" fill="#6366f1" radius={[4, 4, 0, 0]} />
            <Bar dataKey="pageViews" fill="#c4b5fd" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

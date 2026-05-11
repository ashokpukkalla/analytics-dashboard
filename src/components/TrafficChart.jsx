import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { trafficSources } from '../data/mockData';
import './TrafficChart.css';

const total = trafficSources.reduce((sum, item) => sum + item.value, 0);

export default function TrafficChart() {
  return (
    <div className="chart-card traffic-chart">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Traffic Sources</h3>
          <p className="chart-subtitle">Where your visitors come from</p>
        </div>
      </div>
      <div className="traffic-body">
        <div className="traffic-pie">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={trafficSources}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {trafficSources.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => [val.toLocaleString(), 'Visitors']}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="traffic-legend">
          {trafficSources.map((source) => (
            <div className="traffic-legend-item" key={source.name}>
              <div className="traffic-legend-left">
                <span className="traffic-dot" style={{ background: source.color }} />
                <span className="traffic-label">{source.name}</span>
              </div>
              <div className="traffic-legend-right">
                <span className="traffic-value">{source.value.toLocaleString()}</span>
                <span className="traffic-pct">{((source.value / total) * 100).toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

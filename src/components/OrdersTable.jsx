import { recentOrders } from '../data/mockData';
import './OrdersTable.css';

export default function OrdersTable() {
  return (
    <div className="chart-card orders-section">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Recent Orders</h3>
          <p className="chart-subtitle">Latest transactions across the platform</p>
        </div>
      </div>
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td>{order.customer}</td>
                <td className="product-name">{order.product}</td>
                <td className="amount">${order.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                <td>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td className="date">{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

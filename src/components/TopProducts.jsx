import { topProducts } from '../data/mockData';
import { TrendingUp, TrendingDown } from 'lucide-react';
import './TopProducts.css';

export default function TopProducts() {
  return (
    <div className="chart-card top-products">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Top Products</h3>
          <p className="chart-subtitle">Best performing products by revenue</p>
        </div>
      </div>
      <div className="products-list">
        {topProducts.map((product, index) => (
          <div className="product-row" key={product.name}>
            <div className="product-rank">#{index + 1}</div>
            <div className="product-info">
              <span className="product-item-name">{product.name}</span>
              <span className="product-sales">{product.sales} sales</span>
            </div>
            <div className="product-revenue">
              ${product.revenue.toLocaleString()}
            </div>
            <div className={`product-growth ${product.growth >= 0 ? 'positive' : 'negative'}`}>
              {product.growth >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {Math.abs(product.growth)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

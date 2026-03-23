import React from 'react';
import { useSelector } from 'react-redux';
import { Headphones, Watch, Smartphone, Gamepad2, Star } from 'lucide-react';
import './ProductTable.css';

const ProductTable = () => {
  const { products, searchQuery } = useSelector(state => state.dashboard);

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    product.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getIcon = (name) => {
    if (name.includes('Noise')) return <Headphones size={18} />;
    if (name.includes('Casio')) return <Watch size={18} />;
    if (name.includes('SAMSUNG')) return <Smartphone size={18} />;
    if (name.includes('Xbox')) return <Gamepad2 size={18} />;
    return <Watch size={18} />;
  };

  return (
    <div className="widget-card product-table-card">
      <div className="widget-header">
        <h3 className="widget-title">Best Selling Products</h3>
        <span className="widget-action">...</span>
      </div>
      <div className="table-responsive">
        <table className="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th className="text-right">SOLD</th>
              <th className="text-right">REVENUE</th>
              <th className="text-right">RATING</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr><td colSpan="5" className="text-center text-muted" style={{padding: '20px', textAlign: 'center'}}>No products found.</td></tr>
            ) : filteredProducts.map(product => (
              <tr key={product.id}>
                <td className="text-muted">{product.id}</td>
                <td>
                  <div className="product-name">
                    <div className="product-icon">{getIcon(product.name)}</div>
                    <span>{product.name}</span>
                  </div>
                </td>
                <td className="text-right text-muted">{product.sold} sold</td>
                <td className="text-right text-success">{product.revenue}</td>
                <td className="text-right">
                  <div className="rating">
                    <Star size={14} fill="#ffa502" color="#ffa502" />
                    <span>({product.rating})</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default ProductTable;

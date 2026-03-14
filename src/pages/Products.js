import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Dns, Database, Security, Router, Monitor } from 'lucide-react';
import './Products.css';

const categories = ['全部', '服务器', '存储', '安全', '网络', '软件'];

const products = [
  { id: 1, name: 'CloudServer Pro 企业版', category: '服务器', price: '¥15,800起', tags: ['热销', '新品'], icon: Dns },
  { id: 2, name: 'DataVault 存储阵列', category: '存储', price: '¥28,500起', tags: ['旗舰'], icon: Database },
  { id: 3, name: 'SecureGate 防火墙', category: '安全', price: '¥12,000起', tags: ['推荐'], icon: Security },
  { id: 4, name: 'NetSwitch 核心交换机', category: '网络', price: '¥8,600起', tags: [], icon: Router },
  { id: 5, name: 'OfficeSuite 办公软件', category: '软件', price: '¥2,800/年起', tags: ['热销'], icon: Monitor },
];

const Products = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(0);

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>产品中心</h1>
        <Search size={22} color="#64748B" />
      </div>

      <div className="categories">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={`cat-btn ${selected === idx ? 'active' : ''}`}
            onClick={() => setSelected(idx)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="products-list">
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <div className="product-icon">
              <product.icon size={32} />
            </div>
            <div className="product-info">
              {product.tags.length > 0 && (
                <div className="product-tags">
                  {product.tags.map((tag, i) => (
                    <span key={i} className={`tag ${tag === '热销' ? 'hot' : ''}`}>{tag}</span>
                  ))}
                </div>
              )}
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;

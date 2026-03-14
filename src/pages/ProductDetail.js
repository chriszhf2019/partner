import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Dns, MessageCircle, ShoppingCart } from 'lucide-react';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();

  const features = [
    '高性能Intel Xeon处理器',
    '支持弹性扩展，最大512GB内存',
    '企业级RAID存储配置',
    '7x24小时技术支持',
    '三年原厂质保',
  ];

  const specs = {
    'CPU': 'Intel Xeon Gold 6248R',
    '内存': '64GB DDR4 ECC',
    '存储': '2TB SSD RAID 1',
    '网络': '双千兆网口',
    '电源': '冗余550W电源',
  };

  return (
    <div className="product-detail-page">
      <div className="detail-header">
        <Link to="/products"><ArrowLeft size={24} color="#1E293B" /></Link>
        <h1>产品详情</h1>
        <div></div>
      </div>

      <div className="detail-content">
        <div className="detail-banner">
          <Dns size={60} color="rgba(255,255,255,0.5)" />
        </div>

        <div className="detail-body">
          <h2>CloudServer Pro 企业版</h2>
          <div className="detail-price">¥15,800起</div>

          <div className="features-section">
            <h3>产品特性</h3>
            {features.map((f, i) => (
              <div key={i} className="feature-item">
                <span className="check">✓</span> {f}
              </div>
            ))}
          </div>

          <div className="specs-section">
            <h3>技术规格</h3>
            <div className="specs-list">
              {Object.entries(specs).map(([k, v]) => (
                <div key={k} className="spec-row">
                  <span>{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-footer">
        <button className="chat-btn"><MessageCircle size={20} />咨询</button>
        <button className="order-btn"><ShoppingCart size={20} />立即下单</button>
      </div>
    </div>
  );
};

export default ProductDetail;

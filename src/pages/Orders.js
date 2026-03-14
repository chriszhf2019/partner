import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const orders = [
    { id: 'ORD20240310001', product: 'CloudServer Pro 企业版', amount: '¥158,000', status: '待发货', date: '2024-03-10' },
    { id: 'ORD20240309002', product: 'SecureGate 防火墙', amount: '¥36,000', status: '已发货', date: '2024-03-09' },
    { id: 'ORD20240308003', product: 'DataVault 存储阵列', amount: '¥285,000', status: '已完成', date: '2024-03-08' },
  ];

  const getStatusColor = (status) => {
    if (status === '待发货') return '#F59E0B';
    if (status === '已发货') return '#2563EB';
    if (status === '已完成') return '#10B981';
    return '#64748B';
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>订单管理</h1>
      </div>

      <div className="orders-tabs">
        {['全部', '待发货', '已发货', '已完成'].map((t, i) => (
          <button key={i} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="order-card" onClick={() => navigate(`/order/${order.id}`)}>
            <div className="order-header">
              <span className="order-id">{order.id}</span>
              <span className="order-status" style={{ color: getStatusColor(order.status) }}>{order.status}</span>
            </div>
            <div className="order-body">
              <div className="order-icon"><Package size={24} /></div>
              <div className="order-info">
                <h3>{order.product}</h3>
                <p>{order.date}</p>
              </div>
              <div className="order-amount">{order.amount}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;

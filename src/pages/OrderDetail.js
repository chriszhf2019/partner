import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import './OrderDetail.css';

const OrderDetail = () => {
  const { id } = useParams();

  const steps = [
    { status: 'completed', title: '订单已提交', time: '2024-03-10 14:30' },
    { status: 'completed', title: '订单已确认', time: '2024-03-10 15:00' },
    { status: 'current', title: '等待发货', time: '' },
    { status: 'pending', title: '等待收货', time: '' },
    { status: 'pending', title: '订单完成', time: '' },
  ];

  return (
    <div className="order-detail-page">
      <div className="detail-header">
        <Link to="/orders"><ArrowLeft size={24} color="#1E293B" /></Link>
        <h1>订单详情</h1>
        <div></div>
      </div>

      <div className="detail-content">
        <div className="status-card">
          <div className="status-icon">📦</div>
          <div>
            <h2>待发货</h2>
            <p>您的订单已确认，供应商正在准备发货</p>
          </div>
        </div>

        <div className="timeline-section">
          <h3>订单进度</h3>
          <div className="timeline">
            {steps.map((step, i) => (
              <div key={i} className={`timeline-item ${step.status}`}>
                <div className="timeline-dot">
                  {step.status === 'completed' && <Check size={12} color="white" />}
                </div>
                <div className="timeline-content">
                  <span>{step.title}</span>
                  {step.time && <small>{step.time}</small>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="info-section">
          <h3>订单信息</h3>
          <div className="info-row"><span>订单编号</span><span>{id}</span></div>
          <div className="info-row"><span>下单日期</span><span>2024-03-10</span></div>
          <div className="info-row"><span>订单状态</span><span>待发货</span></div>
        </div>

        <div className="info-section">
          <h3>费用明细</h3>
          <div className="info-row"><span>商品金额</span><span>¥158,000</span></div>
          <div className="info-row"><span>运费</span><span>免运费</span></div>
          <div className="info-row total"><span>实付金额</span><span>¥158,000</span></div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;

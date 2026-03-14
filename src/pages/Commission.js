import React from 'react';
import { Wallet } from 'lucide-react';
import './Commission.css';

const Commission = () => {
  return (
    <div className="commission-page">
      <div className="commission-header">
        <h1>佣金返利</h1>
      </div>

      <div className="commission-overview">
        <div className="overview-icon"><Wallet size={32} /></div>
        <div className="overview-label">累计佣金</div>
        <div className="overview-value">¥ 286,500</div>
        <div className="overview-stats">
          <div><span>待结算</span><strong>¥ 28,650</strong></div>
          <div><span>已提现</span><strong>¥ 257,850</strong></div>
        </div>
      </div>

      <div className="commission-section">
        <h3>返利政策</h3>
        <div className="policy-list">
          <div className="policy-item"><span>50万以下</span><strong>5%</strong></div>
          <div className="policy-item"><span>50-100万</span><strong>8%</strong></div>
          <div className="policy-item highlight"><span>100-200万</span><strong>12%</strong></div>
          <div className="policy-item"><span>200万以上</span><strong>15%</strong></div>
        </div>
      </div>

      <div className="commission-section">
        <h3>佣金记录</h3>
        <div className="record-list">
          <div className="record-item">
            <div><strong>2024年3月</strong><span>¥ 28,650</span></div>
            <span className="record-status pending">待结算</span>
          </div>
          <div className="record-item">
            <div><strong>2024年2月</strong><span>¥ 42,800</span></div>
            <span className="record-status">已结算</span>
          </div>
          <div className="record-item">
            <div><strong>2024年1月</strong><span>¥ 35,200</span></div>
            <span className="record-status">已结算</span>
          </div>
        </div>
      </div>

      <div className="withdraw-btn">申请提现</div>
    </div>
  );
};

export default Commission;

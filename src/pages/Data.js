import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { TrendingUp, Receipt, Wallet, Users, ArrowUp, ArrowDown } from 'lucide-react';
import './Data.css';

const Data = () => {
  const data = [
    { name: '1月', value: 30 },
    { name: '2月', value: 45 },
    { name: '3月', value: 35 },
    { name: '4月', value: 50 },
    { name: '5月', value: 42 },
    { name: '6月', value: 65 },
  ];

  return (
    <div className="data-page">
      <div className="data-header">
        <h1>数据中心</h1>
      </div>

      <div className="data-tabs">
        {['本月', '本季度', '本年'].map((t, i) => (
          <button key={i} className={`tab ${i === 0 ? 'active' : ''}`}>{t}</button>
        ))}
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon"><TrendingUp size={20} /></div>
          <div className="metric-info">
            <span>销售额</span>
            <strong>¥ 286,500</strong>
            <div className="metric-change positive"><ArrowUp size={12} /> +23.5%</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><Receipt size={20} /></div>
          <div className="metric-info">
            <span>订单数</span>
            <strong>12</strong>
            <div className="metric-change positive"><ArrowUp size={12} /> +8.2%</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><Wallet size={20} /></div>
          <div className="metric-info">
            <span>毛利</span>
            <strong>¥ 42,800</strong>
            <div className="metric-change positive"><ArrowUp size={12} /> +15.3%</div>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-icon"><Users size={20} /></div>
          <div className="metric-info">
            <span>客户数</span>
            <strong>8</strong>
            <div className="metric-change negative"><ArrowDown size={12} /> -2.1%</div>
          </div>
        </div>
      </div>

      <div className="data-section">
        <h3>销售趋势</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={data}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
              <Line type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="data-section">
        <h3>业绩排名</h3>
        <div className="rank-item highlight">
          <div className="rank-num">3</div>
          <div className="rank-info">
            <strong>我的排名</strong>
            <span>华东区第3名</span>
          </div>
          <div className="rank-value">¥ 286,500</div>
        </div>
        <div className="rank-item">
          <div className="rank-num">1</div>
          <div className="rank-info">
            <strong>上海XX公司</strong>
            <span>华东区第1名</span>
          </div>
          <div className="rank-value">¥ 520,000</div>
        </div>
        <div className="rank-item">
          <div className="rank-num">2</div>
          <div className="rank-info">
            <strong>杭州XX科技</strong>
            <span>华东区第2名</span>
          </div>
          <div className="rank-value">¥ 380,000</div>
        </div>
      </div>
    </div>
  );
};

export default Data;

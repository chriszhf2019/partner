import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, TrendingUp, ShoppingCart, School, BarChart3, Plus, Receipt, Wallet } from 'lucide-react';
import { colors } from '../theme';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { label: '商机数量', value: '12', unit: '个', icon: TrendingUp, color: colors.primary },
    { label: '待处理订单', value: '5', unit: '单', icon: Receipt, color: colors.success },
    { label: '待结算佣金', value: '8.6', unit: '万', icon: Wallet, color: colors.warning },
  ];

  const actions = [
    { label: '报备商机', icon: Plus, color: colors.primary, path: '/lead/add' },
    { label: '我要下单', icon: ShoppingCart, color: colors.success, path: '/products' },
    { label: '培训学习', icon: School, color: colors.warning, path: '/training' },
    { label: '数据查看', icon: BarChart3, color: '#8B5CF6', path: '/data' },
  ];

  const announcements = [
    { title: 'Q2季度返利政策发布，最高返点15%', time: '2024-03-10' },
    { title: '新产品CloudServer Pro正式上线', time: '2024-03-08' },
    { title: '渠道商培训直播将于周五举行', time: '2024-03-05' },
  ];

  return (
    <div className="home-page">
      {/* 头部 */}
      <div className="home-header">
        <div className="user-info">
          <div className="avatar">张</div>
          <div className="user-detail">
            <h2>欢迎回来，张经理</h2>
            <p>核心渠道商 · 华东区域</p>
          </div>
        </div>
        <Bell size={24} color="white" />
      </div>

      {/* 本月业绩 */}
      <div className="performance-card">
        <div className="perf-item">
          <span className="perf-label">本月业绩</span>
          <span className="perf-value">¥ 286,500</span>
        </div>
        <div className="perf-divider"></div>
        <div className="perf-item">
          <span className="perf-label">目标完成</span>
          <span className="perf-value">78.5%</span>
        </div>
      </div>

      {/* 数据概览 */}
      <div className="stats-section">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div className="stat-icon" style={{ background: `${stat.color}15` }}>
              <stat.icon size={22} color={stat.color} />
            </div>
            <div className="stat-label">{stat.label}</div>
            <div className="stat-value">
              {stat.value}<span>{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* 快捷操作 */}
      <div className="section">
        <h3 className="section-title">快捷操作</h3>
        <div className="actions-grid">
          {actions.map((action, idx) => (
            <div
              key={idx}
              className="action-item"
              style={{ background: `${action.color}15` }}
              onClick={() => navigate(action.path)}
            >
              <action.icon size={26} color={action.color} />
              <span style={{ color: action.color }}>{action.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 业绩趋势 */}
      <div className="section">
        <h3 className="section-title">业绩趋势</h3>
        <div className="chart-card">
          <div className="chart-bars">
            {[40, 60, 50, 70, 55, 85].map((val, idx) => (
              <div key={idx} className="chart-bar-wrapper">
                <div
                  className="chart-bar"
                  style={{
                    height: `${val * 1.2}px`,
                    background: idx === 5 ? 'linear-gradient(180deg, #2563EB, #3B82F6)' : '#E2E8F0'
                  }}
                ></div>
                <span className={`chart-label ${idx === 5 ? 'active' : ''}`}>{idx + 1}月</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 公告列表 */}
      <div className="section">
        <h3 className="section-title">最新公告</h3>
        <div className="announcements-card">
          {announcements.map((item, idx) => (
            <div key={idx} className="announcement-item">
              <div className="announcement-dot"></div>
              <span className="announcement-title">{item.title}</span>
              <span className="announcement-time">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

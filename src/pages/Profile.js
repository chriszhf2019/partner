import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, Wallet, BarChart, School, User, Building, FileText, Bell, HelpCircle, Phone, MessageSquare, Info, LogOut } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();

  const menus = [
    { icon: User, title: '个人信息', subtitle: '查看和修改个人资料' },
    { icon: Building, title: '企业信息', subtitle: '查看企业资质和授权' },
    { icon: FileText, title: '合同管理', subtitle: '查看和签署合同' },
    { icon: Bell, title: '消息通知', subtitle: '系统公告和站内消息', badge: 3 },
  ];

  const others = [
    { icon: HelpCircle, title: '帮助中心', subtitle: '常见问题解答' },
    { icon: Phone, title: '联系客服', subtitle: '获取人工帮助' },
    { icon: MessageSquare, title: '意见反馈', subtitle: '提出宝贵建议' },
    { icon: Info, title: '关于我们', subtitle: '版本信息 v1.0.0' },
  ];

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">张</div>
        <h2>张经理</h2>
        <span className="profile-badge">核心渠道商</span>

        <div className="profile-info">
          <div><span>企业名称</span><strong>深圳XX科技</strong></div>
          <div><span>授权区域</span><strong>华东区</strong></div>
          <div><span>渠道等级</span><strong>核心</strong></div>
        </div>
      </div>

      <div className="profile-section">
        <h3>我的业绩</h3>
        <div className="quick-links">
          <div className="quick-link" onClick={() => navigate('/commission')}>
            <Wallet size={22} />
            <span>佣金返利</span>
          </div>
          <div className="quick-link" onClick={() => navigate('/data')}>
            <BarChart size={22} />
            <span>数据查看</span>
          </div>
          <div className="quick-link" onClick={() => navigate('/training')}>
            <School size={22} />
            <span>培训学习</span>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>账户管理</h3>
        <div className="menu-list">
          {menus.map((menu, i) => (
            <div key={i} className="menu-item">
              <div className="menu-icon"><menu.icon size={20} /></div>
              <div className="menu-info">
                <strong>{menu.title}</strong>
                <span>{menu.subtitle}</span>
              </div>
              {menu.badge && <span className="menu-badge">{menu.badge}</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h3>其他设置</h3>
        <div className="menu-list">
          {others.map((menu, i) => (
            <div key={i} className="menu-item">
              <div className="menu-icon"><menu.icon size={20} /></div>
              <div className="menu-info">
                <strong>{menu.title}</strong>
                <span>{menu.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="logout-btn" onClick={() => navigate('/login')}>
        <LogOut size={18} /> 退出登录
      </button>
    </div>
  );
};

export default Profile;

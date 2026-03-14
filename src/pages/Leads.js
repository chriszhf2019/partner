import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, User, Phone, Package } from 'lucide-react';
import './Leads.css';

const Leads = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);

  const leads = [
    { id: 1, company: '深圳市XX科技有限公司', contact: '李经理', phone: '138****8888', product: 'CloudServer Pro', amount: '¥180,000', stage: '意向', status: '跟进中' },
    { id: 2, company: '广州XX医疗集团', contact: '王总监', phone: '139****9999', product: 'DataVault 存储', amount: '¥350,000', stage: '方案', status: '待成交' },
    { id: 3, company: '东莞XX制造企业', contact: '张主管', phone: '137****7777', product: 'SecureGate 防火墙', amount: '¥85,000', stage: '签约', status: '已成交' },
  ];

  const getStageColor = (stage) => {
    if (stage === '意向') return '#2563EB';
    if (stage === '方案') return '#F59E0B';
    if (stage === '签约') return '#10B981';
    return '#64748B';
  };

  return (
    <div className="leads-page">
      <div className="leads-header">
        <h1>商机管理</h1>
      </div>

      <div className="leads-tabs">
        {['全部', '跟进中', '已成交'].map((t, i) => (
          <button key={i} className={`tab ${tab === i ? 'active' : ''}`} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>

      <div className="leads-list">
        {leads.map((lead) => (
          <div key={lead.id} className="lead-card">
            <div className="lead-header">
              <h3>{lead.company}</h3>
              <span className="stage-badge" style={{ background: `${getStageColor(lead.stage)}20`, color: getStageColor(lead.stage) }}>{lead.stage}</span>
            </div>
            <div className="lead-info">
              <span><User size={14} /> {lead.contact}</span>
              <span><Phone size={14} /> {lead.phone}</span>
            </div>
            <div className="lead-info">
              <span><Package size={14} /> {lead.product}</span>
              <span className="lead-amount">{lead.amount}</span>
            </div>
          </div>
        ))}
      </div>

      <button className="add-lead-btn" onClick={() => navigate('/lead/add')}>
        <Plus size={24} /> 新增商机
      </button>
    </div>
  );
};

export default Leads;

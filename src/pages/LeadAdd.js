import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Info } from 'lucide-react';
import './LeadAdd.css';

const LeadAdd = () => {
  const navigate = useNavigate();

  return (
    <div className="lead-add-page">
      <div className="lead-add-header">
        <ArrowLeft size={24} onClick={() => navigate(-1)} />
        <h1>报备商机</h1>
        <div></div>
      </div>

      <div className="lead-add-form">
        <div className="notice">
          <Info size={18} />
          <p>提交商机后可获得报备保护期，60天内业绩归属于您</p>
        </div>

        <div className="form-section">
          <h3>企业信息</h3>
          <input type="text" placeholder="客户企业名称" />
          <input type="email" placeholder="企业邮箱（选填）" />
        </div>

        <div className="form-section">
          <h3>联系人信息</h3>
          <input type="text" placeholder="联系人姓名" />
          <input type="tel" placeholder="联系电话" />
        </div>

        <div className="form-section">
          <h3>需求信息</h3>
          <select>
            <option>请选择意向产品</option>
            <option>CloudServer Pro 企业版</option>
            <option>DataVault 存储阵列</option>
            <option>SecureGate 防火墙</option>
          </select>
          <input type="number" placeholder="预算金额（元）" />
          <textarea placeholder="备注说明（选填）" rows={3}></textarea>
        </div>

        <button className="submit-btn">提交商机</button>
      </div>
    </div>
  );
};

export default LeadAdd;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BusinessCenter, User, Phone, Message, Lock } from 'lucide-react';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    if (agreed) {
      navigate('/home');
    }
  };

  return (
    <div className="register-page">
      <div className="register-header">
        <h1>注册渠道商</h1>
        <p>加入我们，共创未来</p>
      </div>

      <form className="register-form" onSubmit={handleRegister}>
        <div className="form-group">
          <label>企业名称</label>
          <div className="input-wrapper">
            <BusinessCenter size={18} color="#94A3B8" />
            <input type="text" placeholder="请输入企业全称" />
          </div>
        </div>

        <div className="form-group">
          <label>联系人</label>
          <div className="input-wrapper">
            <User size={18} color="#94A3B8" />
            <input type="text" placeholder="请输入联系人姓名" />
          </div>
        </div>

        <div className="form-group">
          <label>手机号</label>
          <div className="input-wrapper">
            <Phone size={18} color="#94A3B8" />
            <input type="tel" placeholder="请输入手机号" />
          </div>
        </div>

        <div className="form-group">
          <label>验证码</label>
          <div className="input-wrapper">
            <Message size={18} color="#94A3B8" />
            <input type="text" placeholder="请输入验证码" style={{ flex: 1 }} />
            <button type="button" className="code-btn">获取验证码</button>
          </div>
        </div>

        <div className="form-group">
          <label>设置密码</label>
          <div className="input-wrapper">
            <Lock size={18} color="#94A3B8" />
            <input type="password" placeholder="请设置登录密码（至少6位）" />
          </div>
        </div>

        <div className="agreement">
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
          />
          <label htmlFor="agree">
            我已阅读并同意 <a href="#">《用户协议》</a> 和 <a href="#">《隐私政策》</a>
          </label>
        </div>

        <button type="submit" className="register-btn">注册</button>

        <div className="login-link">
          <span>已有账号？</span>
          <Link to="/login">立即登录</Link>
        </div>
      </form>
    </div>
  );
};

export default Register;

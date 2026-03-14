import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BusinessCenter, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { colors } from '../theme';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (phone && password.length >= 6) {
      navigate('/home');
    }
  };

  return (
    <div className="login-page">
      <div className="login-header">
        <div className="logo">
          <BusinessCenter size={40} color="white" />
        </div>
        <h1>渠道伙伴</h1>
        <p>连接合作伙伴，共创商业价值</p>
      </div>

      <form className="login-form" onSubmit={handleLogin}>
        <div className="form-group">
          <label>手机号</label>
          <div className="input-wrapper">
            <Phone size={18} color="#94A3B8" />
            <input
              type="tel"
              placeholder="请输入手机号"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>密码</label>
          <div className="input-wrapper">
            <Lock size={18} color="#94A3B8" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="forgot-password">
          <Link to="/forgot">忘记密码？</Link>
        </div>

        <button type="submit" className="login-btn">登录</button>

        <div className="register-link">
          <span>还没有账号？</span>
          <Link to="/register">立即注册</Link>
        </div>
      </form>
    </div>
  );
};

export default Login;

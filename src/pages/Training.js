import React from 'react';
import { useNavigate } from 'react-router-dom';
import { School, Play, Clock, Eye } from 'lucide-react';
import './Training.css';

const Training = () => {
  const navigate = useNavigate();

  const courses = [
    { id: 1, title: 'CloudServer Pro 产品详解', subtitle: '深入了解产品特性，掌握核心卖点', duration: '45分钟', views: '1,234', premium: true },
    { id: 2, title: 'B2B销售实战技巧', subtitle: '提升销售转化率的实战方法', duration: '60分钟', views: '2,567', premium: false },
    { id: 3, title: '企业存储解决方案', subtitle: '针对不同行业的存储方案推荐', duration: '30分钟', views: '856', premium: true },
  ];

  return (
    <div className="training-page">
      <div className="training-header">
        <h1>培训赋能</h1>
      </div>

      <div className="training-progress">
        <School size={32} />
        <div className="progress-info">
          <span>本月学习进度</span>
          <strong>已完成 4/6 课程</strong>
        </div>
      </div>

      <div className="training-section">
        <h3>课程分类</h3>
        <div className="category-grid">
          <div className="category-item" style={{ background: '#EFF6FF' }}>
            <div style={{ color: '#2563EB' }}>📦</div>
            <span style={{ color: '#2563EB' }}>产品培训</span>
            <small>12 课程</small>
          </div>
          <div className="category-item" style={{ background: '#ECFDF5' }}>
            <div style={{ color: '#10B981' }}>💰</div>
            <span style={{ color: '#10B981' }}>销售技巧</span>
            <small>8 课程</small>
          </div>
          <div className="category-item" style={{ background: '#FEF3C7' }}>
            <div style={{ color: '#F59E0B' }}>🧠</div>
            <span style={{ color: '#F59E0B' }}>解决方案</span>
            <small>6 课程</small>
          </div>
        </div>
      </div>

      <div className="training-section">
        <h3>推荐课程</h3>
        <div className="courses-list">
          {courses.map((course) => (
            <div key={course.id} className="course-card" onClick={() => navigate(`/course/${course.id}`)}>
              <div className="course-thumb">
                <Play size={32} />
                {course.premium && <span className="vip-badge">VIP</span>}
              </div>
              <div className="course-info">
                <h4>{course.title}</h4>
                <p>{course.subtitle}</p>
                <div className="course-meta">
                  <span><Clock size={12} /> {course.duration}</span>
                  <span><Eye size={12} /> {course.views}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Training;

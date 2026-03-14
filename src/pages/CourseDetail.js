import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Check, Download } from 'lucide-react';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();

  const chapters = [
    { num: '01', title: '产品概述', duration: '5:30', completed: true },
    { num: '02', title: '核心硬件配置', duration: '12:45', completed: true },
    { num: '03', title: '软件功能特性', duration: '10:20', completed: false },
    { num: '04', title: '应用场景分析', duration: '8:15', completed: false },
    { num: '05', title: '竞品对比与话术', duration: '8:10', completed: false },
  ];

  return (
    <div className="course-detail-page">
      <div className="course-banner">
        <Link to="/training"><ArrowLeft size={24} color="white" /></Link>
        <div className="banner-content">
          <Play size={48} />
          <span>VIP课程</span>
        </div>
      </div>

      <div className="course-content">
        <h2>CloudServer Pro 产品详解</h2>
        <div className="course-stats">
          <span><Clock size={14} /> 45分钟</span>
          <span><Eye size={14} /> 1,234次学习</span>
          <span>⭐ 4.8分</span>
        </div>

        <div className="course-section">
          <h3>课程简介</h3>
          <p>本课程详细介绍CloudServer Pro企业版服务器的产品特性、核心优势、应用场景以及销售话术。</p>
        </div>

        <div className="course-section">
          <h3>课程大纲</h3>
          {chapters.map((ch, i) => (
            <div key={i} className={`chapter-item ${ch.completed ? 'completed' : ''}`}>
              <div className="chapter-num">{ch.completed ? <Check size={14} /> : ch.num}</div>
              <div className="chapter-info">
                <span>{ch.title}</span>
                <small>{ch.duration}</small>
              </div>
              <Play size={20} />
            </div>
          ))}
        </div>

        <div className="course-section">
          <h3>相关资料</h3>
          <div className="download-item">
            <Download size={20} />
            <span>产品彩页.pdf</span>
            <small>2.4MB</small>
          </div>
        </div>
      </div>

      <div className="course-footer">
        <button>开始学习</button>
      </div>
    </div>
  );
};

export default CourseDetail;

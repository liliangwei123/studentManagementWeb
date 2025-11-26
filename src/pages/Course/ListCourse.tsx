import React from 'react';
import { Typography } from 'antd';
import CourseList from '@/components/CourseList';
import { Course } from '@/api/course'; // 修正类型导入（Student改为Course）
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const ListCourse: React.FC = () => {
  const navigate = useNavigate(); // 保留navigate，备用

  return (
    <div style={{ 
      padding: '16px', 
      background: '#fff0f3', 
      minHeight: 'calc(100vh - 160px)', 
      borderRadius: '8px' 
    }}>
      <Title level={2} style={{ 
        color: '#ff6b9d', 
        borderBottom: '2px solid #ffccd5', 
        paddingBottom: '12px',
        marginBottom: '24px',
        fontWeight: '600' 
      }}>
        课程列表管理
      </Title>
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '24px',
        boxShadow: '0 4px 12px rgba(255, 107, 157, 0.08)',
        minHeight: '400px'
      }}>
        {/* CourseList组件已包含编辑/删除功能，直接渲染即可 */}
        <CourseList />
      </div>
    </div>
  );
};

export default ListCourse;
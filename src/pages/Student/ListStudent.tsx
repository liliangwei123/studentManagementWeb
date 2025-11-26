import React from 'react';
import { Typography, message } from 'antd';
import StudentList from '@/components/StudentList';
import { Student } from '@/api/student';

const { Title } = Typography;

const ListStudent: React.FC = () => {

  // 处理学生编辑回调（跳转到编辑页面或触发编辑逻辑）
  const handleEditStudent = (student: Student) => {
    message.info(`准备编辑学生：${student.name}`);
    // 可跳转到编辑页面，例如：navigate(`/student/edit/${student.studentNo}`);
    // 或触发模态框编辑逻辑
  };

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
        学生列表管理
      </Title>
      <div style={{ 
        background: 'white', 
        borderRadius: '12px', 
        padding: '24px',
        boxShadow: '0 4px 12px rgba(255, 107, 157, 0.08)',
        minHeight: '400px'
      }}>
        {/* 传递编辑回调给StudentList组件 */}
        <StudentList onEditStudent={handleEditStudent} />
      </div>
    </div>
  );
};

export default ListStudent;
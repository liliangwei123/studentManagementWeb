import React from 'react';
import { Typography} from 'antd';
import StudentList from '@/components/StudentList';
import { Student } from '@/api/student';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const ListStudent: React.FC = () => {
  const navigate = useNavigate(); // 确保初始化

  const handleEditStudent = (student: Student) => {
    // 跳转到带学号的编辑页面
    navigate(`/student/edit/${student.studentNo}`); 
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
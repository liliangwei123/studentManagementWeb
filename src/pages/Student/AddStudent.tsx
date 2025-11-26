import React from 'react';
import { Typography } from 'antd';
import StudentForm from '@/components/StudentForm';

const { Title } = Typography;

const AddStudent: React.FC = () => {
  return (
    <div style={{ 
      padding: '10px', 
      background: '#fff0f3', 
      minHeight: '100%' 
    }}>
      <Title level={2} style={{ 
        color: '#ff6b9d', 
        borderBottom: '2px solid #ffccd5', 
        paddingBottom: '10px',
        marginBottom: '20px' 
      }}>
        新增学生信息
      </Title>
      <div style={{ 
        background: 'white', 
        borderRadius: '8px', 
        padding: '10px' 
      }}>
        <StudentForm />
      </div>
    </div>
  );
};

export default AddStudent;
import React, { useState } from 'react';
import { Card, Input, Button, Typography, Space, message, Descriptions, Spin, Alert } from 'antd';
import { SearchOutlined, UserOutlined } from '@ant-design/icons';
import { studentApi, Student, ApiResponse } from '@/api/student';

const { Text } = Typography; // 只保留使用到的 Text

const SearchStudent: React.FC = () => {
  const [studentNo, setStudentNo] = useState<string>('');
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const [messageApi, contextHolder] = message.useMessage();

  const handleSearch = async () => {
    if (!studentNo.trim()) {
      messageApi.warning('请输入学生学号！');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      setStudent(null);

      // 调用查询API
      const response: ApiResponse<Student> = await studentApi.getStudentByNo(Number(studentNo));
      
      console.log('查询结果：', response);
      
      // 检查响应状态
      if (response.data) {
        setStudent(response.data);
        setSuccessMsg('学生信息查询成功！');
        messageApi.success('查询成功');
      } else {
        setErrorMsg(response.message || '未找到该学生信息');
        messageApi.warning('未找到该学生');
      }
      
    } catch (error) {
      const err = error as Error;
      console.error('查询失败：', err);
      setErrorMsg(`查询失败：${err.message}`);
      messageApi.error('查询失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setStudentNo(e.target.value);
    // 输入变化时清空之前的结果和提示
    setErrorMsg('');
    setSuccessMsg('');
    setStudent(null);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div style={{ padding: '20px 0' }}>
      {contextHolder}
      
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <UserOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>根据学号查询学生</span>
          </div>
        }
        variant="outlined"
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        <div style={{ marginBottom: '24px' }}>
          <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
            <Input
              placeholder="请输入学生学号"
              value={studentNo}
              onChange={handleInputChange}
              onPressEnter={handleKeyPress}
              prefix={<SearchOutlined />}
              style={{ height: '40px' }}
            />
            <Button 
              type="primary" 
              onClick={handleSearch}
              loading={loading}
              style={{ 
                backgroundColor: '#ff6b9d', 
                borderColor: '#ff6b9d',
                height: '40px',
                width: '100px'
              }}
            >
              查询
            </Button>
          </Space.Compact>
        </div>

        {/* 提示信息 */}
        {successMsg && (
          <Alert 
            title={successMsg} 
            type="success" 
            showIcon 
            style={{ marginBottom: '16px' }} 
          />
        )}
        
        {errorMsg && (
          <Alert 
            title={errorMsg} 
            type="warning" 
            showIcon 
            style={{ marginBottom: '16px' }} 
          />
        )}

        {/* 加载状态 */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spin size="large" tip="正在查询..." style={{ color: '#ff6b9d' }} />
          </div>
        )}

        {/* 学生信息展示 */}
        {student && !loading && (
          <Card 
            title={<Text strong>学生信息详情</Text>}
            variant="outlined"
            style={{ marginTop: '16px', borderColor: '#ffccd5' }}
          >
            <Descriptions 
              bordered 
              column={{ xs: 1, sm: 2, lg: 3 }}
              size="middle"
              labelStyle={{ color: '#888', fontWeight: 'bold' }}
            >
              <Descriptions.Item label="学号" span={3}>
                <Text style={{ fontSize: '16px', color: '#ff6b9d' }} strong>
                  {student.studentNo}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="姓名" span={3}>
                <Text style={{ fontSize: '16px' }} strong>{student.name}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="性别">
                {student.gender === 'MALE' ? '男' : '女'}
              </Descriptions.Item>
              <Descriptions.Item label="出生日期">
                  {student.birthDate 
                  ? new Date(student.birthDate).toLocaleDateString('zh-CN', { 
                      year: 'numeric', 
                      month: '2-digit', 
                      day: '2-digit' 
                    }) 
                  : '无'}
              </Descriptions.Item>
              <Descriptions.Item label="紧急电话">
                {student.emergencyPhone}
              </Descriptions.Item>
              <Descriptions.Item label="家庭地址" span={3}>
                {student.homeAddress}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        )}

        {/* 空状态 */}
        {!student && !loading && !errorMsg && !successMsg && studentNo && (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#999',
            border: '1px dashed #ffccd5',
            borderRadius: '8px',
            marginTop: '16px'
          }}>
            <UserOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
            <div>暂无学生信息</div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default SearchStudent;
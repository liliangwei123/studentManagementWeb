import React, { useState } from 'react';
import { Card, Input, Button, Space, message, Alert, Descriptions, Modal } from 'antd';
import { DeleteOutlined, UserOutlined, SearchOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { studentApi, Student, ApiResponse } from '@/api/student';

const { confirm } = Modal;

const DeleteStudent: React.FC = () => {
  const [studentNo, setStudentNo] = useState<string>('');
  const [studentInfo, setStudentInfo] = useState<Student | null>(null);
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  // 查询学生信息
  const handleSearch = async () => {
    if (!studentNo.trim()) {
      messageApi.warning('请输入要删除的学生学号！');
      return;
    }

    try {
      setSearchLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      setStudentInfo(null);
      
      const response: ApiResponse<Student> = await studentApi.getStudentByNo(Number(studentNo));
      
      if (response.code === 0 && response.data) {
        setStudentInfo(response.data);
        setSuccessMsg('学生信息查询成功，确认无误后可点击删除！');
      } else {
        setErrorMsg(response.message || '未找到该学生信息');
      }
    } catch (error) {
      const err = error as Error;
      console.error('查询学生信息失败：', err);
      setErrorMsg(`查询失败：${err.message}`);
    } finally {
      setSearchLoading(false);
    }
  };

  // 确认删除
  const showDeleteConfirm = () => {
    if (!studentInfo) return;

    confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />,
      content: `您确定要删除学生【${studentInfo.name}(${studentInfo.studentNo})】吗？`,
      okText: '确认删除',
      cancelText: '取消',
      okType: 'danger',
      maskClosable: false,
      onOk: handleDelete,
    });
  };

  // 执行删除操作
  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      
      const response: ApiResponse<boolean> = await studentApi.deleteStudent(Number(studentInfo?.studentNo));
      
      if (response.code === 0 && response.data) {
        setSuccessMsg(`学生【${studentInfo?.name}】删除成功！`);
        setErrorMsg('');
        setStudentInfo(null);
        setStudentNo('');
        messageApi.success('删除成功！');
      } else {
        throw new Error(response.message || '删除学生信息失败');
      }
    } catch (error) {
      const err = error as Error;
      console.error('删除失败：', err);
      setErrorMsg(`删除失败：${err.message}`);
      messageApi.error(`删除失败：${err.message}`);
    } finally {
      setDeleteLoading(false);
    }
  };

  // 返回列表页
  const handleBack = () => {
    navigate('/student/list');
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
            <DeleteOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>删除学生信息</span>
          </div>
        }
        bordered={true}
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {/* 第一步：输入学号查询 */}
        <div style={{ marginBottom: '20px', padding: '16px', border: '1px dashed #ffccd5', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 12px 0', color: '#ff6b9d' }}>第一步：查询要删除的学生</h4>
          <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
            <Input
              placeholder="请输入要删除的学生学号"
              value={studentNo}
              onChange={(e) => setStudentNo(e.target.value)}
              onPressEnter={handleKeyPress}
              prefix={<UserOutlined />}
              style={{ height: '40px' }}
            />
            <Button 
              type="primary" 
              onClick={handleSearch}
              loading={searchLoading}
              style={{ 
                backgroundColor: '#ff6b9d', 
                borderColor: '#ff6b9d',
                height: '40px',
                width: '100px'
              }}
            >
              <SearchOutlined /> 查询
            </Button>
          </Space.Compact>
        </div>

        {/* 提示信息 */}
        {successMsg && (
          <Alert 
            message={successMsg} 
            type={studentInfo ? "info" : "success"} 
            showIcon 
            style={{ marginBottom: '16px' }} 
            closable
          />
        )}
        
        {errorMsg && (
          <Alert 
            message={errorMsg} 
            type="error" 
            showIcon 
            style={{ marginBottom: '16px' }} 
            closable
          />
        )}

        {/* 学生信息展示和删除操作 */}
        {studentInfo ? (
          <>
            <h4 style={{ margin: '0 0 16px 0', color: '#ff6b9d' }}>第二步：确认学生信息并删除</h4>
            
            <Card 
              bordered={true}
              style={{ 
                marginBottom: '20px', 
                borderColor: '#ffccd5',
                backgroundColor: '#fff5f7'
              }}
            >
              <Descriptions 
                bordered 
                column={{ xs: 1, sm: 2, lg: 3 }}
                size="middle"
                labelStyle={{ color: '#888', fontWeight: 'bold' }}
              >
                <Descriptions.Item label="学号" span={3}>
                  <span style={{ fontSize: '16px', color: '#ff6b9d', fontWeight: 'bold' }}>
                    {studentInfo.studentNo}
                  </span>
                </Descriptions.Item>
                <Descriptions.Item label="姓名" span={3}>
                  <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{studentInfo.name}</span>
                </Descriptions.Item>
                <Descriptions.Item label="性别">
                  {studentInfo.gender === 'MALE' ? '男' : '女'}
                </Descriptions.Item>
                <Descriptions.Item label="出生日期">
                  {studentInfo.birthDate?.split('T')[0] || studentInfo.birthDate}
                </Descriptions.Item>
                <Descriptions.Item label="紧急电话">
                  {studentInfo.emergencyPhone}
                </Descriptions.Item>
                <Descriptions.Item label="家庭地址" span={3}>
                  {studentInfo.homeAddress}
                </Descriptions.Item>
              </Descriptions>
            </Card>

            <div style={{ textAlign: 'right' }}>
              <Space>
                <Button onClick={handleBack} style={{ borderColor: '#ffccd5' }}>
                  返回
                </Button>
                <Button 
                  type="primary" 
                  danger 
                  onClick={showDeleteConfirm}
                  loading={deleteLoading}
                  icon={<DeleteOutlined />}
                  style={{ 
                    backgroundColor: '#ff4d4f', 
                    borderColor: '#ff4d4f',
                    padding: '0 24px'
                  }}
                >
                  确认删除
                </Button>
              </Space>
            </div>
          </>
        ) : (
          // 未查询到学生时的提示
          !errorMsg && studentNo && (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px', 
              color: '#999',
              border: '1px dashed #ffccd5',
              borderRadius: '8px',
              marginTop: '16px'
            }}>
              <UserOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
              <div>暂无学生信息，请输入正确的学号查询</div>
            </div>
          )
        )}
      </Card>
    </div>
  );
};

export default DeleteStudent;
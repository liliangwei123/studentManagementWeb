import { Card, Form, Input, Button, message, Select, Alert, Space } from 'antd';
import { UserOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { studentApi, Student, ApiResponse, UpdateStudentRequest } from '@/api/student';
import React, { useState, useEffect } from 'react';

const { Option } = Select;

const EditStudent: React.FC = () => {
  const [form] = Form.useForm();
  const [searchStudentNo, setSearchStudentNo] = useState<string>(''); // 用于查询的学号输入
  const [studentInfo, setStudentInfo] = useState<Student | null>(null); // 存储查询到的学生信息
  
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const navigate = useNavigate();
  const { studentNo: routeStudentNo } = useParams<{ studentNo: string }>();
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    if (routeStudentNo) {
      setSearchStudentNo(routeStudentNo); // 仅用于显示输入框内容
      handleSearch(routeStudentNo); // 直接传参，不依赖状态更新
    }
  }, [routeStudentNo]);

  // 查询学生信息（先输入学号查询）
  const handleSearch = async (manualNo?: string) => {
    const targetNo = manualNo || searchStudentNo; // 优先使用传入的学号
    if (!targetNo.trim()) {
      messageApi.warning('请输入要修改的学生学号！');
      return;
    }

    try {
      setSearchLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      
      const response: ApiResponse<Student> = await studentApi.getStudentByNo(Number(targetNo));

      
      if (response.code === 0 && response.data) {
        setStudentInfo(response.data);
        // 将学生信息填充到表单
        form.setFieldsValue({
          studentNo: response.data.studentNo,
          name: response.data.name,
          gender: response.data.gender,
          birthDate: response.data.birthDate?.split('T')[0] || response.data.birthDate,
          homeAddress: response.data.homeAddress,
          emergencyPhone: response.data.emergencyPhone,
        });
        setSuccessMsg('学生信息查询成功，可以开始修改！');
      } else {
        setErrorMsg(response.message || '未找到该学生信息');
        setStudentInfo(null);
      }
    } catch (error) {
      const err = error as Error;
      console.error('查询学生信息失败：', err);
      setErrorMsg(`查询失败：${err.message}`);
      setStudentInfo(null);
    } finally {
      setSearchLoading(false);
    }
  };

  // 提交修改
  const handleSubmit = async (values: any) => {
    if (!studentInfo) {
      messageApi.warning('请先查询要修改的学生！');
      return;
    }

    try {
      setSubmitLoading(true);
      
      // 构造修改请求数据
      const updateData: UpdateStudentRequest = {
        studentNo: Number(values.studentNo),
        name: values.name,
        gender: values.gender,
        birthDate: values.birthDate,
        homeAddress: values.homeAddress,
        emergencyPhone: values.emergencyPhone,
      };

      const response: ApiResponse<boolean> = await studentApi.updateStudent(updateData);
      
      if (response.data) {
        setSuccessMsg('学生信息修改成功！');
        messageApi.success('修改成功！');
        // 重置表单（可选）
        // setStudentInfo(null);
        // setSearchStudentNo('');
        // form.resetFields();
      } else {
        throw new Error(response.message || '修改学生信息失败');
      }
    } catch (error) {
      const err = error as Error;
      console.error('修改失败：', err);
      setErrorMsg(`修改失败：${err.message}`);
      messageApi.error(`修改失败：${err.message}`);
    } finally {
      setSubmitLoading(false);
    }
  };

  // 返回列表页
  const handleBack = () => {
    navigate('/student/list');
  };

  return (
    <div style={{ padding: '20px 0' }}>
      {contextHolder}
      
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <EditOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>修改学生信息</span>
          </div>
        }
        variant="outlined"
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {/* 第一步：输入学号查询 */}
        <div style={{ marginBottom: '20px', padding: '16px', border: '1px dashed #ffccd5', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 12px 0', color: '#ff6b9d' }}>第一步：查询要修改的学生</h4>
          <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
            <Input
              placeholder="请输入要修改的学生学号"
              value={searchStudentNo}
              onChange={(e) => setSearchStudentNo(e.target.value)}
              onPressEnter={() => handleSearch()}
              prefix={<UserOutlined />}
              style={{ height: '40px' }}
            />
            <Button 
              type="primary" 
              onClick={() => handleSearch()} // 改为无参调用，使用默认的searchStudentNo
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
            title={successMsg} 
            type="success" 
            showIcon 
            style={{ marginBottom: '16px' }} 
            closable
          />
        )}
        
        {errorMsg && (
          <Alert 
            title={errorMsg} 
            type="error" 
            showIcon 
            style={{ marginBottom: '16px' }} 
            closable
          />
        )}

        {/* 第二步：编辑表单（只有查询到学生后才显示） */}
        {studentInfo ? (
          <>
            <h4 style={{ margin: '0 0 16px 0', color: '#ff6b9d' }}>第二步：修改学生信息</h4>
            
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              style={{ maxWidth: '600px' }}
            >
              <Form.Item
                name="studentNo"
                label="学号"
                rules={[{ required: true, message: '请输入学号' }]}
              >
                <Input 
                  placeholder="请输入学号" 
                  disabled // 学号不可修改
                  prefix={<UserOutlined />}
                />
              </Form.Item>

              <Form.Item
                name="name"
                label="姓名"
                rules={[{ required: true, message: '请输入姓名' }]}
              >
                <Input placeholder="请输入姓名" />
              </Form.Item>

              <Form.Item
                name="gender"
                label="性别"
                rules={[{ required: true, message: '请选择性别' }]}
              >
                <Select placeholder="请选择性别">
                  <Option value="MALE">男</Option>
                  <Option value="FEMALE">女</Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="birthDate"
                label="出生日期"
                rules={[{ required: true, message: '请选择出生日期' }]}
              >
                <Input 
                  type="date" 
                  placeholder="请选择出生日期" 
                />
              </Form.Item>

              <Form.Item
                name="homeAddress"
                label="家庭地址"
                rules={[{ required: true, message: '请输入家庭地址' }]}
              >
                <Input.TextArea rows={3} placeholder="请输入家庭地址" />
              </Form.Item>

              <Form.Item
                name="emergencyPhone"
                label="紧急电话"
                rules={[
                  { required: true, message: '请输入紧急电话' },
                  { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号码' }
                ]}
              >
                <Input placeholder="请输入紧急电话" />
              </Form.Item>

              <Form.Item style={{ textAlign: 'right' }}>
                <Space>
                  <Button onClick={handleBack} style={{ borderColor: '#ffccd5' }}>
                    返回
                  </Button>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    loading={submitLoading}
                    style={{ backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' }}
                  >
                    保存修改
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </>
        ) : (
          // 未查询到学生时的提示
          !errorMsg && searchStudentNo && (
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

export default EditStudent;
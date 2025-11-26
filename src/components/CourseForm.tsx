// src/components/CourseForm.tsx
import React, { useState } from 'react';
import { Form, Input, InputNumber, Select, Button, message, Alert } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { courseApi, AddCourseRequest, ApiResponse } from '@/api/course';

const { Option } = Select;

const CourseForm: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const handleSubmit = async (values: AddCourseRequest) => {
    try {
      setLoading(true);
      setErrorMsg('');
      setSuccessMsg('');

      const response: ApiResponse<boolean> = await courseApi.addCourse(values);

      if (response.code === 0) { 
        setSuccessMsg('课程新增成功！即将返回列表...');
        messageApi.success('课程新增成功！');
        
        form.resetFields();
        setTimeout(() => navigate('/course/list'), 1500);
      } else {
        throw new Error(response.message || '新增课程失败，请稍后重试');
      }
    } catch (error) {
      const err = error as Error;
      console.error('新增课程失败：', err);
      setErrorMsg(`新增失败：${err.message}`);
      messageApi.error(`新增失败：${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/course/list');
  };

  return (
    <>
      {contextHolder}
      
      {/* 提示信息 */}
      {successMsg && (
        <Alert 
          title={successMsg} 
          type="success" 
          showIcon 
          style={{ marginBottom: '16px', borderColor: '#b7eb8f' }} 
          closable
        />
      )}
      
      {errorMsg && (
        <Alert 
          title={errorMsg} 
          type="error" 
          showIcon 
          style={{ marginBottom: '16px', borderColor: '#ffccc7' }} 
          closable
        />
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        style={{ maxWidth: '600px' }}
        initialValues={{
          courseType: 'Compulsory',
          status: 'NotStarted'      
        }}
      >
        <Form.Item
          name="courseCode"
          label="课程代码"
          rules={[
            { required: true, message: '请输入课程代码' },
            { pattern: /^[A-Za-z0-9]+$/, message: '课程代码只能包含字母和数字' },
            { max: 20, message: '课程代码长度不能超过20位' }
          ]}
        >
          <Input 
            placeholder="请输入课程代码（如：CS101）" 
            prefix={<BookOutlined style={{ color: '#ff6b9d' }} />}
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item
          name="name"
          label="课程名称"
          rules={[
            { required: true, message: '请输入课程名称' },
            { max: 50, message: '课程名称长度不能超过50位' }
          ]}
        >
          <Input 
            placeholder="请输入课程名称" 
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item
          name="major"
          label="所属专业"
          rules={[
            { required: true, message: '请输入所属专业' },
            { max: 30, message: '所属专业长度不能超过30位' }
          ]}
        >
          <Input 
            placeholder="请输入所属专业（如：计算机科学与技术）" 
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item
          name="semester"
          label="开设学期"
          rules={[
            { required: true, message: '请输入开设学期' },
          ]}
        >
          <Input 
            placeholder="请输入开设学期" 
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item
          name="credit"
          label="学分"
          rules={[
            { required: true, message: '请输入学分' },
            { type: 'number', min: 0.5, max: 10, message: '学分范围0.5-10' }
          ]}
        >
          <InputNumber 
            placeholder="请输入学分" 
            style={{ width: '100%', borderColor: '#ffccd5' }} 
            step={0.5}
            precision={1}
          />
        </Form.Item>

        <Form.Item
          name="classHours"
          label="课时"
          rules={[
            { required: true, message: '请输入课时' },
            { type: 'number', min: 1, max: 300, message: '课时范围1-300' }
          ]}
        >
          <InputNumber 
            placeholder="请输入课时" 
            style={{ width: '100%', borderColor: '#ffccd5' }} 
          />
        </Form.Item>

        <Form.Item
          name="courseType"
          label="课程类型"
          rules={[{ required: true, message: '请选择课程类型' }]}
        >
          <Select 
            placeholder="请选择课程类型"
            style={{ borderColor: '#ffccd5' }}
          >
            <Option value="Compulsory">必修课</Option>
            <Option value="Elective">选修课</Option>
            <Option value="Liberal">通识课</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="status"
          label="课程状态"
          rules={[{ required: true, message: '请选择课程状态' }]}
        >
          <Select 
            placeholder="请选择课程状态"
            style={{ borderColor: '#ffccd5' }}
          >
            <Option value="NotStarted">未开始</Option>
            <Option value="Ongoing">进行中</Option>
            <Option value="Completed">已完成</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="description"
          label="课程描述"
          rules={[
            { required: true, message: '请输入课程描述' },
            { max: 500, message: '课程描述长度不能超过500位' }
          ]}
        >
          <Input.TextArea 
            rows={4} 
            placeholder="请输入课程描述（如：本课程介绍计算机基础...）" 
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item style={{ textAlign: 'right' }}>
          <Button.Group>
            <Button 
              onClick={handleBack} 
              style={{ 
                borderColor: '#ffccd5', 
                color: '#ff6b9d' 
              }}
            >
              返回
            </Button>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              style={{ 
                backgroundColor: '#ff6b9d', 
                borderColor: '#ff6b9d' 
              }}
            >
              提交新增
            </Button>
          </Button.Group>
        </Form.Item>
      </Form>
    </>
  );
};

export default CourseForm;
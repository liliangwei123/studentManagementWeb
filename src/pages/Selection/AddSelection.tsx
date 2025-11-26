import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Typography, Alert } from 'antd';
import { SelectOutlined } from '@ant-design/icons';
import { studentCourseApi, SelectCourseRequest } from '@/api/studentCourse';

const { Title } = Typography;

const AddSelection: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [form] = Form.useForm();

  const handleSubmit = async (values: SelectCourseRequest) => {
    try {
      setLoading(true);
      setErrorMsg('');
      
      const response = await studentCourseApi.selectCourse(values);
      
      if (response.code === 0 && response.data) {
        message.success('选课成功！');
        form.resetFields();
      } else {
        setErrorMsg(response.message || '选课失败');
        message.error(response.message || '选课失败');
      }
    } catch (error) {
      const err = error as any;
      console.error('选课请求失败：', err);
      const errorDetail = err.response?.data?.message || err.message || '网络错误';
      setErrorMsg(`选课失败：${errorDetail}`);
      message.error('选课请求失败，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <SelectOutlined style={{ color: '#ff6b9d', marginRight: '8px' }} />
            <span>学生选课</span>
          </div>
        }
        variant="outlined"
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        <Title level={4} style={{ color: '#ff6b9d', marginBottom: '20px' }}>
          选课信息填写
        </Title>

        {/* 错误提示：修复Alert的message属性弃用问题 */}
        {errorMsg && (
          <Alert 
            title={errorMsg} 
            type="error" 
            showIcon 
            style={{ marginBottom: '20px' }} 
          />
        )}

        {/* 补全Form组件 */}
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          validateMessages={{
            required: '${label}不能为空！',
            types: {
              number: '${label}必须为数字！',
            },
          }}
        >
          {/* 学生学号字段 */}
          <Form.Item<SelectCourseRequest>
            name="studentNo"
            label="学生学号"
            rules={[
              { required: true },
              { 
                type: 'number', 
                transform: (value) => value ? Number(value) : undefined 
              }
            ]}
          >
            <Input 
              placeholder="请输入学生学号（如：2024001）" 
              style={{ borderRadius: '6px' }} 
              type="number"
            />
          </Form.Item>

          {/* 课程代码字段 */}
          <Form.Item<SelectCourseRequest>
            name="courseCode"
            label="课程代码"
            rules={[{ required: true }]}
          >
            <Input 
              placeholder="请输入课程代码（如：CS101）" 
              style={{ borderRadius: '6px' }} 
            />
          </Form.Item>

          {/* 提交按钮 */}
          <Form.Item>
            <div style={{ textAlign: 'right', marginTop: '20px' }}>
              <Button 
                type="primary" 
                htmlType="submit" 
                loading={loading}
                style={{ 
                  backgroundColor: '#ff6b9d', 
                  borderColor: '#ff6b9d',
                  borderRadius: '6px',
                  padding: '8px 24px'
                }}
              >
                提交选课
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default AddSelection;
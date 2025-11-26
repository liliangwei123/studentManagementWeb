import React, { useState } from 'react';
import { Form, Input, Select, DatePicker, Button, Typography, message } from 'antd';
import { UserAddOutlined } from '@ant-design/icons';
import { studentApi } from '@/api/student';
import type { Dayjs } from 'dayjs';


const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

// 调整FormData类型，适配DatePicker的Dayjs类型
interface FormData {
  studentNo: string;
  name: string;
  gender: 'MALE' | 'FEMALE';
  birthDate: Dayjs | null;
  homeAddress: string;
  emergencyPhone: string;
}

const StudentForm: React.FC = () => {
  const [form] = Form.useForm<FormData>();
  const [submitting, setSubmitting] = useState(false);

  // 表单提交处理（转换日期格式）
  const handleSubmit = async (values: FormData) => {
    try {
      setSubmitting(true);
      
      // 转换Dayjs日期为字符串
      const submitData = {
        ...values,
        birthDate: values.birthDate?.format('YYYY-MM-DD') || ''
      };
      
      await studentApi.addStudent(submitData);
      message.success('新增学生成功！');
      form.resetFields(); // 重置表单
    } catch (error) {
      message.error((error as Error).message || '新增学生失败');
    } finally {
      setSubmitting(false);
    }
  };

  // 手机号验证规则
  const validatePhone = (_: any, value: string) => {
    if (!value) {
      return Promise.reject(new Error('请输入紧急电话'));
    }
    if (!/^1[3-9]\d{9}$/.test(value)) {
      return Promise.reject(new Error('请输入有效的11位手机号'));
    }
    return Promise.resolve();
  };

  return (
    <div style={{ 
      background: '#fff', 
      padding: '24px', 
      borderRadius: '8px', 
      boxShadow: '0 2px 12px 0 rgba(255, 107, 157, 0.1)' 
    }}>
      <Title level={4} style={{ 
        marginBottom: '20px', 
        color: '#ff6b9d', 
        display: 'flex', 
        alignItems: 'center' 
      }}>
        <UserAddOutlined style={{ marginRight: '8px' }} />
        新增学生信息
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{
          gender: 'MALE',
        }}
      >
        {/* 学号 */}
        <Form.Item<FormData>
          name="studentNo"
          label="学号"
          rules={[{ required: true, message: '请输入学号' }]}
        >
          <Input 
            placeholder="请输入学号" 
            disabled={submitting}
            className="custom-input"
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        {/* 姓名 */}
        <Form.Item<FormData>
          name="name"
          label="姓名"
          rules={[{ required: true, message: '请输入姓名' }]}
        >
          <Input 
            placeholder="请输入姓名" 
            disabled={submitting}
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        {/* 性别 */}
        <Form.Item<FormData>
          name="gender"
          label="性别"
          rules={[{ required: true, message: '请选择性别' }]}
        >
          <Select 
            disabled={submitting}
            style={{ borderColor: '#ffccd5' }}
          >
            <Option value="MALE">男</Option>
            <Option value="FEMALE">女</Option>
          </Select>
        </Form.Item>

        {/* 出生日期 */}
        <Form.Item<FormData>
          name="birthDate"
          label="出生日期"
          rules={[{ required: true, message: '请选择出生日期' }]}
        >
          <DatePicker 
            style={{ width: '100%', borderColor: '#ffccd5' }} 
            disabled={submitting}
            format="YYYY-MM-DD"
          />
        </Form.Item>

        {/* 家庭地址 */}
        <Form.Item<FormData>
          name="homeAddress"
          label="家庭地址"
          rules={[{ required: true, message: '请输入家庭地址' }]}
        >
          <TextArea 
            rows={3} 
            placeholder="请输入家庭地址" 
            disabled={submitting}
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        {/* 紧急电话 */}
        <Form.Item<FormData>
          name="emergencyPhone"
          label="紧急电话"
          rules={[{ validator: validatePhone }]}
        >
          <Input 
            placeholder="请输入11位手机号" 
            maxLength={11} 
            disabled={submitting}
            style={{ borderColor: '#ffccd5' }}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={submitting}
            block
            style={{ 
              backgroundColor: '#ff6b9d', 
              borderColor: '#ff6b9d',
              height: '40px',
              fontSize: '16px',
              transition: 'all 0.3s'
            }}
            // 移除无效的hoverStyle，改用CSS transition
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#ff85aa';
              (e.target as HTMLButtonElement).style.borderColor = '#ff85aa';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#ff6b9d';
              (e.target as HTMLButtonElement).style.borderColor = '#ff6b9d';
            }}
          >
            新增学生
          </Button>
        </Form.Item>
      </Form>
      
      {/* 全局样式补充 */}
      <style>
        {`
          .custom-input:focus,
          .ant-input:focus,
          .ant-input-focused,
          .ant-select-focused .ant-select-selector,
          .ant-picker-focused {
            border-color: #ff6b9d !important;
            box-shadow: 0 0 0 2px rgba(255, 107, 157, 0.2) !important;
          }
        `}
      </style>
    </div>
  );
};

export default StudentForm;
import { Card, Form, Input, InputNumber, Select, Button, message, Alert, Space } from 'antd';
import { BookOutlined, EditOutlined, SearchOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import { courseApi, Course, ApiResponse, UpdateCourseRequest } from '@/api/course';
import React, { useState, useEffect } from 'react';

const { Option } = Select;

const EditCourse: React.FC = () => {
  const [form] = Form.useForm();
  const [searchCourseCode, setSearchCourseCode] = useState<string>('');
  const [courseInfo, setCourseInfo] = useState<Course | null>(null);
  
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [submitLoading, setSubmitLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const navigate = useNavigate();
  // 关键修改1：路由参数改为courseCode（和列表页跳转的参数一致）
  const { courseCode: routeCourseCode } = useParams<{ courseCode: string }>(); 
  const [messageApi, contextHolder] = message.useMessage();

  // 关键修改2：路由参数自动查询（调整变量名适配courseCode）
  useEffect(() => {
    if (routeCourseCode) {
      setSearchCourseCode(routeCourseCode);
      handleSearch(routeCourseCode);
    }
  }, [routeCourseCode]);

  // 保留原有查询逻辑（无需修改）
  const handleSearch = async (manualCode?: string) => {
    const targetCode = manualCode || searchCourseCode.trim();
    if (!targetCode) {
      messageApi.warning('请输入要修改的课程代码！');
      return;
    }

    try {
      setSearchLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      
      const response: ApiResponse<Course> = await courseApi.getCourseByCode(targetCode);

      if (response.code === 0 && response.data) {
        setCourseInfo(response.data);
        form.setFieldsValue({
          courseCode: response.data.courseCode,
          name: response.data.name,
          major: response.data.major,
          semester: response.data.semester,
          credit: response.data.credit,
          classHours: response.data.classHours,
          courseType: response.data.courseType,
          status: response.data.status,
          description: response.data.description
        });
        setSuccessMsg('课程信息加载成功，可以开始修改！');
      } else {
        setErrorMsg(response.message || '未找到该课程信息');
        setCourseInfo(null);
      }
    } catch (error) {
      const err = error as Error;
      console.error('查询课程信息失败：', err);
      setErrorMsg(`查询失败：${err.message}`);
      setCourseInfo(null);
    } finally {
      setSearchLoading(false);
    }
  };

  // 保留原有提交逻辑（无需修改）
  const handleSubmit = async (values: any) => {
    if (!courseInfo) {
      messageApi.warning('请先加载课程信息！');
      return;
    }

    try {
      setSubmitLoading(true);
      
      const updateData: UpdateCourseRequest = {
        courseCode: values.courseCode,
        name: values.name,
        major: values.major,
        semester: values.semester,
        credit: values.credit,
        classHours: values.classHours,
        courseType: values.courseType,
        status: values.status,
        description: values.description
      };

      const response: ApiResponse<boolean> = await courseApi.updateCourse(updateData);
      
      if (response.code === 0 && response.data) {
        setSuccessMsg('课程信息修改成功！');
        messageApi.success('修改成功！');
        // 可选：修改成功后返回列表页
        // setTimeout(() => navigate('/course/list'), 1500);
      } else {
        throw new Error(response.message || '修改课程信息失败');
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

  const handleBack = () => {
    navigate('/course/list');
  };

  return (
    <div style={{ padding: '20px 0' }}>
      {contextHolder}
      
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <EditOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>修改课程信息</span>
            {/* 显示当前编辑的课程号 */}
            {routeCourseCode && <span style={{ marginLeft: '10px', color: '#999', fontSize: '14px' }}>（课程号：{routeCourseCode}）</span>}
          </div>
        }
        variant="outlined"
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {/* 关键修改3：路由带课程号时隐藏手动查询框，否则显示 */}
        {!routeCourseCode && (
          <div style={{ marginBottom: '20px', padding: '16px', border: '1px dashed #ffccd5', borderRadius: '8px' }}>
            <h4 style={{ margin: '0 0 12px 0', color: '#ff6b9d' }}>第一步：查询要修改的课程</h4>
            <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
              <Input
                placeholder="请输入要修改的课程代码"
                value={searchCourseCode}
                onChange={(e) => setSearchCourseCode(e.target.value)}
                onPressEnter={() => handleSearch()}
                prefix={<BookOutlined />}
                style={{ height: '40px' }}
              />
              <Button 
                type="primary" 
                onClick={() => handleSearch()}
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
        )}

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

        {/* 加载中提示 */}
        {routeCourseCode && !courseInfo && !errorMsg && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <span>正在加载课程信息...</span>
          </div>
        )}

        {courseInfo ? (
          <>
            <h4 style={{ margin: '0 0 16px 0', color: '#ff6b9d' }}>{routeCourseCode ? '课程信息修改' : '第二步：修改课程信息'}</h4>
            
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              style={{ maxWidth: '600px' }}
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
                  placeholder="请输入课程代码" 
                  disabled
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
                  placeholder="请输入所属专业" 
                />
              </Form.Item>

              <Form.Item
                name="semester"
                label="开设学期"
                rules={[
                  { required: true, message: '请输入开设学期' }
                ]}
              >
                <Input 
                  placeholder="请输入开设学期" 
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
                  style={{ width: '100%' }} 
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
                  style={{ width: '100%' }} 
                />
              </Form.Item>

              <Form.Item
                name="courseType"
                label="课程类型"
                rules={[{ required: true, message: '请选择课程类型' }]}
              >
                <Select 
                  placeholder="请选择课程类型"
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
                  rows={3}
                  placeholder="请输入课程描述" 
                />
              </Form.Item>

              <Form.Item style={{ textAlign: 'right' }}>
                <Space>
                  <Button 
                    onClick={handleBack} 
                    style={{ borderColor: '#ffccd5' }}
                  >
                    返回
                  </Button>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    loading={submitLoading}
                    style={{ 
                      backgroundColor: '#ff6b9d', 
                      borderColor: '#ff6b9d' 
                    }}
                  >
                    保存修改
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </>
        ) : (
          !errorMsg && searchCourseCode && !routeCourseCode && (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px', 
              color: '#999',
              border: '1px dashed #ffccd5',
              borderRadius: '8px',
              marginTop: '16px'
            }}>
              <BookOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
              <div>暂无课程信息，请输入正确的课程代码查询</div>
            </div>
          )
        )}
      </Card>
    </div>
  );
};

export default EditCourse;
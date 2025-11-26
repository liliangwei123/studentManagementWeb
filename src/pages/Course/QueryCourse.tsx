import React, { useState } from 'react';
import { Card, Input, Button, Space, Alert, Descriptions, message } from 'antd';
import { SearchOutlined, BookOutlined } from '@ant-design/icons';
// 导入后端匹配的类型
import { courseApi, Course, ApiResponse } from '@/api/course';

const QueryCourse: React.FC = () => {
  const [courseCode, setCourseCode] = useState<string>(''); // 输入的课程代码
  const [courseInfo, setCourseInfo] = useState<Course | null>(null); // 查询结果
  const [loading, setLoading] = useState<boolean>(false); // 查询加载状态
  const [errorMsg, setErrorMsg] = useState<string>(''); // 错误提示
  const [successMsg, setSuccessMsg] = useState<string>(''); // 成功提示

  const [messageApi, contextHolder] = message.useMessage();

  // 课程类型/状态映射（匹配后端返回的枚举名称）
  const courseTypeMap = {
    Compulsory: '必修课',
    Elective: '选修课',
    Liberal: '通识课'
  };
  const courseStatusMap = {
    NotStarted: '未开始',
    Ongoing: '进行中',
    Completed: '已完成'
  };

  // 核心查询逻辑（调用后端getCourseByCode接口）
  const handleQueryCourse = async () => {
    // 输入校验
    if (!courseCode.trim()) {
      messageApi.warning('请输入课程代码！');
      return;
    }

    try {
      setLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      setCourseInfo(null);

      // 【修改1】把ServiceResponse改为ApiResponse（匹配导入的类型）
      const response: ApiResponse<Course> = await courseApi.getCourseByCode(courseCode.trim());

      // 【修改2】把response.success改为response.code === 0（匹配学生模块的判断逻辑）
      if (response.code === 0 && response.data) {
        setCourseInfo(response.data);
        setSuccessMsg('课程信息查询成功！');
      } else {
        // 展示后端返回的错误信息（如"课程不存在"）
        setErrorMsg(response.message || '查询课程失败');
      }
    } catch (error) {
      // 捕获网络错误或其他异常
      const err = error as Error;
      console.error('课程查询异常：', err);
      setErrorMsg(`查询失败：${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // 回车触发查询
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleQueryCourse();
    }
  };

  // 重置查询条件
  const handleReset = () => {
    setCourseCode('');
    setCourseInfo(null);
    setErrorMsg('');
    setSuccessMsg('');
  };

  return (
    <div style={{ padding: '20px 0' }}>
      {contextHolder} {/* Antd message组件必须的holder */}

      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <BookOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>课程信息查询</span>
          </div>
        }
        bordered={true}
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {/* 1. 查询条件输入区域 */}
        <div style={{ marginBottom: '20px', padding: '16px', border: '1px dashed #ffccd5', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 12px 0', color: '#ff6b9d' }}>查询条件</h4>
          <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
            <Input
              placeholder="请输入课程代码（如：CS101）"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              onPressEnter={handleKeyPress}
              prefix={<BookOutlined style={{ color: '#ff6b9d' }} />}
              style={{ height: '40px' }}
            />
            <Button 
              type="primary" 
              onClick={handleQueryCourse}
              loading={loading}
              style={{ 
                backgroundColor: '#ff6b9d', 
                borderColor: '#ff6b9d',
                height: '40px',
                width: '100px'
              }}
            >
              <SearchOutlined /> 查询
            </Button>
            <Button 
              type="default" 
              onClick={handleReset}
              style={{ height: '40px', width: '80px' }}
            >
              重置
            </Button>
          </Space.Compact>
        </div>

        {/* 2. 提示信息区域 */}
        {successMsg && (
          <Alert 
            message={successMsg} 
            type="success" 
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

        {/* 3. 课程详情展示区域（查询成功后显示） */}
        {courseInfo && (
          <div style={{ marginTop: '20px' }}>
            <h4 style={{ margin: '0 0 16px 0', color: '#ff6b9d' }}>课程详情</h4>
            <Card 
              bordered={true}
              style={{ 
                borderColor: '#ffccd5',
                backgroundColor: '#fff5f7'
              }}
            >
              <Descriptions 
                bordered 
                column={{ xs: 1, sm: 2, lg: 3 }}
                size="middle"
                labelStyle={{ color: '#888', fontWeight: 'bold' }}
                contentStyle={{ color: '#333' }}
              >
                <Descriptions.Item label="课程ID" span={3}>
                  <span style={{ fontSize: '16px', color: '#ff6b9d', fontWeight: 'bold' }}>
                    {courseInfo.id}
                  </span>
                </Descriptions.Item>
                <Descriptions.Item label="课程代码" span={3}>
                  <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{courseInfo.courseCode}</span>
                </Descriptions.Item>
                <Descriptions.Item label="课程名称" span={3}>
                  <span style={{ fontSize: '16px', fontWeight: 'bold' }}>{courseInfo.name}</span>
                </Descriptions.Item>
                <Descriptions.Item label="所属专业">{courseInfo.major}</Descriptions.Item>
                <Descriptions.Item label="开设学期">{courseInfo.semester}</Descriptions.Item>
                <Descriptions.Item label="课程类型">{courseTypeMap[courseInfo.courseType as keyof typeof courseTypeMap]}</Descriptions.Item>
                <Descriptions.Item label="学分">{courseInfo.credit} 学分</Descriptions.Item>
                <Descriptions.Item label="课时">{courseInfo.classHours} 课时</Descriptions.Item>
                <Descriptions.Item label="课程状态">{courseStatusMap[courseInfo.status as keyof typeof courseStatusMap]}</Descriptions.Item>
                <Descriptions.Item label="课程描述" span={3}>
                  {courseInfo.description || '无'}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </div>
        )}

        {/* 4. 空结果提示（无错误但无数据） */}
        {!courseInfo && !errorMsg && courseCode && (
          <div style={{ 
            textAlign: 'center', 
            padding: '40px', 
            color: '#999',
            border: '1px dashed #ffccd5',
            borderRadius: '8px',
            marginTop: '16px'
          }}>
            <BookOutlined style={{ fontSize: '32px', marginBottom: '8px' }} />
            <div>暂无课程信息，请检查课程代码是否正确</div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default QueryCourse;
import React, { useState } from 'react';
import { Card, Input, Button, Space, message, Alert, Descriptions, Modal } from 'antd';
import { DeleteOutlined, BookOutlined, SearchOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
// 统一使用ApiResponse（和学生部分保持一致）
import { courseApi, Course, ApiResponse } from '@/api/course'; // 修改：去掉CourseResponse as Course，直接用Course

const { confirm } = Modal;

const DeleteCourse: React.FC = () => {
  const [courseCode, setCourseCode] = useState<string>(''); // 变量名改为courseCode更准确
  const [courseInfo, setCourseInfo] = useState<Course | null>(null);
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  // 查询课程信息（统一使用ApiResponse）
  const handleSearch = async () => {
    if (!courseCode.trim()) {
      messageApi.warning('请输入要删除的课程代码！'); // 提示和学生部分保持一致
      return;
    }

    try {
      setSearchLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      setCourseInfo(null);
      
      // 使用ApiResponse类型，匹配学生部分
      const response: ApiResponse<Course> = await courseApi.getCourseByCode(courseCode);
      
      // 判断条件改回code === 0（和学生部分统一）
      if (response.code === 0 && response.data) {
        setCourseInfo(response.data);
        setSuccessMsg('课程信息查询成功，确认无误后可点击删除！');
      } else {
        setErrorMsg(response.message || '未找到该课程信息');
      }
    } catch (error) {
      const err = error as Error;
      console.error('查询课程信息失败：', err);
      setErrorMsg(`查询失败：${err.message}`);
    } finally {
      setSearchLoading(false);
    }
  };

  // 确认删除弹窗（保持不变）
  const showDeleteConfirm = () => {
    if (!courseInfo) return;

    confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />,
      content: `您确定要删除课程【${courseInfo.name}(${courseInfo.courseCode})】吗？`,
      okText: '确认删除',
      cancelText: '取消',
      okType: 'danger',
      maskClosable: false,
      onOk: handleDelete,
    });
  };

  // 执行删除操作（统一使用ApiResponse）
  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      
      // 使用ApiResponse类型
      const response: ApiResponse<boolean> = await courseApi.deleteCourse(courseInfo?.courseCode || '');
      
      // 判断条件改回code === 0
      if (response.code === 0 && response.data) {
        setSuccessMsg(`课程【${courseInfo?.name}】删除成功！即将返回列表页...`); // 修改提示文案
        setErrorMsg('');
        setCourseInfo(null);
        // 注释掉清空courseCode，让页面有内容显示
        // setCourseCode('');
        messageApi.success('删除成功！');
        
        setTimeout(() => navigate('/course/list'), 1500);
      } else {
        throw new Error(response.message || '删除课程信息失败');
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

  // 返回列表页（保持不变）
  const handleBack = () => {
    navigate('/course/list');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 课程类型/状态映射（保持不变）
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

  return (
    // 外层样式和DeleteStudent保持一致
    <div style={{ padding: '20px 0' }}>
      {contextHolder}
      
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <DeleteOutlined style={{ marginRight: '8px', color: '#ff6b9d' }} />
            <span>删除课程信息</span>
          </div>
        }
        bordered={true}
        // Card阴影样式和DeleteStudent保持一致
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {/* 第一步：输入课程代码查询（样式和学生部分统一） */}
        <div style={{ marginBottom: '20px', padding: '16px', border: '1px dashed #ffccd5', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 12px 0', color: '#ff6b9d' }}>第一步：查询要删除的课程</h4>
          <Space.Compact style={{ width: '100%', maxWidth: '500px' }}>
            <Input
              placeholder="请输入要删除的课程代码" // 提示和学生部分保持一致
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              onPressEnter={handleKeyPress}
              prefix={<BookOutlined style={{ color: '#ff6b9d' }} />}
              style={{ height: '40px' }} // 去掉自定义borderColor，和学生部分统一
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

        {/* 提示信息（样式和学生部分统一） */}
        {successMsg && (
          <Alert 
            message={successMsg} 
            type={courseInfo ? "info" : "success"} 
            showIcon 
            style={{ marginBottom: '16px' }} // 去掉自定义borderColor
            closable={!successMsg.includes('删除成功')} // 删除成功时禁止关闭
          />
        )}
        
        {errorMsg && (
          <Alert 
            message={errorMsg} 
            type="error" 
            showIcon 
            style={{ marginBottom: '16px' }} // 去掉自定义borderColor
            closable
          />
        )}

        {/* 课程信息展示和删除操作 */}
        {courseInfo ? (
          <>
            <h4 style={{ margin: '0 0 16px 0', color: '#ff6b9d' }}>第二步：确认课程信息并删除</h4>
            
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
                <Descriptions.Item label="所属专业">
                  {courseInfo.major}
                </Descriptions.Item>
                <Descriptions.Item label="开设学期">
                  {courseInfo.semester}
                </Descriptions.Item>
                <Descriptions.Item label="课程类型">
                  {courseTypeMap[courseInfo.courseType as keyof typeof courseTypeMap]}
                </Descriptions.Item>
                <Descriptions.Item label="课程状态">
                  {courseStatusMap[courseInfo.status as keyof typeof courseStatusMap]}
                </Descriptions.Item>
                <Descriptions.Item label="学分/课时">
                  {courseInfo.credit} 学分 / {courseInfo.classHours} 课时
                </Descriptions.Item>
                <Descriptions.Item label="课程描述" span={3}>
                  {courseInfo.description || '无'}
                </Descriptions.Item>
              </Descriptions>
            </Card>

            <div style={{ textAlign: 'right' }}>
              <Space>
                <Button 
                  onClick={handleBack} 
                  style={{ borderColor: '#ffccd5' }} // 和学生部分统一
                >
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
          // 未查询到课程时的提示（样式和学生部分统一）
          !errorMsg && courseCode && (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px', 
              color: '#999',
              border: '1px dashed #ffccd5',
              borderRadius: '8px',
              marginTop: '16px'
            }}>
              <BookOutlined style={{ fontSize: '32px', marginBottom: '8px' }} /> {/* 去掉自定义color */}
              <div>暂无课程信息，请输入正确的课程代码查询</div>
            </div>
          )
        )}
      </Card>
    </div>
  );
};

export default DeleteCourse;
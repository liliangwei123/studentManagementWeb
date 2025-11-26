import React, { useState, useEffect } from 'react';
import { Card, Table, Spin, Alert, Space, Button, TableProps, Modal, message, Pagination } from 'antd';
import { BookOutlined, ReloadOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons'; 
import { useNavigate } from 'react-router-dom';
import { courseApi, Course, ApiResponse } from '@/api/course'; 

const CourseList: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [allCourses, setAllCourses] = useState<Course[]>([]); 
  const [loading, setLoading] = useState<boolean>(true);
  const [operationLoading, setOperationLoading] = useState<boolean>(false); 
  const [errorMsg, setErrorMsg] = useState<string>('');
  const navigate = useNavigate();

  const [current, setCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);

  const [deleteModalVisible, setDeleteModalVisible] = useState<boolean>(false);
  const [currentCourseCode, setCurrentCourseCode] = useState<string>('');

  const fetchAllCourses = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      
      const response: ApiResponse<Course[]> = await courseApi.getAllCourses();
      
      if (!response || typeof response !== 'object') {
        throw new Error('无效的响应格式');
      }
      
      if (response.code === 0 && Array.isArray(response.data)) {
        setAllCourses(response.data);
        setTotal(response.data.length); 

        const start = (current - 1) * pageSize;
        const end = start + pageSize;
        setCourses(response.data.slice(start, end));
      } else {
        setCourses([]);
        setAllCourses([]);
        setTotal(0);
        setErrorMsg(response.message || '获取课程列表失败');
        console.warn('API返回非成功状态:', response);
      }
    } catch (error) {

      if (error instanceof Error) {
        console.error('获取全部课程失败:', error.message, error.stack);
        setErrorMsg(`获取失败：${error.message}`);
        message.error(`获取课程失败：${error.message}`);
      } else {
        console.error('获取全部课程时发生未知错误:', error);
        setErrorMsg('获取失败：网络或服务器错误');
        message.error('获取课程失败：请检查网络连接或稍后重试');
      }
      setCourses([]);
      setAllCourses([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };


  const handlePageChange = (page: number, pageSize: number) => {
    if (typeof page === 'number' && page > 0 && typeof pageSize === 'number' && pageSize > 0) {
      setCurrent(page);
      setPageSize(pageSize);

      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      setCourses(allCourses.slice(start, end));
    }
  };

  useEffect(() => {
    fetchAllCourses();
  }, []);


  const showDeleteConfirm = (courseCode: string) => {
    setCurrentCourseCode(courseCode);
    setDeleteModalVisible(true);
  };

  const handleDelete = async () => {
    try {
      setOperationLoading(true);
      const response: ApiResponse<boolean> = await courseApi.deleteCourse(currentCourseCode);
      
      if (response.code === 0 && response.data) {
        message.success('课程删除成功！');
        setDeleteModalVisible(false);
        fetchAllCourses(); 
      } else {
        message.error(response.message || '课程删除失败');
      }
    } catch (error) {

      if (error instanceof Error) {
        console.error('删除课程失败:', error.message, error.stack);
        message.error(`删除失败：${error.message}`);
      } else {
        console.error('删除课程时发生未知错误:', error);
        message.error('删除失败：请检查网络连接或稍后重试');
      }
    } finally {
      setOperationLoading(false);
    }
  };

  const columns: TableProps<Course>['columns'] = [
    {
      title: '课程ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      align: 'center' as const,
      render: (id) => <span style={{ color: '#ff6b9d', fontWeight: 'bold' }}>{id}</span>
    },
    {
      title: '课程代码',
      dataIndex: 'courseCode',
      key: 'courseCode',
      width: 120,
      align: 'center' as const
    },
    {
      title: '课程名称',
      dataIndex: 'name',
      key: 'name',
      width: 180
    },
    {
      title: '所属专业',
      dataIndex: 'major',
      key: 'major',
      width: 120
    },
    {
      title: '开设学期',
      dataIndex: 'semester',
      key: 'semester',
      width: 120,
      align: 'center' as const
    },
    {
      title: '课程类型',
      dataIndex: 'courseType',
      key: 'courseType',
      width: 100,
      align: 'center' as const,
      render: (type) => {
        const typeMap = {
          'Compulsory': '必修课',
          'Elective': '选修课',
          'Liberal': '通识课'
        };
        return typeMap[type as keyof typeof typeMap] || type;
      }
    },
    {
      title: '课程状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      align: 'center' as const,
      render: (status) => {
        const statusMap = {
          'NotStarted': '未开始',
          'Ongoing': '进行中',
          'Completed': '已完成'
        };
        const colorMap = {
          'NotStarted': '#ffce56',
          'Ongoing': '#ff6b9d',
          'Completed': '#52c41a'
        };
        return (
          <span style={{ color: colorMap[status as keyof typeof colorMap], fontWeight: 'bold' }}>
            {statusMap[status as keyof typeof statusMap] || status}
          </span>
        );
      }
    },
    {
      title: '学分/课时',
      key: 'creditHours',
      width: 120,
      align: 'center' as const,
      render: (_: any, record: Course) => `${record.credit} / ${record.classHours}`
    },
    {
      title: '操作',
      key: 'action',
      width: 180,
      align: 'center' as const,
      render: (_: any, record: Course) => (
        <Space size="middle">
          <Button 
            type="text" 
            icon={<EditOutlined />} 
            onClick={() => navigate(`/course/edit/${record.courseCode}`)}
            style={{ color: '#ff6b9d' }}
          >
            编辑
          </Button>
          <Button 
            type="text" 
            icon={<DeleteOutlined />} 
            onClick={() => showDeleteConfirm(record.courseCode)}
            style={{ color: '#ff4d4f' }}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

  return (
    <div style={{ padding: '20px 0' }}>
      <Card 
        title={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <BookOutlined style={{ color: '#ff6b9d', marginRight: '8px' }} />
              <span>全部课程列表</span>
            </div>
            <Button 
              type="text" 
              icon={<ReloadOutlined />} 
              onClick={fetchAllCourses}
              loading={loading}
              style={{ color: '#ff6b9d' }}
            >
              刷新
            </Button>
          </div>
        }
        variant="outlined"
        style={{ boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)' }}
      >
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px' }}>
            <Spin size="large" tip="正在加载课程数据..." />
            <p style={{ marginTop: '16px', color: '#666' }}>正在获取课程信息，请稍候...</p>
          </div>
        ) : errorMsg ? (
          <Alert 
            title="数据获取失败" 
            message={errorMsg} 
            type="error" 
            showIcon 
            style={{ margin: '16px' }} 
            action={
              <Button size="small" type="primary" onClick={fetchAllCourses} loading={loading}>
                重试
              </Button>
            }
          />
        ) : courses.length === 0 ? (
          <Alert 
            title="暂无课程数据" 
            message="当前没有可用的课程信息" 
            type="info" 
            showIcon 
            style={{ margin: '16px' }} 
            action={
              <Button size="small" onClick={fetchAllCourses}>刷新</Button>
            }
          />
        ) : (
          <>
            <Table
              columns={columns}
              dataSource={courses.map(course => ({ ...course, key: course.courseCode }))} // 用courseCode作为key
              pagination={false}
              scroll={{ x: 'max-content' }}
              bordered
              rowKey="courseCode"
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <Pagination
                current={current}
                pageSize={pageSize}
                total={total}
                onChange={handlePageChange}
                showSizeChanger
                showTotal={(total) => `共 ${total} 条记录`}
                disabled={courses.length === 0 || loading}
                pageSizeOptions={['10', '20', '50', '100']} 
                showQuickJumper
                showLessItems
                size="middle"
              />
            </div>
          </>

        )}
      </Card>

      <Modal
        title="确认删除"
        open={deleteModalVisible}
        onOk={handleDelete}
        onCancel={() => setDeleteModalVisible(false)}
        okText="确认删除"
        cancelText="取消"
        okButtonProps={{ danger: true }}
        maskClosable={false}
        confirmLoading={operationLoading}
      >
        <p>确定要删除课程【{currentCourseCode}】吗？此操作不可撤销！</p>
        {operationLoading && (
          <div style={{ marginTop: '16px' }}>
            <Spin size="small" /> 正在删除中...
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CourseList;
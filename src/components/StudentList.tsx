import React, { useState, useEffect } from 'react';
import { Card, Button, Typography, Space, Spin, Pagination, message, Modal } from 'antd';
import { ExclamationCircleOutlined } from '@ant-design/icons'; 
import { EditOutlined, DeleteOutlined, UserOutlined } from '@ant-design/icons';
import { studentApi, Student, PaginatedData, ApiResponse } from '@/api/student';

const { Title, Text } = Typography;
const { confirm } = Modal; 

interface StudentListProps {
  onEditStudent?: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ onEditStudent }) => {
  const [studentList, setStudentList] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  
  const [current, setCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    fetchStudentList(current, pageSize);
  }, [current, pageSize, messageApi]);

  const fetchStudentList = async (pageCurrent: number, pageSizeNum: number) => {
  try {
    setLoading(true);
    setErrorMsg('');
    
    console.log('开始请求分页数据，参数：', { current: pageCurrent, pageSize: pageSizeNum });

    // 修改：接收 ApiResponse 类型的响应
    const response: ApiResponse<PaginatedData<Student>> = await studentApi.getStudentByPage(
      Number(pageCurrent), 
      Number(pageSizeNum)
    );
    
    console.log('分页请求成功，响应数据：', response);
    
    // 修改：从 response.data 中获取分页数据
    const paginatedData = response.data;
    
    // 检查分页数据结构是否完整
    if (!paginatedData || !Array.isArray(paginatedData.data) || typeof paginatedData.total !== 'number') {
      throw new Error('分页数据格式不正确（缺少data数组或total字段）');
    }
    
    setStudentList(paginatedData.data);
    setTotal(paginatedData.total);
    // 同步当前页码和页大小（确保与后端返回一致）
    setCurrent(paginatedData.current);
    setPageSize(paginatedData.pageSize);
    messageApi.success('学生列表加载成功');
    
  } catch (error) {
      const err = error as Error;
      console.error('分页请求失败：', err);
      
      setErrorMsg(`加载失败：${err.message}\n请检查Network面板的请求详情`);
      setStudentList([]);
      setTotal(0);
      messageApi.error(`加载失败：${err.message}`);
      
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page: number, newPageSize?: number) => {
    setCurrent(Number(page));
    if (newPageSize) {
      setPageSize(Number(newPageSize));
    }
  };

  // 2. 修改handleDelete函数
  const handleDelete = async (studentNo: number | string, studentName: string) => {
    // 改用Antd Modal确认
    confirm({
      title: '确认删除',
      icon: <ExclamationCircleOutlined style={{ color: '#ff4d4f' }} />,
      content: `您确定要删除学生【${studentName}(${studentNo})】吗？`,
      okText: '确认删除',
      cancelText: '取消',
      okType: 'danger',
      maskClosable: false,
      async onOk() {
        try {
          setLoading(true);
          const response: ApiResponse<boolean> = await studentApi.deleteStudent(Number(studentNo));
          
          // 注意：这里的code要和后端一致（后端成功码是0就改成0）
          if (response.code === 0) { 
            messageApi.success(`学生【${studentName}】删除成功！`);
            fetchStudentList(current, pageSize); // 删除后刷新列表
          } else {
            throw new Error(response.message || '删除失败');
          }
        } catch (error) {
          const err = error as Error;
          console.error('删除失败：', err);
          messageApi.error(`删除失败：${err.message}`);
        } finally {
          setLoading(false);
        }
      },
    });
  };

  const handleRetryLoad = () => {
    fetchStudentList(current, pageSize);
  };

  return (
    <div style={{ width: '100%' }}>
      {contextHolder}
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <Title level={4} style={{ 
          margin: 0,
          color: '#ff6b9d',
          display: 'flex',
          alignItems: 'center'
        }}>
          <UserOutlined style={{ marginRight: '8px' }} />
          现有学生列表
        </Title>
        
        <Button 
          type="primary" 
          onClick={handleRetryLoad}
          style={{ backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' }}
        >
          刷新数据
        </Button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <Spin 
            size="large" 
            tip="正在请求数据..." 
            style={{ color: '#ff6b9d' }}
            spinning={loading}
          >
            <div style={{ height: '200px' }}></div>
          </Spin>
        </div>
      ) : errorMsg ? (
        <div style={{ 
          color: '#ff4d4f', 
          padding: '24px',
          backgroundColor: '#fff2f0',
          borderRadius: '8px',
          border: '1px solid #ffccc7',
          fontFamily: 'monospace',
          whiteSpace: 'pre-line'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
            <Text strong style={{ fontSize: '16px' }}>❌ 请求失败</Text>
            <Button 
              size="small" 
              onClick={handleRetryLoad}
              style={{ marginLeft: '16px' }}
            >
              重试
            </Button>
          </div>
          <div>{errorMsg}</div>
        </div>
      ) : studentList.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '50px', 
          color: '#999',
          backgroundColor: '#fff5f7',
          borderRadius: '8px',
          border: '1px solid #ffccd5'
        }}>
          <UserOutlined style={{ fontSize: '24px', marginBottom: '8px' }} />
          <div>暂无学生数据</div>
        </div>
      ) : (
        <>
          <div style={{ 
            display: 'grid', 
            gap: '16px',
            gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))'
          }}>
            {studentList.map((student) => (
              <Card 
                key={student.studentNo} 
                variant="outlined"
                style={{ 
                  borderColor: '#ffccd5',
                  boxShadow: '0 2px 8px rgba(255, 107, 157, 0.05)',
                  transition: 'all 0.3s'
                }}
                hoverable
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                      <Text strong style={{ fontSize: '18px', color: '#333' }}>
                        {student.name}
                      </Text>
                      <Text style={{ 
                        marginLeft: '10px', 
                        color: '#ff6b9d',
                        backgroundColor: '#fff5f7',
                        padding: '2px 8px',
                        borderRadius: '4px',
                        fontSize: '12px'
                      }}>
                        {student.studentNo}
                      </Text>
                    </div>
                    
                    <div style={{ color: '#666', lineHeight: '1.6' }}>
                      <div><Text strong style={{ color: '#888' }}>性别：</Text> {student.gender === 'MALE' ? '男' : '女'}</div>
                      <div><Text strong style={{ color: '#888' }}>出生日期：</Text> {student.birthDate?.split('T')[0] || student.birthDate}</div>
                      <div><Text strong style={{ color: '#888' }}>家庭地址：</Text> {student.homeAddress}</div>
                      <div><Text strong style={{ color: '#888' }}>紧急电话：</Text> {student.emergencyPhone}</div>
                    </div>
                  </div>
                  
                  <Space orientation="vertical">
                    <Button
                      type="primary"
                      icon={<EditOutlined />}
                      size="middle"
                      onClick={() => onEditStudent?.(student)}
                      style={{ 
                        backgroundColor: '#ff9a8b', 
                        borderColor: '#ff9a8b',
                        width: '80px'
                      }}
                    >
                      修改
                    </Button>
                    <Button
                      danger
                      icon={<DeleteOutlined />}
                      size="middle"
                      onClick={() => handleDelete(student.studentNo, student.name)}
                      style={{ width: '80px' }}
                    >
                      删除
                    </Button>
                  </Space>
                </div>
              </Card>
            ))}
          </div>

          <div style={{ 
            marginTop: '24px', 
            textAlign: 'right',
            padding: '16px',
            background: '#fff5f7',
            borderRadius: '8px',
            border: '1px solid #ffccd5'
          }}>
            <Pagination
              current={current}
              pageSize={pageSize}
              total={total}
              onChange={handlePageChange}
              showSizeChanger
              showQuickJumper
              showTotal={(total, range) => `显示 ${range[0]}-${range[1]} 条，共 ${total} 条`}
              pageSizeOptions={['10', '20', '50', '100']}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default StudentList;
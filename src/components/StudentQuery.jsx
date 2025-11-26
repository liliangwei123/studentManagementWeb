// src/components/StudentQuery.jsx
import { useState } from 'react';
import { studentApi } from '../api/student';

export default function StudentQuery({ onStudentSelect, onDeleteSuccess }) {
  const [studentNo, setStudentNo] = useState('');
  const [studentInfo, setStudentInfo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  // 查询学生逻辑
  const handleQuery = async () => {
    if (!studentNo.trim()) {
      setErrorMsg('请输入学号！');
      return;
    }

    try {
      setLoading(true);
      const data = await studentApi.getStudentByNo(studentNo);
      setStudentInfo(data);
      setErrorMsg('');
      onStudentSelect?.(data); // 传递学生信息给父组件（用于修改）
    } catch (error) {
      setErrorMsg(error.message);
      setStudentInfo(null);
      onStudentSelect?.(null);
    } finally {
      setLoading(false);
    }
  };

  // 删除学生逻辑
  const handleDelete = async () => {
    if (!studentInfo) return;
    if (!window.confirm('确定要删除该学生信息吗？')) return; // 二次确认

    try {
      setDeleteLoading(true);
      await studentApi.deleteStudent(studentInfo.studentNo);
      setErrorMsg('');
      setStudentInfo(null);
      onStudentSelect?.(null);
      onDeleteSuccess?.(); // 通知父组件删除成功
      alert('删除成功！');
    } catch (error) {
      setErrorMsg('删除失败：' + error.message);
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div>
      <h3>查询学生信息</h3>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="number"
          value={studentNo}
          onChange={(e) => setStudentNo(e.target.value)}
          placeholder="请输入学号"
          style={{ padding: '8px', width: '70%', marginRight: '10px' }}
        />
        <button
          onClick={handleQuery}
          disabled={loading}
          style={{ padding: '8px 16px', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          {loading ? '查询中...' : '查询'}
        </button>
      </div>

      {errorMsg && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMsg}</div>}
      
      {/* 显示查询结果 */}
      {studentInfo && (
        <div style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', marginBottom: '10px' }}>
          <p><strong>学号：</strong>{studentInfo.studentNo}</p>
          <p><strong>姓名：</strong>{studentInfo.name}</p>
          <p><strong>性别：</strong>{studentInfo.gender === 'MALE' ? '男' : '女'}</p>
          <p><strong>出生日期：</strong>{studentInfo.birthDate?.split('T')[0] || studentInfo.birthDate}</p>
          <p><strong>家庭地址：</strong>{studentInfo.homeAddress}</p>
          <p><strong>紧急电话：</strong>{studentInfo.emergencyPhone}</p>
          
          {/* 删除按钮 */}
          <button
            onClick={handleDelete}
            disabled={deleteLoading}
            style={{
              marginTop: '10px',
              padding: '8px 16px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: deleteLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {deleteLoading ? '删除中...' : '删除学生'}
          </button>
        </div>
      )}
    </div>
  );
}
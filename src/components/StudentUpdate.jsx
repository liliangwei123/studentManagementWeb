// src/components/StudentUpdate.jsx
import { useState, useEffect } from 'react';
import { studentApi } from '../api/student';

export default function StudentUpdate({ studentInfo, onUpdateSuccess }) {
  // 表单状态（从查询结果回显）
  const [formData, setFormData] = useState({
    studentNo: '',
    name: '',
    gender: 'MALE',
    birthDate: '',
    homeAddress: '',
    emergencyPhone: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // 当查询到学生信息时，自动回显到表单
  useEffect(() => {
    if (studentInfo) {
      setFormData({
        studentNo: studentInfo.studentNo || '',
        name: studentInfo.name || '',
        gender: studentInfo.gender || 'MALE',
        birthDate: studentInfo.birthDate || '',
        homeAddress: studentInfo.homeAddress || '',
        emergencyPhone: studentInfo.emergencyPhone || ''
      });
    }
  }, [studentInfo]);

  // 输入变化处理
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrorMsg('');
    setSuccessMsg('');
  };

  // 表单验证（复用新增的逻辑）
  const validateForm = () => {
    if (!formData.studentNo.trim()) return '学号不能为空！';
    if (!formData.name.trim()) return '姓名不能为空！';
    if (!formData.birthDate.trim()) return '出生日期不能为空！';
    if (!formData.homeAddress.trim()) return '家庭地址不能为空！';
    if (!/^1[3-9]\d{9}$/.test(formData.emergencyPhone)) return '请输入有效的11位手机号！';
    return null;
  };

  // 提交修改
  const handleUpdate = async (e) => {
    e.preventDefault();
    const validateResult = validateForm();
    if (validateResult) {
      setErrorMsg(validateResult);
      return;
    }

    try {
      setSubmitting(true);
      await studentApi.updateStudent(formData);
      setSuccessMsg('修改学生信息成功！');
      onUpdateSuccess?.(); // 通知父组件更新数据
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  // 无查询结果时隐藏修改表单
  if (!studentInfo) return null;

  return (
    <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px dashed #eee' }}>
      <h3>修改学生信息</h3>
      {errorMsg && <div style={{ color: 'red', marginBottom: '10px' }}>{errorMsg}</div>}
      {successMsg && <div style={{ color: 'green', marginBottom: '10px' }}>{successMsg}</div>}
      
      <form onSubmit={handleUpdate}>
        {/* 学号（禁用，不允许修改） */}
        <div style={{ marginBottom: '15px' }}>
          <label>学号：</label>
          <input
            type="number"
            name="studentNo"
            value={formData.studentNo}
            disabled={true} // 学号不可修改
            style={{ width: '100%', padding: '8px', marginTop: '5px', backgroundColor: '#f5f5f5' }}
          />
        </div>

        {/* 姓名 */}
        <div style={{ marginBottom: '15px' }}>
          <label>姓名（必填）：</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            disabled={submitting}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        {/* 性别 */}
        <div style={{ marginBottom: '15px' }}>
          <label>性别：</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleInputChange}
            disabled={submitting}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option value="MALE">男（MALE）</option>
            <option value="FEMALE">女（FEMALE）</option>
          </select>
        </div>

        {/* 出生日期 */}
        <div style={{ marginBottom: '15px' }}>
          <label>出生日期（必填）：</label>
          <input
            type="date"
            name="birthDate"
            value={formData.birthDate}
            onChange={handleInputChange}
            disabled={submitting}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        {/* 家庭地址 */}
        <div style={{ marginBottom: '15px' }}>
          <label>家庭地址（必填）：</label>
          <input
            type="text"
            name="homeAddress"
            value={formData.homeAddress}
            onChange={handleInputChange}
            disabled={submitting}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        {/* 紧急电话 */}
        <div style={{ marginBottom: '20px' }}>
          <label>紧急电话（必填）：</label>
          <input
            type="tel"
            name="emergencyPhone"
            value={formData.emergencyPhone}
            onChange={handleInputChange}
            disabled={submitting}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            maxLength={11}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#FF9800',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: submitting ? 'not-allowed' : 'pointer'
          }}
        >
          {submitting ? '修改中...' : '修改学生信息'}
        </button>
      </form>
    </div>
  );
}
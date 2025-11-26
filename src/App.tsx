import React from 'react';
import { ConfigProvider } from 'antd';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import zhCN from 'antd/locale/zh_CN';
import AppLayout from './components/Layout';
import Home from './pages/Home';
import AddStudent from './pages/Student/AddStudent';
import ListStudent from './pages/Student/ListStudent';
import SearchStudent from './pages/Student/SearchStudent'; 
import EditStudent from './pages/Student/EditStudent'; 
import DeleteStudent from './pages/Student/DeleteStudent';


// 暂时创建空页面组件（后续补充）
const EmptyPage: React.FC<{ title: string }> = ({ title }) => {
  return <div style={{ textAlign: 'center', padding: '50px' }}>{title}功能开发中...</div>;
};

const App: React.FC = () => {
  return (
    <ConfigProvider locale={zhCN} theme={{
      token: {
        colorPrimary: '#ff6b9d',
      },
    }}>
      <Router>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} /> {/* 首页 */}
            
            {/* 学生管理路由 */}
            <Route path="student/add" element={<AddStudent />} />
            <Route path="student/list" element={<ListStudent />} />
            <Route path="student/search" element={<SearchStudent />} />
            <Route path="student/edit" element={<EditStudent />} /> 
            <Route path="student/delete" element={<DeleteStudent />} />

            {/* 课程管理路由 */}
            <Route path="course/add" element={<EmptyPage title="新增课程" />} />
            <Route path="course/list" element={<EmptyPage title="查看全部课程" />} />
            <Route path="course/search" element={<EmptyPage title="查询课程" />} />
            <Route path="course/edit" element={<EmptyPage title="修改课程" />} />
            <Route path="course/delete" element={<EmptyPage title="删除课程" />} />

            {/* 选课管理路由 */}
            <Route path="selection/add" element={<EmptyPage title="学生选课" />} />
          </Route>
        </Routes>
      </Router>
    </ConfigProvider>
  );
};

export default App;
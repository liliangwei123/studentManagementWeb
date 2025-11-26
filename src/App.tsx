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
import AddCourse from './pages/Course/AddCourse';
import DeleteCourse from './pages/Course/DeleteCourse';
import EditCourse from './pages/Course/EditCourse';
import QueryCourse from './pages/Course/QueryCourse';
import ListCourse from './pages/Course/ListCourse';
import AddSelection from './pages/Selection/AddSelection'; 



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
            <Route path="student/edit/:studentNo" element={<EditStudent />} /> 
            <Route path="student/delete" element={<DeleteStudent />} />

            {/* 课程管理路由 */}
            <Route path="course/add" element={<AddCourse />} />
            <Route path="course/list" element={<ListCourse/>} />
            <Route path="course/search" element={<QueryCourse />} />
            <Route path="course/edit" element={<EditCourse />} /> 
            <Route path="course/edit/:courseCode" element={<EditCourse />} /> 
            <Route path="course/delete" element={<DeleteCourse />} />

            {/* 选课管理路由 */}
            <Route path="selection/add" element={<AddSelection />} />
          </Route>
        </Routes>
      </Router>
    </ConfigProvider>
  );
};

export default App;
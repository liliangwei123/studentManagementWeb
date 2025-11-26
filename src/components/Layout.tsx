import React, { useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import { 
  UserAddOutlined, 
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  UserOutlined,
  BookOutlined,
  PlusOutlined,
  ShoppingCartOutlined,
  HomeOutlined
} from '@ant-design/icons';
import { Link, Outlet } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  // 定义logo样式
  const logoStyle = {
    logo: {
      height: 32,
      margin: 16,
      display: 'flex',
      alignItems: 'center',
    },
  };

  // 定义菜单配置项（替代children方式）
  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>,
    },
    {
      key: 'student',
      icon: <UserOutlined />,
      label: '学生管理',
      children: [
        {
          key: 'student-add',
          icon: <UserAddOutlined />,
          label: <Link to="/student/add">新增学生</Link>,
        },
        {
          key: 'student-list',
          icon: <UserOutlined />,
          label: <Link to="/student/list">查看全部学生</Link>,
        },
        {
          key: 'student-search',
          icon: <SearchOutlined />,
          label: <Link to="/student/search">查询学生</Link>,
        },
        {
          key: 'student-edit',
          icon: <EditOutlined />,
          label: <Link to="/student/edit">修改学生</Link>,
        },
        {
          key: 'student-delete',
          icon: <DeleteOutlined />,
          label: <Link to="/student/delete">删除学生</Link>,
        },
      ],
    },
    {
      key: 'course',
      icon: <BookOutlined />,
      label: '课程管理',
      children: [
        {
          key: 'course-add',
          icon: <PlusOutlined />,
          label: <Link to="/course/add">新增课程</Link>,
        },
        {
          key: 'course-list',
          icon: <BookOutlined />,
          label: <Link to="/course/list">查看全部课程</Link>,
        },
        {
          key: 'course-search',
          icon: <SearchOutlined />,
          label: <Link to="/course/search">查询课程</Link>,
        },
        {
          key: 'course-edit',
          icon: <EditOutlined />,
          label: <Link to="/course/edit">修改课程</Link>,
        },
        {
          key: 'course-delete',
          icon: <DeleteOutlined />,
          label: <Link to="/course/delete">删除课程</Link>,
        },
      ],
    },
    {
      key: 'selection',
      icon: <ShoppingCartOutlined />,
      label: '选课管理',
      children: [
        {
          key: 'selection-add',
          icon: <ShoppingCartOutlined />,
          label: <Link to="/selection/add">学生选课</Link>,
        },
      ],
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 左侧导航栏 */}
      <Sider 
        collapsible 
        collapsed={collapsed} 
        onCollapse={(value) => setCollapsed(value)}
        style={{
          background: '#fff0f3',
        }}
      >
        <div style={logoStyle.logo}>
          <UserOutlined style={{ fontSize: '1.5rem', color: '#ff6b9d' }} />
          {!collapsed && <span style={{ marginLeft: 8, color: '#ff6b9d', fontWeight: 'bold' }}>学生管理平台</span>}
        </div>
        <Menu 
          theme="light" 
          defaultSelectedKeys={['home']} 
          mode="inline"
          style={{
            background: '#fff0f3',
            borderRight: '1px solid #ffccd5',
          }}
          items={menuItems} // 使用items配置替代children
        />
      </Sider>

      {/* 主内容区 */}
      <Layout>
        <Header 
          style={{ 
            padding: '0 20px', 
            background: colorBgContainer,
            borderBottom: '1px solid #ffccd5',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <span style={{ color: '#ff6b9d', fontWeight: 'bold' }}>作者：李良玮</span>
        </Header>
        <Content 
          style={{ 
            margin: '24px 16px', 
            padding: 24, 
            minHeight: 280, 
            background: colorBgContainer,
            borderRadius: '8px',
          }}
        >
          <Outlet /> {/* 路由出口：显示当前页面内容 */}
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
import React from 'react';
import { Typography } from 'antd';

const { Title } = Typography;

const Home: React.FC = () => {
  return (
    <div style={homeStyle.container}>
      <Title 
        level={1} 
        style={homeStyle.title}
      >
        学生管理系统
      </Title>
    </div>
  );
};

const homeStyle = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    width: '100%',
  },
  title: {
    fontSize: '6rem',
    background: 'linear-gradient(90deg, #ff6b9d, #ff9a8b)',
    WebkitBackgroundClip: 'text', 
    WebkitTextFillColor: 'transparent',
    fontFamily: '"Ma Shan Zheng", cursive, sans-serif',
    textShadow: '2px 2px 4px rgba(255, 107, 157, 0.3)',
  },
};

export default Home;
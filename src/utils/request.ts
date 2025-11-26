// 基于 axios 的请求工具，确保默认导出
import axios from 'axios';

const request = axios.create({
  // 去掉baseURL，使用相对路径（让Vite代理处理）
  // baseURL: 'http://localhost:8080', 
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器（可选）
request.interceptors.request.use(
  (config) => {
    // 可添加 token 等逻辑
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器（可选）
request.interceptors.response.use(
  (response) => {
    // 直接返回响应数据（如果后端没有外层包裹，这里就返回 response.data）
    return response.data;
  },
  (error) => Promise.reject(error)
);

// 关键：必须有默认导出，匹配 student.ts 中的 import request from '../utils/request'
export default request;
import request from '../utils/request';

export interface Student {
  studentNo: number | string;
  name: string;
  gender: 'MALE' | 'FEMALE' | string;
  birthDate: string;
  homeAddress: string;
  emergencyPhone: string;
}

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

export interface PaginatedData<T> {
  pageSize: number;
  pageCount: number;
  total: number;
  current: number;
  data: T[];
}

export interface AddStudentRequest {
  studentNo: number | string;
  name: string;
  gender: string;
  birthDate: string;
  homeAddress: string;
  emergencyPhone: string;
}

export interface UpdateStudentRequest {
  studentNo: number | string;
  name: string;
  gender: string;
  birthDate: string;
  homeAddress: string;
  emergencyPhone: string;
}

export const studentApi = {
  // 新增学生：添加/api前缀
  addStudent: (data: AddStudentRequest): Promise<ApiResponse<boolean>> => 
    request.post('/api/students/add', data),

  // 修改学生：添加/api前缀
  updateStudent: (data: UpdateStudentRequest): Promise<ApiResponse<boolean>> => 
    request.put('/api/students/update', data),

  // 删除学生：添加/api前缀
  deleteStudent: (studentNo: number | string): Promise<ApiResponse<boolean>> => 
    request.delete(`/api/students/delete/${Number(studentNo)}`),

  getStudentByNo: (studentNo: number | string): Promise<ApiResponse<Student>> => 
    request.get(`/api/students/get/${Number(studentNo)}`),

  // 获取所有学生：添加/api前缀
  getAllStudents: (): Promise<Student[]> => 
    request.get('/api/students/getAll'),

  // 分页查询：添加/api前缀（关键！）
  getStudentByPage: (current: number, pageSize: number): Promise<ApiResponse<PaginatedData<Student>>> => 
    request.get('/api/students/getAll', { 
      params: { current: Number(current), pageSize: Number(pageSize) } 
    })
};
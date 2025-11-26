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
  addStudent: (data: AddStudentRequest): Promise<ApiResponse<boolean>> => 
    request.post('/api/students/add', data),

  updateStudent: (data: UpdateStudentRequest): Promise<ApiResponse<boolean>> => 
    request.put('/api/students/update', data),

  deleteStudent: (studentNo: number | string): Promise<ApiResponse<boolean>> => 
    request.delete(`/api/students/delete/${Number(studentNo)}`),

  getStudentByNo: (studentNo: number | string): Promise<ApiResponse<Student>> => 
    request.get(`/api/students/get/${Number(studentNo)}`),


  getAllStudents: (): Promise<Student[]> => 
    request.get('/api/students/getAll'),

  getStudentByPage: (current: number, pageSize: number): Promise<ApiResponse<PaginatedData<Student>>> => 
    request.get('/api/students/getAll', { 
      params: { current: Number(current), pageSize: Number(pageSize) } 
    })
};
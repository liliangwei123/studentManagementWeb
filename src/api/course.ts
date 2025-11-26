import request from '../utils/request';

export interface Course {
  id?: number;
  courseCode: string;
  name: string;
  major: string;
  semester: string;
  credit: number;
  classHours: number;
  courseType: 'Compulsory' | 'Elective' | 'Liberal' | string;
  status: 'NotStarted' | 'Ongoing' | 'Completed' | string;
  description: string;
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

export interface AddCourseRequest {
  courseCode: string;
  name: string;
  major: string;
  semester: string;
  credit: number;
  classHours: number;
  courseType: string;
  status: string;
  description: string;
}

export interface UpdateCourseRequest {
  courseCode: string;
  name: string;
  major: string;
  semester: string;
  credit: number;
  classHours: number;
  courseType: string;
  status: string;
  description: string;
  id?: number;
}

export const courseApi = {
  addCourse: (data: AddCourseRequest): Promise<ApiResponse<boolean>> => 
    request.post('/api/courses/add', data),

  updateCourse: (data: UpdateCourseRequest): Promise<ApiResponse<boolean>> => 
    request.put('/api/courses/update', data),

  deleteCourse: (courseCode: string): Promise<ApiResponse<boolean>> => 
    request.delete(`/api/courses/delete/${courseCode}`),

  getCourseByCode: (courseCode: string): Promise<ApiResponse<Course>> => 
    request.get(`/api/courses/get/${courseCode}`),


  getAllCourses: (): Promise<ApiResponse<Course[]>> => 
    request.get('/api/courses/getAll'),

  getCourseByPage: (current: number, pageSize: number): Promise<ApiResponse<PaginatedData<Course>>> => 
    request.get('/api/courses/getAll', { 
      params: { current: Number(current), pageSize: Number(pageSize) } 
    })
};
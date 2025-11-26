import request from '../utils/request';
import { ApiResponse } from './course';


export interface SelectCourseRequest {
  studentNo: number; 
  courseCode: string; 
}


export const studentCourseApi = {
  selectCourse: (data: SelectCourseRequest): Promise<ApiResponse<boolean>> => 
    request.post('/api/student-course', data)
};
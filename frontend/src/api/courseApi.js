import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/courses',
});

export const getCourses = () => API.get('/');
export const getCourseBySlug = (slug) => API.get(`/slug/${slug}`);
export const createCourse = (data) => API.post('/', data);
export const updateCourse = (id, data) => API.put(`/${id}`, data);
export const deleteCourse = (id) => API.delete(`/${id}`);


import axios from "axios";
const API = "http://localhost:5000/api/students";

export const fetchStudents = (params) => axios.get(API, { params }).then(res => res.data);
export const createStudent = (data) => axios.post(API, data);
export const updateStudent = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${API}/${id}`);

import axiosClient from './axiosClient';

export const getStudentsApi = async (page = 1, limit = 10) => {
    const response = await axiosClient.get(`/student/pageable?page=${page}&limit=${limit}`);
    return response.data;
};

export const createStudentApi = async (payload) => {
    const response = await axiosClient.post('/student', payload);
    return response.data;
};

export const updateStudentApi = async (id, payload) => {
    const response = await axiosClient.put(`/student/${id}`, payload);
    return response.data;
};

export const deleteStudentApi = async (id) => {
    const response = await axiosClient.delete(`/student/${id}`);
    return response.data;
};
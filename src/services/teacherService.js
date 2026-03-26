import axiosClient from './axiosClient';

export const getTeachersApi = async (page = 1, limit = 10) => {
    const response = await axiosClient.get(`/teacher/pageable?page=${page}&limit=${limit}`);
    return response.data;
};

export const createTeacherApi = async (payload) => {
    const response = await axiosClient.post('/teacher', payload);
    return response.data;
};

export const updateTeacherApi = async (id, payload) => {
    const response = await axiosClient.put(`/teacher/${id}`, payload);
    return response.data;
};

export const deleteTeacherApi = async (id) => {
    const response = await axiosClient.delete(`/teacher/${id}`);
    return response.data;
};
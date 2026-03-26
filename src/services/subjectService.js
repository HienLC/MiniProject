import axiosClient from './axiosClient';

export const getSubjectsApi = async (page = 1, limit = 10) => {
    const response = await axiosClient.get(`/subject/pageable?page=${page}&limit=${limit}`);
    return response.data;
};

export const getAllSubjectsApi = async () => {
    const response = await axiosClient.get('/subject/all');
    return response.data;
};

export const createSubjectApi = async (payload) => {
    const response = await axiosClient.post('/subject', payload);
    return response.data;
};

export const updateSubjectApi = async (id, payload) => {
    const response = await axiosClient.put(`/subject/${id}`, payload);
    return response.data;
};

export const deleteSubjectApi = async (id) => {
    const response = await axiosClient.delete(`/subject/${id}`);
    return response.data;
};
import axiosClient from './axiosClient';

export const getChaptersApi = async (page = 1, limit = 10) => {
    const response = await axiosClient.get(`/chapter/pageable?page=${page}&limit=${limit}`);
    return response.data;
};

export const getChaptersBySubjectApi = async (subjectId) => {
    const response = await axiosClient.get(`/chapter/subject/${subjectId}/all`);
    return response.data;
};

export const createChapterApi = async (payload) => {
    const response = await axiosClient.post('/chapter', payload);
    return response.data;
};

export const updateChapterApi = async (id, payload) => {
    const response = await axiosClient.put(`/chapter/${id}`, payload);
    return response.data;
};

export const deleteChapterApi = async (id) => {
    const response = await axiosClient.delete(`/chapter/${id}`);
    return response.data;
};
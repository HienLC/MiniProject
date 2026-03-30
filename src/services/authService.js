import axios from 'axios';
import axiosClient from './axiosClient';
import { API_BASE_URL, CHANGE_PASSWORD_ENDPOINTS } from '../utils/constants';

export const loginApi = async (payload) => {
    const response = await axios.post(`${API_BASE_URL}/user/login`, payload, {
        headers: {
            'Content-Type': 'application/json',
        },
    });

    return response.data;
};

export const getMyInfoApi = async () => {
    const response = await axiosClient.get('/user/info/me');
    return response.data;
};

export const changePasswordApi = async (payload) => {
    let latestError;

    for (const endpoint of CHANGE_PASSWORD_ENDPOINTS) {
        try {
            const response = await axiosClient.post(endpoint, payload);
            return response.data;
        } catch (error) {
            latestError = error;

            if (error?.response?.status && error.response.status !== 404) {
                throw error;
            }
        }
    }

    throw latestError || new Error('Không tìm thấy API đổi mật khẩu phù hợp.');
};
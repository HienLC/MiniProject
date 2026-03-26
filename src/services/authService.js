import axios from 'axios';
import axiosClient from './axiosClient';
import { API_BASE_URL } from '../utils/constants';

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
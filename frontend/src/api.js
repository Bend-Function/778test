import axios from 'axios';

export const api = axios.create({
  baseURL: '/api',
});

export const setUserId = (id) => localStorage.setItem('userId', id);
export const getUserId = () => localStorage.getItem('userId');

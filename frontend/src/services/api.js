import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use(config => {
    const userInfo = localStorage.getItem('f1User');
    if (userInfo) {
        const user = JSON.parse(userInfo);
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

export default api;

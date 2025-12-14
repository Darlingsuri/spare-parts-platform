import api from './api';

const login = async (email, password) => {
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);

    const response = await api.post('/login/access-token', params, {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
    if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
    }
    return response.data;
};

const register = async (userData) => {
    const response = await api.post('/users/', userData);
    return response.data;
};

const getCurrentUser = async () => {
    const response = await api.get('/users/me');
    return response.data;
};

const logout = () => {
    localStorage.removeItem('token');
};

export default {
    login,
    register,
    getCurrentUser,
    logout,
};

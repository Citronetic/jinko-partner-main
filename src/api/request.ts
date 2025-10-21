import axios, { AxiosInstance, AxiosResponse } from 'axios';

// 创建 axios 实例
const apiClient: AxiosInstance = axios.create({
    // baseURL: process.env.REACT_APP_API_BASE_URL,
    baseURL: "/api",
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
});

// 请求拦截器
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        const username = localStorage.getItem('username');  // 从 localStorage 获取用户名

        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;  // 设置 Authorization 头部
        }

        if (username && config.headers) {
            config.headers['X-Username'] = username;  // 将用户名设置到 X-Username 头部
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// 响应拦截器
apiClient.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error) => Promise.reject(error)
);

// 请求封装函数
export async function apiRequest<T>(
    url: string,
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    data?: any,
    params?: any
): Promise<AxiosResponse<T>> {
    const response: AxiosResponse<T> = await apiClient({
        url,
        method,
        data,
        params,
    });
    return response;
}

export const get = <T>(url: string, params?: any) => apiRequest<T>(url, 'GET', undefined, params);
export const post = <T>(url: string, data?: any) => apiRequest<T>(url, 'POST', data);
export const put = <T>(url: string, data?: any) => apiRequest<T>(url, 'PUT', data);
export const del = <T>(url: string) => apiRequest<T>(url, 'DELETE');

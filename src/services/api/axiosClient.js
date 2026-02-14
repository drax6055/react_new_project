import axios from 'axios';

const axiosClient = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
axiosClient.interceptors.request.use(
    (config) => {
        // You can add headers here, e.g., Authorization token
        // const token = localStorage.getItem('token');
        // if (token) {
        //     config.headers.Authorization = `Bearer ${token}`;
        // }
        console.log(`[Request] ${config.method.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
axiosClient.interceptors.response.use(
    (response) => {
        // Any status code that lies within the range of 2xx cause this function to trigger
        console.log(`[Response] ${response.status} from ${response.config.url}`);
        return response;
    },
    (error) => {
        // Any status codes that falls outside the range of 2xx cause this function to trigger
        if (error.response) {
            console.error(`[API Error] ${error.response.status}: ${error.response.data}`);
        } else {
            console.error(`[Network Error] ${error.message}`);
        }
        return Promise.reject(error);
    }
);

export default axiosClient;

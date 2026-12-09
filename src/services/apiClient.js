import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  }
});

// Interceptor de solicitud para trazabilidad y tokens futuros
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de respuesta para estandarizar errores HTTP
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const customError = {
      status: error.response ? error.response.status : 0,
      message: error.response?.data?.message || error.message || 'Error de conexión con el servidor REST',
      isNetworkError: !error.response
    };
    return Promise.reject(customError);
  }
);

export default apiClient;

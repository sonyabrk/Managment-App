import axios from 'axios'

const API_BASE_URL = 'https://6895b58f039a1a2b289006ec.mockapi.io'

//создание кастомного экземпляра Axios
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,  //таймаут 10 сек.
    headers: {
        'Content-Type': 'application/json'
    }
});

//интерцептор для обработки ошибок
apiClient.interceptors.response.use(
    (response) => {
        return response;  //успешно (статус 2хх)
    },
    (error) => {
        //обработка ошибок
        let errMes = 'Network error';
        if (error.response) {  //ответ сервера с кодом ошибки 4хх/5хх
            errMes = error.response.data?.message || `Server error: ${error.response.status}`;
        } else if (error.request) {  //запрос сделан, но ответ не получен
            errMes = 'No response from server';
        }

        //логирование ошибок
        console.error('API Error:', errMes);
        //проброс ошибки далее для обработки в компонентах
        return Promise.reject(errMes);
    }
);

export default apiClient;
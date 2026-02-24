import axios from 'axios';

const API_URL = 'http://localhost:5237';

export const api = axios.create({
    baseURL: `${API_URL}/api`,
    timeout: 5000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default {};
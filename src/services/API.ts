import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:1515',
});

export default API;
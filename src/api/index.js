import axios from 'axios';

const API = axios.create({ baseURL: 'https://iieh-backend.onrender.com/api' });

// You can add interceptors here later for JWT tokens
export const sendEnquiry = (formData) => API.post('/enquiry', formData);
export const sendContactMessage = (contactData) => API.post('/contact', contactData);
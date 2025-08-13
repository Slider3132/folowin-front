import axios from 'axios';

const internal = axios.create({
  baseURL: '/api', // Next BFF-роути
  withCredentials: true, // важливо для NextAuth cookie
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
});

internal.interceptors.response.use(
  (r) => r,
  (e) => Promise.reject(e)
);

export default internal;

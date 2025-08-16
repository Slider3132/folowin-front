import axios from 'axios';

const internal = axios.create({
  baseURL: process.env.NEXT_URL,
  // withCredentials: true,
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

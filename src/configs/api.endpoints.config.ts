const AUTH = `/api/auth`;
const USER = `/api/users`;
const ORDER = `/api/orders`;
export const API = {
  AUTH: {
    BASE: AUTH,
    LOGIN: `${AUTH}/sign-in`,
    SIGN_UP: `${AUTH}/sign-up`,
    REFRESH: `${AUTH}/refresh`,
    LOGIN_GOOGLE: `${AUTH}/google`,
    LOGOUT: `${AUTH}/sign-out`,
  },
  USER: {
    BASE: USER,
    PROFILE: `${USER}/me`,
    LIST: USER,
    BY_ID: (id: string) => `${USER}/${id}`,
  },
  ORDER: {
    BASE: ORDER,
    BY_ID: (id: string) => `${ORDER}/${id}`,
  },
};

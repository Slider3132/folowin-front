export const DOMAIN = process.env.NEXT_PUBLIC_API_URL;
const AUTH = `${DOMAIN}/api/authentication`;
const USER = `${DOMAIN}/api/users`;
const ORDER = `${DOMAIN}/api/orders`;
export const API = {
  AUTH: {
    BASE: AUTH,
    LOGIN: `${AUTH}/login`,
    SIGN_UP: `${AUTH}/register`,
    REFRESH: `${AUTH}/refresh`,
    LOGIN_GOOGLE: `${AUTH}/google`,
    LOGOUT: `${AUTH}/logout`,
  },
  USER: {
    BASE: USER,
    PROFILE: `${USER}/me`,
  },
  ORDER: {
    BASE: ORDER,
    ById: (id: string) => `${ORDER}/${id}`,
  },
};

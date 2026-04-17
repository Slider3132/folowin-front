const AUTH = `/api/auth`;
const USER = `/api/users`;
const ORDER = `/api/orders`;
const CATEGORY = `/api/categories`;
const MEDIA = `/api/media`;
const PRODUCT = `/api/products`;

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
  CATEGORY: {
    BASE: CATEGORY,
    BY_ID: (id: string) => `${CATEGORY}/${id}`,
    TREE: `${CATEGORY}/tree`,
    TREE_CASCADE: `${CATEGORY}/tree/cascade`,
    BY_SLUG: (slug: string) => `${CATEGORY}/slug/${slug}`,
    CHILDREN: (id: string) => `${CATEGORY}/${id}/children`,
    PRODUCTS: (id: string) => `${CATEGORY}/${id}/products`,
  },
  MEDIA: {
    BASE: MEDIA,
    UPLOAD_CATEGORY: (id: string) => `${MEDIA}/upload/category/${id}`,
    DELETE: (id: string) => `${MEDIA}/${id}`,
    GET_FILE: (url: string) => `${process.env.NEXT_PUBLIC_API_URL}${url}`,
  },
  PRODUCT: {
    BASE: PRODUCT,
    BY_ID: (id: string) => `${PRODUCT}/${id}`,
    VARIANTS: (id: string) => `${PRODUCT}/${id}/variants`,
    VARIANT_BY_ID: (productId: string, variantId: string) =>
      `${PRODUCT}/${productId}/variants/${variantId}`,
  },
};


import { HttpClient } from './HttpClient';
import external from './clients/external';
import internal from './clients/internal';

export const apiClient = new HttpClient(external); // для клиентских запросов
export const bffClient = new HttpClient(internal); // для BFF слоя (Next.js API routes)

export {
  calculateBackoffDelay,
  IDEMPOTENT_METHODS,
  isHttpError,
  isTransientError,
  normalizeAxiosError,
} from './error-utils';
export {
  addMetaHeaders,
  generateRequestId,
  isAuthEndpoint,
} from './request-utils';
export type { ExtConfig, HttpError } from './types';

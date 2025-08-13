import { HttpClient } from './HttpClient';
import external from './clients/external';
import internal from './clients/internal';

export const http = new HttpClient(external);
export const bffHttp = new HttpClient(internal);

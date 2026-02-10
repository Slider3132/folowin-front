/**
 * Медиа файл (общий тип)
 */
export interface Media {
  id: string;
  url: string;
  type: string;
  mimeType?: string;
  size?: number;
  createdAt?: string;
}

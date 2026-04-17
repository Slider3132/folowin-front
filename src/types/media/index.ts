export interface Media {
  id: string;
  url: string;
  type: 'image' | 'video' | 'other';
  order?: number;
  createdAt: string;
  updatedAt: string;
}

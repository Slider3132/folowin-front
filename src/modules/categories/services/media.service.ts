import { apiClient } from '@/http';
import { Media } from '$types/media';
import { API } from '@/configs/api.endpoints.config';

export const mediaService = {
  uploadCategoryImage: async (categoryId: string, file: File): Promise<Media> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', 'image');
    console.log(API.MEDIA.UPLOAD_CATEGORY(categoryId));
    const data = await apiClient.post<Media>(
      API.MEDIA.UPLOAD_CATEGORY(categoryId),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return data;
  },

  deleteCategoryImage: async (mediaId: string): Promise<void> => {
    await apiClient.delete(API.MEDIA.DELETE(mediaId));
  },
};

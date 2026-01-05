import api from '@/config/api';
import { UserResponse } from '@/lib/types/login';
import { ApiResponse } from 'apisauce';
import * as FileSystem from 'expo-file-system/legacy';

export interface UpdateAvatarResponse {
  user: UserResponse;
}

export const updateUserAvatar = async (imageUri: string): Promise<ApiResponse<UserResponse>> => {
  const fileInfo = await FileSystem.getInfoAsync(imageUri);

  if (!fileInfo.exists) {
    throw new Error('Image file does not exist');
  }

  const fileName = imageUri.split('/').pop() || 'avatar.jpg';
  const fileExtension = fileName.split('.').pop()?.toLowerCase() || 'jpg';

  const acceptedTypes = ['jpg', 'jpeg', 'png'];
  if (!acceptedTypes.includes(fileExtension)) {
    throw new Error(`Image type not supported. Supported types: ${acceptedTypes.join(', ')}`);
  }

  const formData = new FormData();
  formData.append('avatar', {
    uri: imageUri,
    name: fileName,
    type: `image/${fileExtension === 'jpg' ? 'jpeg' : fileExtension}`
  } as any);

  const response = await api.put<UserResponse>('/users/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  return response;
};

export const removeUserAvatar = async (): Promise<ApiResponse<UserResponse>> => {
  const response = await api.delete<UserResponse>('/users/remove/avatar');
  return response;
};

export const closeAccount = async (): Promise<ApiResponse<void>> => {
  const response = await api.post<void>('/auth/account/close');
  return response;
};


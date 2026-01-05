import { removeUserAvatar, updateUserAvatar } from '@/lib/services/user/user';
import { UserResponse } from '@/lib/types/login';
import { useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';
import { createMutation } from 'react-query-kit';

import { handleServerResponse } from '../handleServerResponse';

export const useUpdateAvatar = createMutation<UserResponse, { imageUri: string }, ApiErrorResponse<UserResponse>>({
  mutationFn: async ({ imageUri }) => {
    const response = await updateUserAvatar(imageUri);
    return handleServerResponse(response);
  }
});

export const useRemoveAvatar = createMutation<UserResponse, void, ApiErrorResponse<UserResponse>>({
  mutationFn: async () => {
    const response = await removeUserAvatar();
    return handleServerResponse(response);
  }
});

export const useAvatarMutations = () => {
  const queryClient = useQueryClient();

  const updateAvatarMutation = useUpdateAvatar({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/users/current'] });
    }
  });

  const removeAvatarMutation = useRemoveAvatar({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/users/current'] });
    }
  });

  return {
    updateAvatar: updateAvatarMutation,
    removeAvatar: removeAvatarMutation
  };
};


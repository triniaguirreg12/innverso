import { ApiResponse } from 'apisauce';

export function handleServerResponse<T>(response: ApiResponse<T>): T {
  if (!response.ok) {
    throw new Error(response.problem);
  }

  if (!response.data) {
    throw new Error('No data in response');
  }

  return response.data;
}

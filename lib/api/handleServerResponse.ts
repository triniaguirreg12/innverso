import { ApiResponse } from 'apisauce';

export function handleServerResponse<T>(response: ApiResponse<T>): T {
  if (!response.ok) {
    const errorMessage = response.problem || 'Unknown error';
    const statusCode = response.status ? ` (${response.status})` : '';
    throw new Error(`${errorMessage}${statusCode}`);
  }

  if (!response.data) {
    throw new Error('No data in response');
  }

  return response.data;
}

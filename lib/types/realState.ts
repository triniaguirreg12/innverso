import { PaginationOptions } from '@/lib/types/pagination';

export interface GetRealState {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface GetRealStateResponse {
  data: GetRealState[];
  pagination: PaginationOptions;
}

export interface GetRealStateRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}

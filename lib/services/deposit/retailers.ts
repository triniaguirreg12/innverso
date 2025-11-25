import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import type { GetRetailersRequest, GetRetailersResponse, RetailerGroup } from '@/lib/types/deposit';
import { getRetailerIcon } from '@/lib/utils/retailerIcons';

/**
 * Get retailers by location
 * GET /deposit/cash/locations
 */
export const getRetailersByLocation = async (
  data: GetRetailersRequest
): Promise<{ retailerGroups: RetailerGroup[] }> => {
  // Build query parameters
  const params: Record<string, string> = {
    region_code: data.region_code
  };

  if (data.zipcode) {
    params.zipcode = data.zipcode;
  }

  if (data.latitude) {
    params.latitude = data.latitude;
  }

  if (data.longitude) {
    params.longitude = data.longitude;
  }

  const response = await api.get<GetRetailersResponse>(`/deposit/cash/locations`, params);
  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    const retailerGroups: RetailerGroup[] = [];

    if (response.data.results && response.data.results.length > 0) {
      retailerGroups.push(
        ...response.data.results.map(result => {
          // Get icon using retailerSlug (e.g., "cvs", "7-eleven")
          const icon = getRetailerIcon(result.retailerSlug);

          return {
            retailerId: result.retailerId,
            retailerName: result.retailerName,
            retailerSlug: result.retailerSlug,
            icon: icon || undefined,
            locations: result.locations || []
          };
        })
      );
    }

    return { retailerGroups };
  }

  throw new Error(response.problem || 'Failed to get retailers');
};

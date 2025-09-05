import type { ApiErrorResponse } from "apisauce";
import { createQuery } from "react-query-kit";

import { getRealState } from "@/lib/services/realState";
import {
  GetRealStateRequestVariables,
  GetRealStateResponse,
} from "@/lib/types/realState";

import { handleServerResponse } from "@/lib/api/handleServerResponse";

export const useRealState = createQuery<
  GetRealStateResponse | undefined,
  GetRealStateRequestVariables,
  ApiErrorResponse<GetRealStateResponse>
>({
  queryKey: ["/realState"],
  fetcher: (variables: GetRealStateRequestVariables) =>
    getRealState(variables).then(handleServerResponse),
});

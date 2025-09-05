import api from "@/config/api";
import {
  GetRealStateRequestVariables,
  GetRealStateResponse,
} from "@/lib/types/realState";

export const getRealState = async (
  variables: GetRealStateRequestVariables = {},
) => {
  const {
    limit = 10,
    offset = 0,
    search = "",
    orderBy = "",
    sort = "",
  } = variables;

  return api.get<GetRealStateResponse>("/realState", {
    limit,
    offset,
    search,
    orderBy,
    sort,
  });
};

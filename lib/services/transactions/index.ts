import api from "@/config/api";
import {
  GetTransactionsRequestVariables,
  GetTransactionsResponse,
} from "@/lib/types/transactions";

export const getTransactions = async (
  variables: GetTransactionsRequestVariables = {},
) => {
  const {
    limit = 10,
    offset = 0,
    search = "",
    orderBy = "",
    sort = "",
  } = variables;

  return api.get<GetTransactionsResponse>("/transactions", {
    limit,
    offset,
    search,
    orderBy,
    sort,
  });
};

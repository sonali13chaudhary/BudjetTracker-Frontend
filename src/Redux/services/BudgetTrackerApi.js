import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "../../Common/Constant";
import { responseMiddleware } from "./middleware";

const budgetTrackerHeaders = (headers, { getState }) => {
  const {
    auth: { accessToken },
  } = getState();
  if (accessToken) {
    headers.set("Authorization", `Token ${accessToken}`);
  }
  return headers;
};

export const BudgetTrackerApi = createApi({
  reducerPath: "BudgetTrackerApi",
  baseQuery: responseMiddleware(
    fetchBaseQuery({
      baseUrl: API_BASE_URL,
      prepareHeaders: budgetTrackerHeaders,
    })
  ),
  tagTypes: [],

  endpoints: (builder) => ({
    register: builder.mutation({
      query: (data) => ({
        url: "auth/register/",
        method: "POST",
        body: data,
      }),
    }),

    login: builder.mutation({
      query: (data) => ({
        url: "auth/login/",
        method: "POST",
        body: data,
      }),
    }),

    getCategories: builder.query({
      query: (data) => ({
        url: `categories/?user=${data.user}&search=${data.searchData}&page=${data.page}`,
        method: "GET",
      }),
    }),

    categoriesList: builder.query({
      query: (data) => ({
        url: `categoriesList/${data.user}`,
        method: "GET",
      }),
    }),

    addCategories: builder.mutation({
      query: (data) => ({
        url: "categories/",
        method: "POST",
        body: data,
      }),
    }),

    deleteCategories: builder.mutation({
      query: (data) => ({
        url: `categories/${data.id}/`,
        method: "DELETE",
      }),
    }),

    updateCategories: builder.mutation({
      query: (data) => ({
        url: `categories/${data.id}/`,
        method: "PUT",
        body: data,
      }),
    }),

    addBudgets: builder.mutation({
      query: (data) => ({
        url: "monthly-budgets/",
        method: "POST",
        body: data,
      }),
    }),

    getBudgets: builder.query({
      query: (data) => ({
        url: `monthly-budgets/?user=${data.user}&search=${data.searchData}&page=${data.page}&month=${data.month}`,
        method: "GET",
      }),
    }),

    deleteBudget: builder.mutation({
      query: (data) => ({
        url: `monthly-budgets/${data.id}/`,
        method: "DELETE",
      }),
    }),

    updateBudget: builder.mutation({
      query: (data) => ({
        url: `monthly-budgets/${data.id}/`,
        method: "PUT",
        body: data,
      }),
    }),

    addTransaction: builder.mutation({
      query: (data) => ({
        url: "transactions/",
        method: "POST",
        body: data,
      }),
    }),

    updateTransaction: builder.mutation({
      query: (data) => ({
        url: `transactions/${data.id}/`,
        method: "PUT",
        body: data,
      }),
    }),

    getTransactions: builder.query({
      query: (data) => ({
        url: `transactions/?user=${data.user}&search_term=${data.searchData}&page=${data.page}&type=${data.type}&category_id=${data.category_id}&start_date=${data.start_date}&end_date=${data.end_date}`,
        method: "GET",
      }),
    }),

    deleteTransaction: builder.mutation({
      query: (data) => ({
        url: `transactions/${data.id}/`,
        method: "DELETE",
      }),
    }),

    getFinancialdata: builder.query({
      query: (data) => ({
        url: `financial-data/?user=${data.user}&month=${data.month}`,
        method: "GET",
      }),
    }),

  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useAddCategoriesMutation,
  useDeleteCategoriesMutation,
  useUpdateCategoriesMutation,
  useAddBudgetsMutation,
  useDeleteBudgetMutation,
  useUpdateBudgetMutation,
  useAddTransactionMutation,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,

  useLazyGetCategoriesQuery,
  useLazyGetBudgetsQuery,
  useLazyCategoriesListQuery,
  useLazyGetTransactionsQuery,
  useLazyGetFinancialdataQuery,
} = BudgetTrackerApi;

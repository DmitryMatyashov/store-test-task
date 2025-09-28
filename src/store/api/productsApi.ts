import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../types";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      query: () => "products",
      providesTags: ["Product"],
    }),
  }),
});

export const { useGetProductsQuery } = productsApi;

// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import type { Product, FiltersState } from "../../types";

// export const productsApi = createApi({
//   reducerPath: "productsApi",
//   baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001" }),
//   tagTypes: ["Product"],
//   endpoints: (builder) => ({
//     getProducts: builder.query<{ products: Product[]; totalCount: number }, Partial<FiltersState>>({
//       async queryFn(filters, _queryApi, _extraOptions, fetchWithBQ) {
//         const countParams = new URLSearchParams();
//         if (filters.category) countParams.append("category", filters.category);

//         const countResponse = await fetchWithBQ(`products?${countParams.toString()}`);
//         const totalProducts = Array.isArray(countResponse.data) ? countResponse.data.length : 0;

//         const productParams = new URLSearchParams();

//         if (filters.category) productParams.append("category", filters.category);
//         if (filters.sortBy) productParams.append("_sort", filters.sortBy);
//         if (filters.sortOrder) productParams.append("_order", filters.sortOrder);

//         productParams.append("_page", filters.page?.toString() || "1");
//         productParams.append("_limit", filters.limit?.toString() || "12");

//         const productsResponse = await fetchWithBQ(`products?${productParams.toString()}`);

//         if (productsResponse.error) {
//           return { error: productsResponse.error };
//         }

//         return {
//           data: {
//             products: productsResponse.data as Product[],
//             totalCount: totalProducts,
//           },
//         };
//       },
//       providesTags: ["Product"],
//     }),
//   }),
// });

// export const { useGetProductsQuery } = productsApi;

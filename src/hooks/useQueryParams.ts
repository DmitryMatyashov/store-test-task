import { useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import type { FiltersState } from "../types";

export const useQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const getParams = useCallback(
    (): Partial<FiltersState> => ({
      category: (searchParams.get("category") as "food" | "clothes" | "electronics" | null) || null,
      sortBy: (searchParams.get("sortBy") as "id" | "name" | "price") || "id",
      sortOrder: (searchParams.get("sortOrder") as "asc" | "desc") || "desc",
      page: parseInt(searchParams.get("page") || "1"),
      limit: parseInt(searchParams.get("limit") || "12"),
    }),
    [searchParams]
  );

  const updateParams = useCallback(
    (updates: Partial<FiltersState>) => {
      const currentParams = getParams();
      const newParams = { ...currentParams, ...updates };

      const params: Record<string, string> = {};
      if (newParams.category) params.category = newParams.category;
      if (newParams.sortBy && newParams.sortBy !== "id") params.sortBy = newParams.sortBy;
      if (newParams.sortOrder && newParams.sortOrder !== "desc") params.sortOrder = newParams.sortOrder;
      if (newParams.page && newParams.page > 1) params.page = newParams.page.toString();
      if (newParams.limit && newParams.limit !== 12) params.limit = newParams.limit.toString();

      setSearchParams(params);
    },
    [getParams, setSearchParams]
  );

  return { getParams, updateParams };
};

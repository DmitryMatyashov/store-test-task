// hooks/useProductFilters.ts
import { useMemo } from "react";
import type { Product, FiltersState } from "../types";

interface UseProductFiltersResult {
  products: Product[];
  totalCount: number;
  currentPage: number;
}

export const useProductFilters = (allProducts: Product[], filters: Partial<FiltersState>): UseProductFiltersResult => {
  return useMemo(() => {
    if (!allProducts.length) {
      return {
        products: [],
        totalCount: 0,
        totalPages: 0,
        currentPage: 1,
      };
    }

    let processedProducts = [...allProducts];

    if (filters.category) {
      processedProducts = processedProducts.filter((product) => product.category === filters.category);
    }

    switch (filters.sortBy) {
      case "price":
        processedProducts.sort((a, b) => {
          return filters.sortOrder === "asc" ? a.price - b.price : b.price - a.price;
        });
        break;

      case "name":
        processedProducts.sort((a, b) => {
          return filters.sortOrder === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        });
        break;

      case "id":
      default:
        processedProducts.sort((a, b) => {
          return filters.sortOrder === "desc" ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id);
        });
        break;
    }

    const page = filters.page || 1;
    const limit = filters.limit || 12;
    const totalCount = processedProducts.length;
    const totalPages = Math.ceil(totalCount / limit);

    const currentPage = Math.min(page, totalPages || 1);
    const validStartIndex = (currentPage - 1) * limit;

    const paginatedProducts = processedProducts.slice(validStartIndex, validStartIndex + limit);

    return {
      products: paginatedProducts,
      totalCount,
      currentPage,
    };
  }, [allProducts, filters.category, filters.sortBy, filters.sortOrder, filters.page, filters.limit]);
};

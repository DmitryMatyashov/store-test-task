export interface Product {
  id: string;
  name: string;
  price: number;
  category: "food" | "clothes" | "electronics";
  description: string;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface FiltersState {
  category: "food" | "clothes" | "electronics" | null;
  sortBy: "id" | "name" | "price";
  sortOrder: "asc" | "desc";
  page: number;
  limit: number;
}

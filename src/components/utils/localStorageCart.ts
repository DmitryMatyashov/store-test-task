import type { CartItem } from "../../types";

export const saveToLocalStorage = (items: CartItem[]) => {
  try {
    localStorage.setItem("cart", JSON.stringify(items));
  } catch (error) {
    console.error("Could not save cart to localStorage:", error);
  }
};

export const loadFromLocalStorage = (): CartItem[] => {
  try {
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Could not load cart from localStorage:", error);
    return [];
  }
};

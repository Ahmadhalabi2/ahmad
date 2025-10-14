import { useQuery } from '@tanstack/react-query';

const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

export interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  category?: {
    id: number;
    name: string;
  };
}

export interface Category {
  id: number;
  name: string;
  image: string;
}

// API functions
export const fetchProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

export const fetchProduct = async (id: number) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
};

export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};

export const fetchCategory = async (id: number) => {
  const response = await fetch(`${API_BASE_URL}/categories/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch category');
  }
  return response.json();
};

export const fetchCategoryProducts = async (categoryId: number) => {
  const response = await fetch(`${API_BASE_URL}/categories/${categoryId}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch category products');
  }
  return response.json();
};

// React Query hooks
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
};

export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id),
    enabled: !!id,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });
};

export const useCategory = (id: number) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => fetchCategory(id),
    enabled: !!id,
  });
};

export const useCategoryProducts = (categoryId: number) => {
  return useQuery({
    queryKey: ['categoryProducts', categoryId],
    queryFn: () => fetchCategoryProducts(categoryId),
    enabled: !!categoryId,
  });
};

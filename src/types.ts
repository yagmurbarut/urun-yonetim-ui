
export type ID = number;

export type Company = {
  id: ID;
  name: string;
  address?: string | null;
  phone?: string | null;
};

export type Branch = {
  id: ID;
  name: string;
  location?: string | null;
  companyId: ID;
};

export type Category = {
  id: ID;
  name: string;
  description?: string | null;
};

export type Product = {
  id: ID;
  name: string;
  price: number;
  stock: number;
  description?: string | null;
  isActive?: boolean;
  categoryId: ID | null;
  branchId?: ID | null;
};

export type CreateProductDto = {
  name: string;
  price: number;
  stock: number;
  description?: string | null;
  categoryId: ID | null;

 
};

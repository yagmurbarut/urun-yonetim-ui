import type {
  Product,
  CreateProductDto,
  Category,
  Company,
  Branch,
} from "./types";

const API_URL = '/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers ?? {}) },
    ...options,
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`HTTP ${res.status} ${res.statusText} – ${txt}`);
  }
  return (res.status === 204 ? (undefined as unknown as T) : await res.json()) as T;
}

/* --------- Companies --------- */
export function getCompanies(): Promise<Company[]> {
  return request<Company[]>("/company");
}

/* --------- Branches --------- */
// Backend’in destekliyorsa filtreli çağır:
export function getBranchesByCompany(companyId: number): Promise<Branch[]> {
  return request<Branch[]>(`/branches?companyId=${companyId}`);
}

/* --------- Categories --------- */
export function getCategories(): Promise<Category[]> {
   return request<Category[]>("/categories");
}

/* --------- Products --------- */
export function createProduct(data: CreateProductDto): Promise<Product> {
  return request<Product>("/products", { method: "POST", body: JSON.stringify(data) });
}

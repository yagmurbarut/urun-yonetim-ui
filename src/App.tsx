import { useEffect, useMemo, useState } from "react";
import type { Category, Company, Branch, CreateProductDto, ID } from "./types";
import { getCategories, getCompanies, getBranchesByCompany, createProduct } from "./api";
import "./App.css"; 

export default function App() {
 
  const [companies, setCompanies] = useState<Company[]>([]);
  const [branches, setBranches]   = useState<Branch[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const [companyId, setCompanyId] = useState<ID | "">("");
  const [branchId, setBranchId]   = useState<ID | "">("");

  
  const [form, setForm] = useState<CreateProductDto>({
    name: "",
    price: 0,
    stock: 0,
    description: "",
    categoryId: null,
      
  });

  
  useEffect(() => {
    getCompanies().then(setCompanies).catch(console.error);
    getCategories().then(setCategories).catch(console.error);
  }, []);

  
  useEffect(() => {
    if (companyId === "") {
      setBranches([]);
      setBranchId("");
      return;
    }
    getBranchesByCompany(Number(companyId))
      .then(setBranches)
      .catch(console.error);
  }, [companyId]);

  
  const apiBase = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

  const selectedCompany = useMemo(
    () => (companyId ? companies.find(c => c.id === Number(companyId)) : undefined),
    [companyId, companies]
  );

  const selectedBranch = useMemo(
    () => (branchId ? branches.find(b => b.id === Number(branchId)) : undefined),
    [branchId, branches]
  );

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (name === "categoryId") {
      setForm(prev => ({ ...prev, categoryId: value === "" ? null : Number(value) }));
      return;
    }
    if (type === "number") {
      setForm(prev => ({ ...prev, [name]: value === "" ? 0 : Number(value) }));
      return;
    }
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    

    const payload: CreateProductDto = { ...form }; 
    const p = await createProduct(payload);
    alert(`Ürün kaydedildi! id=${p.id}`);
  };

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <h2>Ürün Oluştur</h2>
          <span className="badge">API: {apiBase}</span>
        </div>

        {/* Üst seçimler: Company / Branch */}
        <div className="grid grid-2">
          <div className="field">
            <label>Şirket</label>
            <select
              value={companyId}
              onChange={(e) => {
                setCompanyId(e.target.value === "" ? "" : Number(e.target.value));
                setBranchId("");
              }}
            >
              <option value="">Şirket seçin…</option>
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {selectedCompany?.address && (
              <small className="hint">{selectedCompany.address}</small>
            )}
          </div>

          <div className="field">
            <label>Şube</label>
            <select
              value={branchId}
              onChange={(e) => setBranchId(e.target.value === "" ? "" : Number(e.target.value))}
              disabled={companyId === "" || branches.length === 0}
            >
              <option value="">Şube seçin…</option>
              {branches.map(b => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            {selectedBranch?.location && (
              <small className="hint">{selectedBranch.location}</small>
            )}
          </div>
        </div>

        {/* Ürün alanları */}
        <form onSubmit={handleSubmit} className="grid grid-2">
          <div className="field">
            <label>Ürün adı</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Örn: Ice Tea"
            />
          </div>

          <div className="field">
            <label>Fiyat</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              min={0}
            />
          </div>

          <div className="field">
            <label>Stok</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              min={0}
            />
          </div>

          <div className="field">
            <label>Kategori</label>
            <select
              name="categoryId"
              value={form.categoryId ?? ""}
              onChange={handleChange}
            >
              <option value="">Kategori seçin…</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="field col-2">
            <label>Açıklama</label>
            <textarea
              name="description"
              value={form.description ?? ""}
              onChange={handleChange}
              placeholder="Müşteriye gösterilecek not…"
              rows={4}
            />
          </div>

          <div className="actions col-2">
            <button type="button" className="btn ghost" onClick={() => window.location.reload()}>
              Vazgeç
            </button>
            <button type="submit" className="btn primary">Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
}

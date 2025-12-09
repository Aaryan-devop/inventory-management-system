import { useState } from 'react';
import { api } from '../api';

export default function ItemForm() {
  const [form, setForm] = useState({
    drugName: '', drugType: '', mrp: '', costPrice: '', stocksPresent: ''
  });

  const submit = async (e) => {
    e.preventDefault();
    const payload = {
      drugName: form.drugName.trim(),
      drugType: form.drugType.trim(),
      mrp: Number(form.mrp),
      costPrice: Number(form.costPrice),
      stocksPresent: Number(form.stocksPresent),
      stocksSoldThisMonth: 0
    };
    if (!payload.drugName || !payload.drugType) return;
    await api.post('/items', payload);
    setForm({ drugName: '', drugType: '', mrp: '', costPrice: '', stocksPresent: '' });
  };

  return (
    <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-2 mb-4">
      <input className="border p-2" placeholder="Drug name"
        value={form.drugName} onChange={e => setForm({ ...form, drugName: e.target.value })} />
      <input className="border p-2" placeholder="Drug type"
        value={form.drugType} onChange={e => setForm({ ...form, drugType: e.target.value })} />
      <input className="border p-2" type="number" placeholder="MRP"
        value={form.mrp} onChange={e => setForm({ ...form, mrp: e.target.value })} />
      <input className="border p-2" type="number" placeholder="Cost price"
        value={form.costPrice} onChange={e => setForm({ ...form, costPrice: e.target.value })} />
      <input className="border p-2" type="number" placeholder="Stocks present"
        value={form.stocksPresent} onChange={e => setForm({ ...form, stocksPresent: e.target.value })} />
      <button className="bg-blue-600 text-white p-2 rounded">Add item</button>
    </form>
  );
}
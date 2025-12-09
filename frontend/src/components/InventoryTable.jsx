import { api } from '../api';

export default function InventoryTable({ items }) {
  const sellItem = async (id, qty = 1) => {
    await api.post(`/items/${id}/sell`, { qty });
  };
  const deleteItem = async (id) => {
    await api.delete(`/items/${id}`);
  };

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">Drug name</th>
          <th className="p-2 border">Type</th>
          <th className="p-2 border">MRP</th>
          <th className="p-2 border">Cost price</th>
          <th className="p-2 border">Stocks present</th>
          <th className="p-2 border">Sold this month</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(i => (
          <tr key={i._id}>
            <td className="p-2 border">{i.drugName}</td>
            <td className="p-2 border">{i.drugType}</td>
            <td className="p-2 border">{i.mrp}</td>
            <td className="p-2 border">{i.costPrice}</td>
            <td className="p-2 border">{i.stocksPresent}</td>
            <td className="p-2 border">{i.stocksSoldThisMonth}</td>
            <td className="p-2 border">
              <div className="flex gap-2">
                <button className="bg-green-600 text-white px-2 py-1 rounded" onClick={() => sellItem(i._id, 1)}>Sell 1</button>
                <button className="bg-red-600 text-white px-2 py-1 rounded" onClick={() => deleteItem(i._id)}>Delete</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
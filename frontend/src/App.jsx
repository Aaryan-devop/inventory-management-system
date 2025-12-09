import { useEffect, useState } from 'react';
import { api } from './api';
import { socket } from './socket';
import ItemForm from './components/ItemForm';
import InventoryTable from './components/InventoryTable';

export default function App() {
  const [items, setItems] = useState([]);
  const [query, setQuery] = useState('');

  const fetchItems = async () => {
    const { data } = await api.get('/items', { params: { q: query } });
    setItems(data);
  };

  useEffect(() => { fetchItems(); }, [query]);

  useEffect(() => {
    const handlers = {
      created: (item) => setItems(prev => [item, ...prev]),
      updated: (item) => setItems(prev => prev.map(i => i._id === item._id ? item : i)),
      deleted: ({ id }) => setItems(prev => prev.filter(i => i._id !== id)),
      sold: ({ item }) => setItems(prev => prev.map(i => i._id === item._id ? item : i))
    };
    socket.on('inventory:created', handlers.created);
    socket.on('inventory:updated', handlers.updated);
    socket.on('inventory:deleted', handlers.deleted);
    socket.on('inventory:sold', handlers.sold);

    return () => {
      socket.off('inventory:created', handlers.created);
      socket.off('inventory:updated', handlers.updated);
      socket.off('inventory:deleted', handlers.deleted);
      socket.off('inventory:sold', handlers.sold);
    };
  }, []);

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Medical Store Inventory</h1>
      <div className="flex gap-2 mb-4">
        <input className="border p-2 flex-1" placeholder="Search by drug name"
          value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <ItemForm />
      <InventoryTable items={items} />
    </div>
  );
}
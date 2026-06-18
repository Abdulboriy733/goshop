import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { ShieldAlert, PlusCircle, Trash2, ArrowLeft } from 'lucide-react';

export const Admin: React.FC = () => {
  const { products, createProductAdmin, deleteProductAdmin, setActiveTab } = useStore();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('180');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategoryInput] = useState<'men' | 'women' | 'shoes'>('men');
  
  // Stock configuration
  const [colorAccent, setColorAccent] = useState('Camel');
  const [stockS, setStockS] = useState('5');
  const [stockM, setStockM] = useState('10');
  const [stockL, setStockL] = useState('8');
  const [stockXL, setStockXL] = useState('4');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !price || !imageUrl) {
      alert("Please provide all product attributes and at least one image URL.");
      return;
    }

    setIsSubmitting(true);
    const success = await createProductAdmin({
      name,
      description,
      price: parseFloat(price) || 150,
      images: [imageUrl],
      category,
      featured: true,
      variants: [
        { size: 'S', color: colorAccent, stock: parseInt(stockS) || 0 },
        { size: 'M', color: colorAccent, stock: parseInt(stockM) || 0 },
        { size: 'L', color: colorAccent, stock: parseInt(stockL) || 0 },
        { size: 'XL', color: colorAccent, stock: parseInt(stockXL) || 0 },
      ]
    });

    setIsSubmitting(false);
    if (success) {
      alert("Signature product successfully added to catalog repository.");
      setName('');
      setDescription('');
      setImageUrl('');
    } else {
      alert("Failed to add product.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you certain you wish to retire this signature piece from the permanent collection?")) {
      await deleteProductAdmin(id);
    }
  };

  return (
    <div className="space-y-10 animate-fade-in">
      <button
        onClick={() => setActiveTab('catalog')}
        className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Catalog</span>
      </button>

      <div className="border-b border-[#222226] pb-6 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#3e6b4e]/20 border border-[#3e6b4e] text-[#a3e6b5] text-xs font-bold uppercase tracking-widest mb-2">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Administrator Atelier Dashboard</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Catalog Governance</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Creation Form */}
        <div className="lg:col-span-7 bg-[#121214] border border-[#222226] p-8 rounded-2xl space-y-8">
          <div className="flex items-center gap-2 text-white font-bold text-base border-b border-[#222226] pb-4">
            <PlusCircle className="w-5 h-5 text-[#a3e6b5]" />
            <span>Inject New Signature Release</span>
          </div>

          <form onSubmit={handleCreate} className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Product Title</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Monochrome Double-Breasted Trench"
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Artisan Description</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Exquisite heavyweight twill fabric cut with an exaggerated lapel and storm flap details..."
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Retail Valuation ($)</label>
                <input
                  type="number"
                  required
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="295"
                  className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Studio Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategoryInput(e.target.value as any)}
                  className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                >
                  <option value="men">Men's Studio</option>
                  <option value="women">Women's Studio</option>
                  <option value="shoes">Footwear & Leather</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">High-Resolution Image URL</label>
              <input
                type="url"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1000&q=80"
                className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>

            {/* Variant Stock Configuration */}
            <div className="pt-6 border-t border-[#222226] space-y-4">
              <h4 className="text-xs font-bold text-[#d4a373] uppercase tracking-wider">Variant Stock Allocation</h4>
              
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Colorway Accent</label>
                <input
                  type="text"
                  required
                  value={colorAccent}
                  onChange={(e) => setColorAccent(e.target.value)}
                  placeholder="Midnight Navy"
                  className="w-full bg-[#1b1b1f] text-xs text-white p-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                />
              </div>

              <div className="grid grid-cols-4 gap-2">
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Stock S</label>
                  <input
                    type="number"
                    value={stockS}
                    onChange={(e) => setStockS(e.target.value)}
                    className="w-full bg-[#1b1b1f] text-xs text-white p-2 rounded border border-[#2e2e34] text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Stock M</label>
                  <input
                    type="number"
                    value={stockM}
                    onChange={(e) => setStockM(e.target.value)}
                    className="w-full bg-[#1b1b1f] text-xs text-white p-2 rounded border border-[#2e2e34] text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Stock L</label>
                  <input
                    type="number"
                    value={stockL}
                    onChange={(e) => setStockL(e.target.value)}
                    className="w-full bg-[#1b1b1f] text-xs text-white p-2 rounded border border-[#2e2e34] text-center"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-500 uppercase block mb-1">Stock XL</label>
                  <input
                    type="number"
                    value={stockXL}
                    onChange={(e) => setStockXL(e.target.value)}
                    className="w-full bg-[#1b1b1f] text-xs text-white p-2 rounded border border-[#2e2e34] text-center"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#3e6b4e] hover:bg-[#4a7d5c] disabled:bg-zinc-700 text-white py-4 rounded font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-xl mt-8"
            >
              {isSubmitting ? 'Injecting Release...' : 'Broadcast Signature Drop'}
            </button>
          </form>
        </div>

        {/* Existing Products Deletion List */}
        <div className="lg:col-span-5 bg-[#121214] border border-[#222226] p-8 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-[#222226] pb-4">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">Active Inventory</h3>
            <span className="text-xs text-zinc-500">{products.length} releases</span>
          </div>

          <div className="space-y-4 max-h-[600px] overflow-y-auto divide-y divide-[#222226]">
            {products.map((p) => (
              <div key={p._id} className="pt-4 first:pt-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-12 h-16 object-cover rounded bg-[#18181b] border border-[#222226]"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{p.name}</h4>
                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest">{p.category} • ${p.price}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(p._id)}
                  className="text-zinc-500 hover:text-red-400 transition-colors p-2 cursor-pointer hover:bg-[#1b1b1f] rounded-full"
                  title="Retire Product"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Product } from '../data/initialProducts';
import { useStore } from '../store/useStore';
import { Eye, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { viewProduct } = useStore();

  const totalStock = product.variants.reduce((acc, v) => acc + v.stock, 0);

  // Get distinct sizes available
  const sizesAvailable = Array.from(new Set(product.variants.filter(v => v.stock > 0).map(v => v.size)));
  const colorsAvailable = Array.from(new Set(product.variants.filter(v => v.stock > 0).map(v => v.color)));

  return (
    <div 
      onClick={() => viewProduct(product)}
      className="group bg-[#121214] rounded-lg overflow-hidden border border-[#222226] hover:border-[#3e6b4e] transition-all duration-300 flex flex-col cursor-pointer shadow-sm hover:shadow-xl relative"
    >
      {/* Featured Badge */}
      {product.featured && (
        <span className="absolute top-3 left-3 z-10 bg-[#2e3d30]/90 backdrop-blur-md text-[#a3e6b5] border border-[#3e6b4e] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm">
          Signature Drop
        </span>
      )}

      {/* Stock warning or out of stock */}
      {totalStock === 0 ? (
        <span className="absolute top-3 right-3 z-10 bg-red-950/90 text-red-300 border border-red-800 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
          Sold Out
        </span>
      ) : totalStock <= 5 ? (
        <span className="absolute top-3 right-3 z-10 bg-[#8c6239]/90 text-[#ffeedb] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-sm">
          Few Left
        </span>
      ) : null}

      {/* Image container */}
      <div className="relative aspect-[3/4] w-full bg-[#18181b] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Hover action overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              viewProduct(product);
            }}
            className="bg-[#121214] hover:bg-[#2e3d30] text-white hover:text-[#a3e6b5] p-3 rounded-full border border-zinc-700 transition-colors shadow-lg"
            title="View Details"
          >
            <Eye className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              viewProduct(product);
            }}
            className="bg-[#3e6b4e] hover:bg-[#a3e6b5] text-white hover:text-[#0e0e10] p-3 rounded-full transition-colors shadow-lg"
            title="Select Size & Add"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content description */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mb-1 flex items-center justify-between">
            <span>{product.category}</span>
            <span className="text-[#d4a373] truncate max-w-[100px]">{colorsAvailable.join(', ')}</span>
          </div>
          <h3 className="text-sm font-bold text-white group-hover:text-[#a3e6b5] transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Variants available */}
        <div className="pt-3 border-t border-[#1b1b1f] flex items-center justify-between">
          <div className="flex gap-1">
            {sizesAvailable.map(s => (
              <span key={s} className="bg-[#1b1b1f] text-zinc-400 text-[10px] px-1.5 py-0.5 rounded border border-[#2a2a30]">
                {s}
              </span>
            ))}
          </div>
          <div className="text-sm font-black text-[#a3e6b5]">
            ${product.price}
          </div>
        </div>
      </div>
    </div>
  );
};

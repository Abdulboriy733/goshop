import React from 'react';
import { useStore } from '../store/useStore';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';

export const Filters: React.FC = () => {
  const {
    products,
    selectedSize,
    selectedColor,
    setSizeFilter,
    setColorFilter,
    setSearchQuery,
    setCategory
  } = useStore();

  // Extract distinct colors from all products
  const allColors = Array.from(
    new Set(
      products.flatMap(p => p.variants.map(v => v.color))
    )
  );

  const handleReset = () => {
    setSizeFilter('');
    setColorFilter('');
    setSearchQuery('');
    setCategory('all');
  };

  const hasActiveFilters = selectedSize !== '' || selectedColor !== '';

  return (
    <div className="bg-[#121214] border border-[#222226] rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[#222226] pb-4">
        <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider">
          <SlidersHorizontal className="w-4 h-4 text-[#a3e6b5]" />
          <span>Refine Selection</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-[11px] text-[#d4a373] hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Sizing Filter */}
      <div>
        <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3">
          Size
        </h4>
        <div className="grid grid-cols-4 gap-2">
          {['S', 'M', 'L', 'XL'].map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                onClick={() => setSizeFilter(isSelected ? '' : size)}
                className={`py-2 rounded text-xs font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#3e6b4e] text-white border-[#a3e6b5]'
                    : 'bg-[#18181b] text-zinc-400 border-[#2a2a30] hover:border-zinc-500 hover:text-white'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div>
        <h4 className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-3">
          Palette Accent
        </h4>
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => {
            const isSelected = selectedColor.toLowerCase() === color.toLowerCase();
            return (
              <button
                key={color}
                onClick={() => setColorFilter(isSelected ? '' : color)}
                className={`px-3 py-1.5 rounded text-xs font-medium border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#8c6239] text-white border-[#d4a373]'
                    : 'bg-[#18181b] text-zinc-400 border-[#2a2a30] hover:border-zinc-500 hover:text-white'
                }`}
              >
                {color}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

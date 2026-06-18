import React from 'react';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Home: React.FC = () => {
  const { products, setActiveTab, setCategory } = useStore();

  const featuredProducts = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="space-y-20 animate-fade-in">
      {/* Luxury Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden rounded-2xl bg-[#121214] border border-[#222226] flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=80"
            alt="Premium Fashion Campaign"
            className="w-full h-full object-cover object-top opacity-30 filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e0e10] via-[#0e0e10]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-4xl px-8 sm:px-16 lg:px-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2e3d30] border border-[#3e6b4e] text-[#a3e6b5] text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Autumn / Winter Capsule '26</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.1]">
            MINIMALIST <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a3e6b5] via-white to-[#d4a373]">
              SARTORIAL DRAFTS
            </span>
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Uncompromising artisan construction. Fluid silhouettes cut from breathable Italian virgin wool, organic mulberry silk, and supple full-grain calfskin.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => {
                setCategory('all');
                setActiveTab('catalog');
              }}
              className="bg-[#a3e6b5] hover:bg-[#8fd5a1] text-[#0e0e10] px-8 py-4 rounded font-bold text-xs uppercase tracking-widest flex items-center gap-3 transition-all cursor-pointer shadow-xl hover:translate-y-[-2px]"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setCategory('women');
                setActiveTab('catalog');
              }}
              className="bg-[#1b1b1f] hover:bg-[#25252a] text-white border border-[#2e2e34] px-8 py-4 rounded font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              Women's Studio
            </button>
          </div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#222226] pb-6">
          <div>
            <span className="text-[10px] text-[#d4a373] uppercase tracking-widest font-bold">Curated Selection</span>
            <h2 className="text-2xl font-black text-white tracking-tight mt-1">Signature Drops</h2>
          </div>

          <button
            onClick={() => {
              setCategory('all');
              setActiveTab('catalog');
            }}
            className="text-xs text-[#a3e6b5] hover:text-white uppercase tracking-widest font-bold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <span>View All Releases</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Aesthetic Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-[#121214] border border-[#222226] rounded-2xl overflow-hidden p-8 sm:p-12">
        <div className="space-y-6">
          <div className="w-12 h-1 bg-[#3e6b4e] rounded-full" />
          <h2 className="text-3xl font-black text-white tracking-tight">
            THE ZARA STUDIO <br /> DESIGN PHILOSOPHY
          </h2>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-lg">
            We believe that true luxury lies in the subtlety of the cut and the integrity of the raw material. Each piece in our permanent collection undergoes rigorous proportion testing to guarantee an impeccable drape across all sizes from S to XL.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#222226]">
            <div>
              <h4 className="text-white font-bold text-base">Limited Runs</h4>
              <p className="text-xs text-zinc-500 mt-1">Zero deadstock. Precision variant manufacturing.</p>
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Finest Yarns</h4>
              <p className="text-xs text-zinc-500 mt-1">Sourced from historic Italian and Scottish mills.</p>
            </div>
          </div>
        </div>

        <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#222226]">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80"
            alt="Design Studio Atelier"
            className="w-full h-full object-cover filter contrast-125"
          />
        </div>
      </section>
    </div>
  );
};

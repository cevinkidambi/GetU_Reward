import React, { useState } from 'react';
import { Product } from '@/lib/data';
import { ShoppingCart } from 'lucide-react';

interface Props {
  product: Product;
  onAdd: (qty: number) => void;
}

export default function ProductCard({ product, onAdd }: Props) {
  const [qty, setQty] = useState(1);

  // Visual logic for "High Value" bar
  const valueWidth = 85 + (Math.random() * 15);

  // Earning Rate Calculation: Cash Price / Total Miles Earned
  const earningRate = product.earnRate > 0 ? Math.round(product.price / product.earnRate) : 0;

  return (
    <div className="bg-[#1a1a1a] text-white rounded-xl overflow-hidden border border-gray-800 flex flex-col md:flex-row h-auto md:h-48 mb-4 shadow-lg group hover:border-emerald-500/30 transition-all">
      
      {/* COL 1: INFO */}
      <div className="md:w-[35%] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-800 bg-[#222]">
        <div>
          <div className="flex gap-2 mb-2">
             <div className="text-[10px] font-bold bg-emerald-600 text-white px-1.5 py-0.5 rounded">
               {product.rating.toFixed(1)} Very Good
             </div>
             {product.badges.map(b => (
               <span key={b} className="text-[10px] bg-yellow-600 text-white px-1.5 py-0.5 rounded">{b}</span>
             ))}
          </div>
          <h3 className="text-lg font-bold leading-tight mb-1">{product.name}</h3>
          <p className="text-xs text-gray-400">{product.category}</p>
        </div>
        <div className="mt-2 text-5xl opacity-30 grayscale group-hover:grayscale-0 transition-all">{product.image}</div>
      </div>

      {/* COL 2: CASH OPTION */}
      <div className="md:w-[30%] p-5 flex flex-col justify-center border-b md:border-b-0 md:border-r border-gray-800 relative">
        <div className="text-center">
            <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Cash Price</p>
            <p className="text-2xl font-bold text-white">Rp {product.price.toLocaleString()}</p>
            <p className="text-[10px] text-gray-500 mb-4">Taxes & fees included</p>
            
            {/* UPDATED EARN BOX WITH RATE */}
            <div className="bg-[#111] rounded-lg p-3 border border-gray-700/50">
                <p className="text-[10px] text-gray-400 mb-1 uppercase font-bold">You Earn</p>
                <div className="flex justify-center items-baseline gap-1">
                    <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                        {product.earnRate * qty} 
                    </span>
                    <span className="text-xs text-purple-300 font-bold">miles</span>
                </div>
                {/* NEW: Earning Rate Display */}
                <div className="mt-2 pt-2 border-t border-gray-800">
                    <p className="text-[10px] text-gray-500">
                        Rate: <span className="text-gray-300 font-medium">Rp {earningRate.toLocaleString()} / mile</span>
                    </p>
                </div>
            </div>
        </div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 bg-[#1a1a1a] text-gray-600 text-[10px] font-bold px-1 z-10 hidden md:block">OR</div>
      </div>

      {/* COL 3: MILES OPTION */}
      <div className="md:w-[35%] p-5 flex flex-col justify-center bg-gradient-to-r from-[#1a1a1a] to-[#151515]">
        <div className="text-center mb-3">
             <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-1">Pay with Miles</p>
             <div className="flex justify-center items-baseline gap-1">
                <p className="text-3xl font-bold text-emerald-400">{(product.redeemMiles * qty).toLocaleString()}</p>
                <span className="text-sm text-emerald-600 font-medium">miles</span>
             </div>
             <p className="text-[10px] text-gray-500">Total cost</p>
        </div>

        {/* Value Meter */}
        <div className="bg-[#111] rounded p-2 mb-4 border border-gray-800">
             <div className="flex justify-between text-[10px] mb-1">
                 <span className="text-gray-400">Redemption Value</span>
                 <span className="font-bold text-emerald-500">High Value</span>
             </div>
             <div className="w-full bg-gray-700 h-1 rounded-full overflow-hidden">
                 <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400" style={{ width: `${valueWidth}%` }}></div>
             </div>
        </div>

        {/* Add to Cart */}
        <div className="flex items-center gap-2 mt-auto">
            <div className="flex items-center bg-[#111] rounded-lg border border-gray-700 h-10">
                <button onClick={() => setQty(Math.max(1, qty-1))} className="px-3 hover:text-white text-gray-500 transition">-</button>
                <span className="px-1 text-sm font-bold w-6 text-center">{qty}</span>
                <button onClick={() => setQty(qty+1)} className="px-3 hover:text-white text-gray-500 transition">+</button>
            </div>
            <button 
                onClick={() => onAdd(qty)}
                className="flex-1 bg-white hover:bg-gray-200 text-black font-bold h-10 rounded-lg text-sm flex justify-center items-center gap-2 transition-colors"
            >
                <ShoppingCart size={14}/> Add
            </button>
        </div>
      </div>
    </div>
  );
}
"use client";
import React, { useState, useEffect } from 'react'; // Added useEffect
import { StoreProvider, useStore } from '@/context/StoreContext';
import ProductCard from '@/components/ProductCard';
import { 
  Plane, User as UserIcon, Search, ShoppingCart, 
  ArrowRightLeft, ExternalLink, Zap, Menu, X, CreditCard, Save, LogOut, Edit2 // Added Edit2 icon
} from 'lucide-react';
import { AFFILIATES } from '@/lib/data';

export default function DashboardPage() {
  return (
    <StoreProvider>
      <DashboardContent />
    </StoreProvider>
  );
}

function DashboardContent() {
  const { user, balance, inventory, cart, addToCart, connectPos, updateProfile, transferMiles, checkout } = useStore();
  
  const [activeTab, setActiveTab] = useState<'market' | 'mall' | 'transfer' | 'pos' | 'profile'>('market');
  const [searchTerm, setSearchTerm] = useState("");
  const [showCart, setShowCart] = useState(false);
  const [displayCount, setDisplayCount] = useState(20);

  const filteredProducts = inventory.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  // Transfer Forms
  const [transferAmount, setTransferAmount] = useState(1000);
  const [transferPartner, setTransferPartner] = useState("GarudaMiles");
  const [transferFFNumber, setTransferFFNumber] = useState(""); // State for FF Number

  // Sync local state with User Profile when user loads
  useEffect(() => {
    if (user.ffNumber) setTransferFFNumber(user.ffNumber);
  }, [user.ffNumber]);
  
  // POS Forms
  const [posInput, setPosInput] = useState("");

  return (
    <div className="min-h-screen bg-black text-gray-200 font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/90 border-b border-gray-800 px-4 md:px-8 py-4 flex justify-between items-center backdrop-blur-md">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('market')}>
           <div className="bg-emerald-600 p-2 rounded-lg shadow-[0_0_10px_rgba(5,150,105,0.3)] group-hover:shadow-[0_0_20px_rgba(5,150,105,0.6)] transition-all">
             <Plane className="text-white h-5 w-5"/>
           </div>
           <span className="font-bold text-xl text-white tracking-tight hidden md:block">GetU.Market</span>
        </div>

        {/* Center Nav */}
        <div className="hidden md:flex items-center gap-1 bg-[#151515] p-1 rounded-full border border-gray-800">
           <NavBtn label="Wholesale" active={activeTab==='market'} onClick={()=>setActiveTab('market')} />
           <NavBtn label="Affiliate Mall" active={activeTab==='mall'} onClick={()=>setActiveTab('mall')} />
           <NavBtn label="Transfer" active={activeTab==='transfer'} onClick={()=>setActiveTab('transfer')} />
           <NavBtn label="POS Connect" active={activeTab==='pos'} onClick={()=>setActiveTab('pos')} />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
           <button 
              onClick={() => setActiveTab('profile')} 
              className={`flex items-center gap-2 transition ${activeTab==='profile' ? "text-emerald-400" : "text-gray-400 hover:text-white"}`}
           >
               <UserIcon size={20} />
               <span className="text-xs font-bold hidden md:block">{user.name.split(' ')[0]}</span>
           </button>
           
           <div className="bg-[#1a1a1a] px-4 py-2 rounded-full border border-gray-800 flex items-center gap-2">
              <span className="font-bold text-emerald-400">{balance.toLocaleString()}</span> 
              <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">GET Miles</span>
           </div>

           <button onClick={() => setShowCart(true)} className="relative hover:text-white transition text-gray-400">
              <ShoppingCart size={22} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-black font-bold">
                  {cart.length}
                </span>
              )}
           </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        
        {/* --- MARKETPLACE --- */}
        {activeTab === 'market' && (
           <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
              <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-8 gap-4">
                 <div>
                    <h1 className="text-3xl font-bold text-white mb-1">Direct Partnerships</h1>
                    <p className="text-gray-500 text-sm">Best prices for F&B businesses. Official distributors.</p>
                 </div>
                 <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-3 text-gray-500 h-4 w-4" />
                    <input 
                       type="text" 
                       placeholder="Search 800+ SKUs (Milk, Coffee, Oil...)" 
                       className="w-full bg-[#151515] border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-emerald-500 text-white placeholder-gray-600 transition-colors"
                       onChange={(e) => setSearchTerm(e.target.value)}
                    />
                 </div>
              </div>

              <div className="space-y-4">
                 {filteredProducts.slice(0, displayCount).map(product => (
                    <ProductCard key={product.id} product={product} onAdd={(qty) => addToCart(product, qty)} />
                 ))}
              </div>

              {displayCount < filteredProducts.length && (
                 <div className="text-center mt-12">
                    <button 
                       onClick={() => setDisplayCount(prev => prev + 20)}
                       className="bg-[#1a1a1a] border border-gray-800 text-white px-8 py-3 rounded-full hover:bg-[#222] transition text-sm font-bold tracking-wide"
                    >
                       Load More Products
                    </button>
                 </div>
              )}
           </div>
        )}

        {/* --- AFFILIATE MALL --- */}
        {activeTab === 'mall' && (
            <div className="animate-in fade-in duration-500">
                 <div className="mb-8 border-b border-gray-800 pb-8">
                    <h1 className="text-3xl font-bold text-white mb-1">Affiliate Mall</h1>
                    <p className="text-gray-500 text-sm">Shop at marketplaces, earn GET Miles on top of platform points.</p>
                 </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {AFFILIATES.map(aff => (
                        <div key={aff.id} className="bg-[#151515] border border-gray-800 p-8 rounded-2xl hover:border-emerald-500/50 hover:bg-[#1a1a1a] transition group cursor-pointer relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-emerald-900/40 text-emerald-400 text-[9px] px-3 py-1.5 rounded-bl-xl font-bold uppercase tracking-wide border-l border-b border-emerald-900/20">
                                {aff.rate}
                            </div>
                            <div className="text-5xl mb-6 filter drop-shadow-lg">{aff.logo}</div>
                            <h3 className="text-xl font-bold text-white mb-1">{aff.name}</h3>
                            <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium mt-4 group-hover:translate-x-1 transition-transform">
                                Shop Now <ExternalLink size={14}/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* --- TRANSFER --- */}
        {activeTab === 'transfer' && (
            <div className="max-w-2xl mx-auto bg-[#151515] border border-gray-800 rounded-2xl p-8 md:p-12 animate-in fade-in zoom-in duration-300">
                <h2 className="text-2xl font-bold text-white mb-2">Transfer to Airline</h2>
                <p className="text-gray-500 mb-8 text-sm">Redemptions are final. Ensure your Member ID is correct.</p>
                
                <div className="space-y-6">
                    {/* Linked Account Box - Now Editable */}
                    <div className="bg-[#0a0a0a] p-6 rounded-xl border border-gray-800 flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Linked Account Name</p>
                            <p className="font-bold text-white text-lg">{user.name}</p>
                        </div>
                        <div className="md:text-right w-full md:w-auto">
                             <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Member ID / FFN</p>
                             <div className="relative">
                                <input 
                                    type="text" 
                                    value={transferFFNumber}
                                    onChange={(e) => setTransferFFNumber(e.target.value)}
                                    className="bg-[#1a1a1a] border border-gray-700 text-emerald-400 font-mono text-lg rounded-lg px-3 py-2 md:text-right w-full md:w-48 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                                    placeholder="Enter ID"
                                />
                                <Edit2 size={14} className="absolute right-3 top-3 text-gray-600 md:hidden" />
                             </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">Partner Program</label>
                            <select 
                                className="w-full bg-[#222] border border-gray-700 text-white rounded-lg p-3 focus:border-emerald-500 outline-none appearance-none"
                                value={transferPartner}
                                onChange={(e) => setTransferPartner(e.target.value)}
                            >
                                <option value="GarudaMiles">GarudaMiles (1:1)</option>
                                <option value="KrisFlyer">KrisFlyer (1.2 : 1)</option>
                                <option value="JAL">JAL Mileage Bank (1.5 : 1)</option>
                            </select>
                        </div>
                        <div>
                             <label className="block text-gray-400 text-xs font-bold mb-2 uppercase">GET Miles Amount</label>
                             <input 
                                type="number" 
                                className="w-full bg-[#222] border border-gray-700 text-white rounded-lg p-3 outline-none focus:border-emerald-500" 
                                value={transferAmount}
                                onChange={(e) => setTransferAmount(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className="p-4 bg-emerald-900/10 border border-emerald-900/30 rounded-lg text-center">
                        <p className="text-sm text-emerald-400">
                            You receive approx <span className="font-bold text-white text-lg">
                                {Math.floor(transferAmount / (transferPartner === 'GarudaMiles' ? 1 : transferPartner === 'KrisFlyer' ? 1.2 : 1.5)).toLocaleString()}
                            </span> miles in {transferPartner}.
                        </p>
                    </div>

                    <button 
                        onClick={() => {
                            // In a real app, verify transferFFNumber is not empty
                            if(!transferFFNumber) {
                                alert("Please enter a Frequent Flyer Number");
                                return;
                            }
                            transferMiles(transferPartner, transferAmount);
                        }}
                        className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg flex justify-center items-center gap-2 transition shadow-lg shadow-emerald-900/20"
                    >
                        <ArrowRightLeft size={20} /> Process Transfer
                    </button>
                </div>
            </div>
        )}

        {/* --- POS CONNECT --- */}
        {activeTab === 'pos' && (
            <div className="max-w-xl mx-auto text-center animate-in fade-in mt-10">
                {!user.posConnected ? (
                    <div className="bg-[#151515] border border-gray-800 p-12 rounded-3xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-500 to-orange-600"></div>
                        <div className="bg-gray-800 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl border border-gray-700">
                            <Zap className="h-10 w-10 text-yellow-400" fill="currentColor" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">Connect GetU.POS</h2>
                        <p className="text-gray-400 mb-8 text-sm">
                            Exclusive for GetU.POS hardware users.
                        </p>
                        
                        <div className="text-left mb-6">
                            <label className="text-xs font-bold text-gray-500 uppercase ml-1">Hardware ID</label>
                            <input 
                                type="text" 
                                placeholder="GETU-XXXX-XXXX" 
                                className="w-full bg-[#0a0a0a] border border-gray-700 text-white rounded-lg p-4 mt-1 font-mono uppercase tracking-widest focus:border-yellow-500 outline-none text-center"
                                value={posInput}
                                onChange={(e) => setPosInput(e.target.value)}
                            />
                            <p className="text-[10px] text-gray-600 mt-2 text-center">Check the label on the bottom of your terminal.</p>
                        </div>

                        <button 
                            onClick={() => {
                                const res = connectPos("GetU.POS", posInput);
                                if (!res.success) alert(res.msg);
                            }}
                            className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-500 hover:to-orange-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-900/20 transition-all"
                        >
                            Connect Terminal
                        </button>
                    </div>
                ) : (
                    <div className="bg-[#151515] border border-emerald-900/50 p-12 rounded-3xl">
                         <div className="text-emerald-500 mb-4 flex justify-center"><Zap size={48} fill="currentColor"/></div>
                         <h2 className="text-2xl font-bold text-white mb-2">Terminal Connected</h2>
                         <p className="text-gray-400 font-mono bg-black inline-block px-3 py-1 rounded text-sm mb-6">{user.posStoreId}</p>
                         <div className="grid grid-cols-2 gap-4 text-left">
                             <div className="bg-[#111] p-4 rounded-xl border border-gray-800">
                                <p className="text-gray-500 text-xs uppercase font-bold">Sync Status</p>
                                <p className="text-green-400 font-bold text-sm mt-1">● Online</p>
                             </div>
                             <div className="bg-[#111] p-4 rounded-xl border border-gray-800">
                                <p className="text-gray-500 text-xs uppercase font-bold">Bonus Rate</p>
                                <p className="text-yellow-400 font-bold text-sm mt-1">+20% Miles</p>
                             </div>
                         </div>
                    </div>
                )}
            </div>
        )}

        {/* --- PROFILE PAGE --- */}
        {activeTab === 'profile' && (
            <div className="max-w-3xl mx-auto bg-[#151515] border border-gray-800 rounded-2xl p-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-center mb-8 border-b border-gray-800 pb-6">
                    <h2 className="text-2xl font-bold text-white">User Profile</h2>
                    <button className="text-emerald-500 text-sm font-bold flex items-center gap-1 hover:text-emerald-400 bg-emerald-900/20 px-3 py-2 rounded-lg">
                        <Save size={16}/> Save Changes
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Personal Details</h3>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Full Name</label>
                            <input type="text" value={user.name} className="w-full bg-[#0a0a0a] border border-gray-800 rounded p-3 text-white focus:border-emerald-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Email Address</label>
                            <input type="text" value={user.email} className="w-full bg-[#0a0a0a] border border-gray-800 rounded p-3 text-white focus:border-emerald-500 outline-none" readOnly />
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Phone Number</label>
                            <input type="text" defaultValue={user.phone} className="w-full bg-[#0a0a0a] border border-gray-800 rounded p-3 text-white focus:border-emerald-500 outline-none" />
                        </div>
                    </div>

                    {/* Frequent Flyer Info */}
                    <div className="space-y-4">
                        <h3 className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Airline Loyalty</h3>
                         <div>
                            <label className="block text-gray-400 text-xs mb-1">Primary Program</label>
                            <select 
                                className="w-full bg-[#0a0a0a] border border-gray-800 rounded p-3 text-white focus:border-emerald-500 outline-none appearance-none"
                                defaultValue={user.ffProgram}
                                onChange={(e) => updateProfile({ ffProgram: e.target.value })}
                            >
                                <option>GarudaMiles</option>
                                <option>KrisFlyer</option>
                                <option>JAL Mileage Bank</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-gray-400 text-xs mb-1">Membership Number</label>
                            <input 
                                type="text" 
                                defaultValue={user.ffNumber} 
                                onChange={(e) => updateProfile({ ffNumber: e.target.value })}
                                className="w-full bg-[#0a0a0a] border border-gray-800 rounded p-3 text-white font-mono focus:border-emerald-500 outline-none" 
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-800">
                    <h3 className="text-xs font-bold text-gray-500 uppercase mb-4 tracking-widest">Account Stats</h3>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-[#0a0a0a] p-4 rounded-xl text-center border border-gray-800">
                            <p className="text-2xl font-bold text-white">12</p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold mt-1">Orders</p>
                        </div>
                        <div className="bg-[#0a0a0a] p-4 rounded-xl text-center border border-gray-800">
                            <p className="text-2xl font-bold text-emerald-400">142k</p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold mt-1">Lifetime</p>
                        </div>
                        <div className="bg-[#0a0a0a] p-4 rounded-xl text-center border border-gray-800">
                            <p className="text-2xl font-bold text-yellow-500">Gold</p>
                            <p className="text-[10px] text-gray-500 uppercase font-bold mt-1">Status</p>
                        </div>
                    </div>
                </div>
            </div>
        )}

      </main>

      {/* CART DRAWER */}
      {showCart && (
         <div className="fixed inset-0 z-[100] flex justify-end">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setShowCart(false)}></div>
            <div className="relative w-full max-w-md bg-[#111] h-full border-l border-gray-800 p-6 flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">Your Cart</h2>
                    <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-white"><X /></button>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                    {cart.map(item => (
                        <div key={item.id} className="bg-[#1a1a1a] p-4 rounded-xl flex gap-4 border border-gray-800">
                            <div className="text-3xl bg-[#222] w-16 h-16 flex items-center justify-center rounded-lg">{item.image}</div>
                            <div className="flex-1">
                                <h4 className="font-bold text-white text-sm">{item.name}</h4>
                                <p className="text-xs text-gray-500">{item.unit}</p>
                                <div className="mt-2 flex justify-between items-center">
                                    <span className="text-gray-400 text-xs">x{item.qty}</span>
                                    <span className="text-white font-bold text-sm">Rp {(item.price * item.qty).toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    {cart.length === 0 && (
                        <div className="text-center mt-20 opacity-50">
                            <ShoppingCart size={48} className="mx-auto mb-4"/>
                            <p>Cart is empty</p>
                        </div>
                    )}
                </div>

                <div className="mt-auto pt-6 border-t border-gray-800">
                    <div className="flex justify-between text-white font-bold text-lg mb-6">
                        <span>Total</span>
                        <span>Rp {cart.reduce((a,b) => a + (b.price*b.qty), 0).toLocaleString()}</span>
                    </div>
                    <button onClick={() => checkout(false)} className="w-full bg-white hover:bg-gray-200 text-black font-bold py-4 rounded-xl mb-3 flex justify-center items-center gap-2 transition">
                        <CreditCard size={18}/> Checkout (Earn Miles)
                    </button>
                    <button onClick={() => checkout(true)} className="w-full bg-[#1a1a1a] hover:bg-[#222] border border-emerald-900 text-emerald-400 font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition">
                        <Zap size={18} fill="currentColor"/> Pay with Miles
                    </button>
                </div>
            </div>
         </div>
      )}

    </div>
  );
}

function NavBtn({ label, active, onClick }: any) {
    return (
        <button 
            onClick={onClick} 
            className={`px-4 py-1.5 rounded-full transition-all text-sm ${active ? "bg-white text-black font-bold" : "text-gray-400 hover:text-white hover:bg-[#222]"}`}
        >
            {label}
        </button>
    );
}
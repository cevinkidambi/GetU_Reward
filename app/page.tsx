"use client";
import React from 'react';
import Link from 'next/link';
import { Plane, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const { user } = useAuth();
  const router = useRouter();

  if (user) {
    router.push('/dashboard');
    return null; 
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">GET Miles</span>
            </div>
            <div className="hidden md:flex gap-8 items-center text-sm font-medium text-gray-600">
              <a href="#how" className="hover:text-emerald-600">How it Works</a>
              <a href="#partners" className="hover:text-emerald-600">Partners</a>
            </div>
            <div className="flex gap-4">
              <Link href="/login" className="px-5 py-2 text-sm font-semibold text-gray-700 hover:text-black">Log in</Link>
              <Link href="/login" className="px-5 py-2 text-sm font-semibold bg-black text-white rounded-full hover:bg-gray-800 transition-all">Sign up</Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-wider text-emerald-600 uppercase bg-emerald-50 rounded-full">
              POS Integration Available
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Travel the World <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">for Free.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              The first B2B procurement platform in Indonesia that turns your F&B inventory spend into business class flights. 
            </p>
            <div className="flex gap-4">
              <Link href="/login" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-emerald-600 rounded-full hover:bg-emerald-700 transition-all shadow-lg hover:shadow-emerald-200">
                Start Earning Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gray-100 rounded-3xl p-6 rotate-3 hover:rotate-0 transition-transform duration-500 border border-gray-200 shadow-2xl">
              <div className="bg-emerald-600 h-48 rounded-xl mb-4 w-full flex items-center justify-center text-white text-4xl font-bold">
                 Business Class
              </div>
              <div className="flex justify-between items-center">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">Redemption</p>
                    <p className="font-bold text-xl">Jakarta ✈️ Tokyo</p>
                </div>
                <div className="bg-emerald-100 text-emerald-700 font-bold px-3 py-1 rounded text-sm">
                    Free with GET Miles
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* COMPARISON SECTION */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold">Value Comparison</h2>
                <p>For Rp 100 Juta Monthly Spend</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
                <div className="flex items-center gap-4">
                    <div className="w-24 font-bold text-right">Cashback</div>
                    <div className="flex-1 bg-gray-100 h-8 rounded-full overflow-hidden">
                        <div className="bg-gray-400 h-full w-[10%]"></div>
                    </div>
                    <div className="w-24 text-sm">Rp 1 Jt</div>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-24 font-bold text-right text-emerald-600">GET Miles</div>
                    <div className="flex-1 bg-emerald-100 h-10 rounded-full overflow-hidden">
                        <div className="bg-emerald-600 h-full w-[80%] flex items-center px-3 text-white text-xs font-bold">Business Class Ticket</div>
                    </div>
                    <div className="w-24 text-sm font-bold text-emerald-700">Rp 8 Jt+</div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
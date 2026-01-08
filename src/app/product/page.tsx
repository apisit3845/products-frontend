'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Product } from '../../types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const API_URL = 'http://localhost:3000/products';

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setProducts(data);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('คุณต้องการลบสินค้านี้ใช่หรือไม่?')) return;
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    if (res.ok) fetchProducts();
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-purple-600 p-6 md:p-8 dark:bg-gradient-to-br dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100 flex items-center gap-3 mb-2">
            📦 Product Management
          </h1>
          <p className="text-slate-200 text-lg">
            จัดการ เพิ่ม แก้ไข และลบสินค้าในระบบของคุณ
          </p>
        </div>

        {/* Search and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
          <input
            type="text"
            placeholder="🔍 ค้นหาสินค้า..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-6 py-3 rounded-xl border-2 border-white/30 
              bg-white/20 backdrop-blur text-slate-100 placeholder-slate-300
              focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent
              transition duration-200"
          />

          <Link href="/product/create" className="w-full sm:w-auto">
            <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 
              text-white px-8 py-3 rounded-xl shadow-lg font-semibold
              hover:shadow-xl hover:scale-105 transition duration-200
              active:scale-95">
              เพิ่มสินค้า
            </button>
          </Link>
        </div>
      </div>

      {/* Products Grid/List */}
      <div className="max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="bg-white/80 backdrop-blur rounded-2xl shadow-xl p-12 text-center">
            <p className="text-slate-400 text-xl">
            ไม่พบข้อมูลสินค้า
            </p>
            <p className="text-slate-300 mt-2">
              ลองค้นหาคำอื่น หรือ{' '}
              <Link href="/product/create" className="font-semibold text-blue-600 hover:text-blue-700">
                เพิ่มสินค้าใหม่
              </Link>
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white/90 backdrop-blur rounded-2xl shadow-lg 
                  hover:shadow-2xl transition duration-300 overflow-hidden
                  hover:scale-105 transform border border-white/20"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-blue-500 to-indigo-600 
                  p-4 text-white">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <p className="text-sm opacity-80">ID #{p.id}</p>
                      <h3 className="text-xl font-bold line-clamp-2">
                        {p.name}
                      </h3>
                    </div>
                    <span className="px-3 py-1 rounded-lg 
                      bg-white/30 text-white text-sm font-semibold">
                      สินค้า
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Price */}
                  <div className="mb-4">
                    <p className="text-slate-500 text-sm mb-1">ราคา</p>
                    <p className="text-3xl font-bold text-emerald-600">
                      {p.price.toLocaleString()} 
                      <span className="text-lg text-slate-600"> บาท</span>
                    </p>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <p className="text-slate-500 text-sm mb-2">รายละเอียด</p>
                    <p className="text-slate-700 line-clamp-3 leading-relaxed">
                      {p.description || 'ไม่มีรายละเอียด'}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <Link
                      href={`/product/${p.id}`}
                      className="flex-1 text-center px-4 py-2 rounded-lg 
                        bg-blue-100 text-blue-700 font-semibold
                        hover:bg-blue-200 transition duration-200
                        active:scale-95"
                    >
                       แก้ไข
                    </Link>

                    <button
                      onClick={() => handleDelete(p.id)}
                      className="flex-1 text-center px-4 py-2 rounded-lg 
                        bg-red-100 text-red-700 font-semibold
                        hover:bg-red-200 transition duration-200
                        active:scale-95"
                    >
                       ลบ
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Product Count */}
        {filteredProducts.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-slate-200 text-sm">
              แสดง <span className="font-bold">{filteredProducts.length}</span> รายการจากทั้งหมด <span className="font-bold">{products.length}</span> สินค้า
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

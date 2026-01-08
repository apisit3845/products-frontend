'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateProduct() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    try {
      const res = await fetch('http://localhost:3000/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
        }),
      });

      if (res.ok) {
        router.push('/product');
      } else {
        const errorData = await res.json();
        if (Array.isArray(errorData.message)) {
          setErrorMessage(errorData.message.join(', '));
        } else {
          setErrorMessage(errorData.message || 'เกิดข้อผิดพลาดในการบันทึก');
        }
      }
    } catch {
      setErrorMessage('ไม่สามารถเชื่อมต่อกับ Server ได้');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-purple-600 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-800">
             เพิ่มสินค้าใหม่
          </h1>
          <p className="text-slate-500 mt-1">
            กรอกข้อมูลสินค้าให้ครบถ้วน
          </p>
        </div>

        {/* Error */}
        {errorMessage && (
          <div className="mb-6 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-700">
            <strong>เกิดข้อผิดพลาด:</strong> {errorMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              ชื่อสินค้า
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder=""
              className="w-full rounded-lg border border-slate-300 px-4 py-2
                focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              ราคา (บาท)
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder=""
              className="w-full rounded-lg border border-slate-300 px-4 py-2
                focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              รายละเอียดสินค้า
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="รายละเอียดเพิ่มเติมของสินค้า"
              rows={4}
              className="w-full rounded-lg border border-slate-300 px-4 py-2
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4">
            <Link
              href="/product"
              className="text-red-600 hover:text-slate-700 transition"
            >
              ยกเลิก
            </Link>

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-600
                text-white px-6 py-2 rounded-full shadow-lg
                hover:scale-105 transition"
            >
               บันทึกสินค้า
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

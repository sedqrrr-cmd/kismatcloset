'use client';

import Link from 'next/link';
import { ArrowRight, ShoppingBag, Truck, Lock } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Welcome to KISMAT CLOSET
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Discover Premium Fashion & Lifestyle Products
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Shop Now
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <ShoppingBag size={48} className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Wide Selection
              </h3>
              <p className="text-gray-600">
                Browse through thousands of premium fashion items for men, women,
                and kids.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <Truck size={48} className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Fast Shipping
              </h3>
              <p className="text-gray-600">
                Get your orders delivered quickly and safely to your doorstep.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="flex justify-center mb-4">
                <Lock size={48} className="text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">
                Secure Payment
              </h3>
              <p className="text-gray-600">
                Shop with confidence using our secure payment system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Start Shopping Today
          </h2>
          <p className="text-xl mb-8">
            Find your favorite items from our curated collection
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100"
          >
            Explore Products
          </Link>
        </div>
      </section>
    </div>
  );
}
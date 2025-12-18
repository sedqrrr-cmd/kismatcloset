'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { data: session } = useSession();
  const { getCartItemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-800">KISMAT CLOSET</h1>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <Link href="/products" className="text-gray-600 hover:text-gray-900">
              Shop
            </Link>
            <Link href="/cart" className="relative text-gray-600 hover:text-gray-900">
              <ShoppingCart size={24} />
              {getCartItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {getCartItemCount()}
                </span>
              )}
            </Link>

            {session ? (
              <>
                {session.user.role === 'admin' && (
                  <Link href="/admin" className="text-gray-600 hover:text-gray-900">
                    Admin
                  </Link>
                )}
                <Link href="/orders" className="text-gray-600 hover:text-gray-900">
                  Orders
                </Link>
                <button
                  onClick={() => signOut({ redirect: '/' })}
                  className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-gray-600">
              Home
            </Link>
            <Link href="/products" className="block py-2 text-gray-600">
              Shop
            </Link>
            <Link href="/cart" className="block py-2 text-gray-600">
              Cart ({getCartItemCount()})
            </Link>
            {session ? (
              <>
                {session.user.role === 'admin' && (
                  <Link href="/admin" className="block py-2 text-gray-600">
                    Admin
                  </Link>
                )}
                <Link href="/orders" className="block py-2 text-gray-600">
                  Orders
                </Link>
                <button
                  onClick={() => signOut({ redirect: '/' })}
                  className="w-full text-left py-2 text-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="block py-2 text-blue-500">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

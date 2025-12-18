'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next-auth/react';

export default function AdminSetup() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const makeMeAdmin = async () => {
    if (!session?.user?.email) {
      setMessage('Please login first');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: session.user.email,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('✅ Successfully made you an admin! Redirecting to admin panel...');
        setTimeout(() => {
          router.push('/admin');
        }, 2000);
      } else {
        setMessage(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setMessage('❌ Error making you admin. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-center mb-6">Admin Setup</h1>
          <p className="text-gray-600 mb-6 text-center">
            Please login first to become an admin.
          </p>
          <div className="text-center">
            <a
              href="/login"
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              Login with Google
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6">Admin Setup</h1>

        <div className="mb-6">
          <p className="text-gray-600 mb-4">
            Welcome, <strong>{session.user.name}</strong>!
          </p>
          <p className="text-gray-600 mb-4">
            Click the button below to make yourself an admin and access the admin panel.
          </p>
        </div>

        <div className="text-center mb-6">
          <button
            onClick={makeMeAdmin}
            disabled={loading}
            className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 disabled:bg-gray-400 w-full"
          >
            {loading ? 'Setting up admin access...' : 'Make Me Admin'}
          </button>
        </div>

        {message && (
          <div className={`p-4 rounded ${message.includes('✅') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {message}
          </div>
        )}

        <div className="mt-6 text-center">
          <a href="/" className="text-blue-500 hover:underline">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
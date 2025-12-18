'use client';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleSignIn = async () => {
    try {
      const result = await signIn('google', {
        redirect: false,
        callbackUrl: '/',
      });

      if (result?.ok) {
        router.push('/');
      } else if (result?.error) {
        console.error('Sign in error:', result.error);
      }
    } catch (error) {
      console.error('Sign in failed:', error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to KISMAT CLOSET
          </h2>
          <p className="mt-2 text-center text-gray-600">
            Sign in with your Google account to continue shopping
          </p>
        </div>

        <button
          onClick={handleGoogleSignIn}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 transition duration-200"
        >
          Sign in with Google
        </button>

        <p className="text-center text-sm text-gray-600">
          New to KISMAT CLOSET? Will be able to create an account after signing in.
        </p>
      </div>
    </div>
  );
}

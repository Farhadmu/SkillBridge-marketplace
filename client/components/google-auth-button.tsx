'use client';

import { GoogleLogin, CredentialResponse } from '@react-oauth/google';
import { useAuth } from '@/context/AuthContext';

const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

export default function GoogleAuthButton({ onError }: { onError: (message: string) => void }) {
  const { loginWithGoogle } = useAuth();

  if (!googleClientId) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-center text-xs text-slate-500">
        Google sign-in isn&rsquo;t configured yet. Add <code className="rounded bg-slate-200 px-1">NEXT_PUBLIC_GOOGLE_CLIENT_ID</code> to enable it.
      </div>
    );
  }

  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      onError('Google did not return a credential. Please try again.');
      return;
    }
    try {
      await loginWithGoogle(credentialResponse.credential);
    } catch (err: any) {
      onError(err?.response?.data?.message || 'Google sign-in failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center">
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={() => onError('Google sign-in failed. Please try again.')}
        shape="pill"
        width="320"
      />
    </div>
  );
}

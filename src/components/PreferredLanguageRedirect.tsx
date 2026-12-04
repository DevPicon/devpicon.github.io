'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PreferredLanguageRedirect() {
  const router = useRouter();
  useEffect(() => {
    router.replace(navigator.language.toLowerCase().startsWith('es') ? '/es/' : '/en/');
  }, [router]);
  return null;
}

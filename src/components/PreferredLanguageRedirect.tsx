'use client';

import { locales } from '@/locales';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function PreferredLanguageRedirect() {
  const router = useRouter();
  useEffect(() => {
    const preferred = navigator.languages.map(tag => tag.toLowerCase().split('-')[0])
      .find(code => locales.some(locale => locale === code));
    router.replace('/' + (preferred ?? 'en') + '/');
  }, [router]);
  return null;
}

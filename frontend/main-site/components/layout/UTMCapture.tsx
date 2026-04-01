'use client';

import { useEffect } from 'react';
import { persistUTM } from '@/lib/analytics';

export default function UTMCapture() {
  useEffect(() => {
    persistUTM();
  }, []);

  return null;
}

'use client';

import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="font-bold text-2xl hover:opacity-90">
          🎓 College Discovery
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="hover:opacity-90">Colleges</Link>
          <Link href="/compare" className="hover:opacity-90">Compare</Link>
          <Link href="/predictor" className="hover:opacity-90">Predictor</Link>
        </div>
      </div>
    </nav>
  );
}

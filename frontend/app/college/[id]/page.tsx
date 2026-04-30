'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { collegeAPI } from '@/lib/api';

export default function CollegeDetail() {
  const params = useParams();
  const collegeId = params.id as string;
  const [college, setCollege] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (collegeId) {
      fetchCollege();
    }
  }, [collegeId]);

  const fetchCollege = async () => {
    try {
      const response = await collegeAPI.getCollege(collegeId);
      setCollege(response.data);
    } catch (error) {
      console.error('Error fetching college:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-600">Loading...</p>
        </div>
      </>
    );
  }

  if (!college) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-600">College not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <Link href="/" className="text-blue-600 hover:underline mb-4 inline-block">
              ← Back to Colleges
            </Link>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{college.name}</h1>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="text-gray-600">📍 Location:</span>
                <span className="font-semibold">{college.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-600">⭐ Rating:</span>
                <span className="font-semibold text-yellow-600">{college.rating}/10</span>
              </div>
            </div>
          </div>

          {/* Key Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm uppercase mb-2">Annual Fees</h3>
              <p className="text-3xl font-bold text-blue-600">₹ {(college.fees / 100000).toFixed(1)}L</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-gray-600 text-sm uppercase mb-2">Placement Rate</h3>
              <p className="text-3xl font-bold text-green-600">{college.placement_rate}%</p>
            </div>
          </div>

          {/* Overview */}
          {college.overview && (
            <div className="bg-white rounded-lg shadow-md p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Overview</h2>
              <p className="text-gray-700 leading-relaxed">{college.overview}</p>
            </div>
          )}

          {/* Courses */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">📚 Courses Offered</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {college.courses && college.courses.map((course: string, idx: number) => (
                <div key={idx} className="bg-blue-50 p-3 rounded">
                  <p className="text-gray-800 font-semibold">{course}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Placements Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🏆 Placements</h2>
            <div className="space-y-3">
              <p className="text-gray-700"><strong>Placement Rate:</strong> {college.placement_rate}%</p>
              <p className="text-gray-700"><strong>Average Package:</strong> ₹ 8-12 LPA (Mock Data)</p>
              <p className="text-gray-700"><strong>Top Recruiters:</strong> Google, Microsoft, Amazon, Goldman Sachs, JPMorgan (Mock Data)</p>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">⭐ Reviews (Mock Data)</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-yellow-400 pl-4">
                <p className="font-semibold text-gray-800">Great Campus & Faculty</p>
                <p className="text-gray-600 text-sm">★★★★★ - Arun K.</p>
                <p className="text-gray-700 mt-2">Amazing learning experience with state-of-the-art facilities.</p>
              </div>
              <div className="border-l-4 border-yellow-400 pl-4">
                <p className="font-semibold text-gray-800">Excellent Placements</p>
                <p className="text-gray-600 text-sm">★★★★☆ - Priya S.</p>
                <p className="text-gray-700 mt-2">Top companies visit regularly. Very supportive faculty.</p>
              </div>
            </div>
          </div>

          {/* Compare Button */}
          <Link href="/compare" className="w-full bg-blue-600 text-white py-3 rounded-lg text-center font-semibold hover:bg-blue-700 transition inline-block">
            Compare with Other Colleges
          </Link>
        </div>
      </div>
    </>
  );
}

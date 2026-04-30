'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CollegeCard from '@/components/CollegeCard';
import { collegeAPI, comparisonAPI } from '@/lib/api';

export default function Compare() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [comparisonData, setComparisonData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    fetchColleges();
  }, []);

  const fetchColleges = async () => {
    try {
      const response = await collegeAPI.getColleges({ limit: 50 });
      setColleges(response.data.colleges);
    } catch (error) {
      console.error('Error fetching colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id: number) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((cid) => cid !== id);
      } else {
        if (prev.length < 3) {
          return [...prev, id];
        }
        return prev;
      }
    });
  };

  const handleCompare = async () => {
    if (selectedIds.length < 2) {
      alert('Please select at least 2 colleges');
      return;
    }

    try {
      const response = await comparisonAPI.getComparison(selectedIds);
      setComparisonData(response.data.colleges);
      setShowComparison(true);
    } catch (error) {
      console.error('Error fetching comparison:', error);
      alert('Failed to compare colleges');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">⚖️ Compare Colleges</h1>
            <p className="text-xl opacity-90">Select 2-3 colleges to compare side-by-side</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Selection Instructions */}
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8 rounded">
            <p className="text-blue-800">
              <strong>Selected:</strong> {selectedIds.length}/3 colleges • 
              <span className="ml-4">{selectedIds.length >= 2 ? '✓ Ready to compare' : '⚠ Select at least 2 colleges'}</span>
            </p>
          </div>

          {/* College Selection Grid */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600">Loading colleges...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {colleges.map((college) => (
                  <div key={college.id} onClick={() => toggleSelect(college.id)}>
                    <CollegeCard
                      college={college}
                      onSelect={toggleSelect}
                      isSelected={selectedIds.includes(college.id)}
                    />
                  </div>
                ))}
              </div>

              {/* Compare Button */}
              <div className="sticky bottom-0 bg-white p-4 rounded-lg shadow-lg mb-8">
                <button
                  onClick={handleCompare}
                  disabled={selectedIds.length < 2}
                  className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition ${
                    selectedIds.length >= 2
                      ? 'bg-blue-600 hover:bg-blue-700 cursor-pointer'
                      : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  Compare {selectedIds.length > 0 ? `(${selectedIds.length})` : ''} Colleges
                </button>
              </div>
            </>
          )}

          {/* Comparison Table */}
          {showComparison && comparisonData.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">📊 Comparison Results</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-300">
                      <th className="text-left py-3 px-4 text-gray-700 font-bold">Criteria</th>
                      {comparisonData.map((college) => (
                        <th key={college.id} className="text-center py-3 px-4 text-gray-700 font-bold max-w-xs">
                          <div className="truncate">{college.name}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="py-3 px-4 font-semibold text-gray-700">Rating</td>
                      {comparisonData.map((college) => (
                        <td key={college.id} className="text-center py-3 px-4">
                          <span className="bg-yellow-100 px-3 py-1 rounded-full font-bold text-yellow-800">
                            {college.rating}/10
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4 font-semibold text-gray-700">Annual Fees</td>
                      {comparisonData.map((college) => (
                        <td key={college.id} className="text-center py-3 px-4 font-semibold text-blue-600">
                          ₹ {(college.fees / 100000).toFixed(1)}L
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-50">
                      <td className="py-3 px-4 font-semibold text-gray-700">Placement Rate</td>
                      {comparisonData.map((college) => (
                        <td key={college.id} className="text-center py-3 px-4 font-semibold text-green-600">
                          {college.placement_rate}%
                        </td>
                      ))}
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-3 px-4 font-semibold text-gray-700">Location</td>
                      {comparisonData.map((college) => (
                        <td key={college.id} className="text-center py-3 px-4">
                          {college.location}
                        </td>
                      ))}
                    </tr>
                    <tr className="bg-gray-50">
                      <td className="py-3 px-4 font-semibold text-gray-700">Courses</td>
                      {comparisonData.map((college) => (
                        <td key={college.id} className="text-center py-3 px-4 text-sm">
                          <div className="flex flex-wrap gap-1 justify-center">
                            {college.courses && college.courses.slice(0, 2).map((course: string, idx: number) => (
                              <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">
                                {course.split(' ')[0]}
                              </span>
                            ))}
                            {college.courses && college.courses.length > 2 && (
                              <span className="text-gray-600 text-xs">+{college.courses.length - 2} more</span>
                            )}
                          </div>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              <button
                onClick={() => setShowComparison(false)}
                className="mt-8 px-6 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 transition font-semibold"
              >
                Back to Selection
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

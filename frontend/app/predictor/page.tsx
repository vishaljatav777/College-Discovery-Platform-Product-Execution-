'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import { predictorAPI } from '@/lib/api';

export default function Predictor() {
  const [exam, setExam] = useState('JEE');
  const [rank, setRank] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rank || parseInt(rank) <= 0) {
      alert('Please enter a valid rank');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await predictorAPI.predictColleges(exam, parseInt(rank));
      setResults(response.data.suggested_colleges);
      setMessage(response.data.message);
    } catch (error) {
      console.error('Error predicting colleges:', error);
      alert('Failed to predict colleges');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">🧠 College Predictor</h1>
            <p className="text-xl opacity-90">Get college suggestions based on your exam rank</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-6 py-12">
          {/* Input Form */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <form onSubmit={handlePredict} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Entrance Exam</label>
                <select
                  value={exam}
                  onChange={(e) => setExam(e.target.value)}
                  className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="JEE">JEE Main</option>
                  <option value="BITSAT">BITSAT</option>
                  <option value="COMEDK">COMEDK</option>
                </select>
                <p className="text-gray-600 text-xs mt-2">Select the entrance exam you appeared for</p>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Your Rank</label>
                <input
                  type="number"
                  placeholder="Enter your rank (e.g., 1500)"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  className="w-full border rounded px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <p className="text-gray-600 text-xs mt-2">Enter your percentile rank from the entrance exam</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition ${
                  loading
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-purple-600 hover:bg-purple-700'
                }`}
              >
                {loading ? 'Analyzing...' : 'Get College Suggestions'}
              </button>
            </form>
          </div>

          {/* Results */}
          {message && (
            <div className="mb-8">
              <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded">
                <p className="text-purple-800 font-semibold">{message}</p>
              </div>
            </div>
          )}

          {results.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">📋 Suggested Colleges</h2>
              {results.map((college, idx) => (
                <div key={college.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-sm font-semibold text-purple-600 mb-1">Suggestion #{idx + 1}</div>
                      <h3 className="text-2xl font-bold text-gray-800">{college.name}</h3>
                      <p className="text-gray-600">{college.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="inline-block bg-yellow-100 px-3 py-1 rounded-full">
                        <p className="font-bold text-lg text-yellow-800">⭐ {college.rating}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-gray-600 text-xs uppercase">Annual Fees</p>
                      <p className="font-bold text-gray-800">₹ {(college.fees / 100000).toFixed(1)}L</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded">
                      <p className="text-gray-600 text-xs uppercase">Placement Rate</p>
                      <p className="font-bold text-gray-800">{college.placement_rate}%</p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-600 text-sm font-semibold mb-2">Courses:</p>
                    <div className="flex flex-wrap gap-2">
                      {college.courses.map((course: string, cIdx: number) => (
                        <span key={cIdx} className="bg-purple-100 text-purple-700 px-3 py-1 rounded text-sm">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={`/college/${college.id}`}
                    className="inline-block bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition font-semibold text-sm"
                  >
                    View Details →
                  </a>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              </div>
              <p className="text-gray-600 mt-4">Analyzing colleges for you...</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

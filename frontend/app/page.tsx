'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import CollegeCard from '@/components/CollegeCard';
import { collegeAPI } from '@/lib/api';

export default function Home() {
  const [colleges, setColleges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [maxFees, setMaxFees] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 0 });
  const [locations, setLocations] = useState<string[]>([]);

  useEffect(() => {
    fetchFilters();
  }, []);

  useEffect(() => {
    fetchColleges();
  }, [search, location, maxFees, page]);

  const fetchFilters = async () => {
    try {
      const response = await collegeAPI.getFilters();
      setLocations(response.data.locations);
    } catch (error) {
      console.error('Error fetching filters:', error);
    }
  };

  const fetchColleges = async () => {
    setLoading(true);
    try {
      const response = await collegeAPI.getColleges({
        search: search || undefined,
        location: location || undefined,
        fees_max: maxFees || undefined,
        page,
        limit: 10,
      });
      setColleges(response.data.colleges);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching colleges:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl font-bold mb-4">Find Your Perfect College</h1>
            <p className="text-xl opacity-90">Search, compare, and discover colleges that match your goals</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Search & Filters */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-12">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <input
                type="text"
                placeholder="Search colleges..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setPage(1);
                }}
                className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Max Fees (₹)"
                value={maxFees}
                onChange={(e) => {
                  setMaxFees(e.target.value);
                  setPage(1);
                }}
                className="border rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded px-6 py-2 hover:bg-blue-700 transition font-semibold"
              >
                Search
              </button>
            </form>
          </div>

          {/* Colleges Grid */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Loading colleges...</p>
            </div>
          ) : colleges.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No colleges found. Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {colleges.map((college) => (
                  <Link key={college.id} href={`/college/${college.id}`}>
                    <div className="cursor-pointer">
                      <CollegeCard college={college} />
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-gray-700">
                  Page {page} of {pagination.pages}
                </span>
                <button
                  onClick={() => setPage(Math.min(pagination.pages, page + 1))}
                  disabled={page === pagination.pages}
                  className="px-4 py-2 border rounded disabled:opacity-50 hover:bg-gray-100"
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

'use client';

import React, { useState } from 'react';

interface CollegeCardProps {
  college: {
    id: number;
    name: string;
    location: string;
    fees: number;
    rating: number;
    placement_rate: number;
  };
  onSelect?: (id: number) => void;
  isSelected?: boolean;
}

export default function CollegeCard({ college, onSelect, isSelected }: CollegeCardProps) {
  return (
    <div className={`border rounded-lg p-6 shadow-md hover:shadow-lg transition ${isSelected ? 'ring-2 ring-blue-500' : ''}`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800 mb-1">{college.name}</h3>
          <p className="text-gray-600 text-sm">{college.location}</p>
        </div>
        <div className="text-right">
          <div className="inline-block bg-yellow-100 px-3 py-1 rounded-full">
            <p className="font-bold text-lg text-yellow-800">⭐ {college.rating}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-blue-50 p-3 rounded">
          <p className="text-gray-600 text-xs uppercase">Fees</p>
          <p className="font-bold text-gray-800">₹ {(college.fees / 100000).toFixed(1)}L</p>
        </div>
        <div className="bg-green-50 p-3 rounded">
          <p className="text-gray-600 text-xs uppercase">Placement Rate</p>
          <p className="font-bold text-gray-800">{college.placement_rate}%</p>
        </div>
      </div>

      {onSelect && (
        <button
          onClick={() => onSelect(college.id)}
          className={`w-full py-2 px-4 rounded transition font-semibold ${
            isSelected
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          }`}
        >
          {isSelected ? '✓ Selected' : 'Select'}
        </button>
      )}
    </div>
  );
}

import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// College APIs
export const collegeAPI = {
  getColleges: (params?: any) => api.get('/colleges', { params }),
  getCollege: (id: string) => api.get(`/colleges/${id}`),
  getFilters: () => api.get('/colleges/filters'),
};

// Comparison APIs
export const comparisonAPI = {
  createComparison: (collegeIds: number[]) => api.post('/comparisons', { collegeIds }),
  getComparison: (ids: number[]) => api.get('/comparisons', { params: { ids: ids.join(',') } }),
};

// Predictor APIs
export const predictorAPI = {
  predictColleges: (exam: string, rank: number) => 
    api.post('/predictor/predict', { exam, rank }),
};

export default api;

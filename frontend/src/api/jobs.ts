import type { Job } from '../types';

const API_BASE = '/api';

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`API Error ${response.status}: ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export const jobsApi = {
  getAll: (): Promise<Job[]> => fetchJson<Job[]>('/jobs'),
  getById: (id: string): Promise<Job> => fetchJson<Job>(`/jobs/${id}`),
};

import { useCallback, useEffect, useState } from 'react';
import {
  certificationsApi,
  educationApi,
  experienceApi,
  portfolioApi,
  projectsApi,
  skillsApi,
} from '../services/api';

export function usePortfolio() {
  const [data, setData] = useState({
    portfolio: null,
    projects: [],
    skills: [],
    education: [],
    certifications: [],
    experiences: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [portfolio, projects, skills, education, certifications, experiences] =
        await Promise.all([
          portfolioApi.get(),
          projectsApi.getAll(),
          skillsApi.getAll(),
          educationApi.getAll(),
          certificationsApi.getAll(),
          experienceApi.getAll(),
        ]);

      setData({
        portfolio,
        projects: projects || [],
        skills: skills || [],
        education: education || [],
        certifications: certifications || [],
        experiences: experiences || [],
      });
    } catch (err) {
      setError(err.message || 'Failed to load portfolio data from server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  return { ...data, loading, error, refetch: fetchAll };
}

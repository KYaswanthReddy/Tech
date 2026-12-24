import { useCallback, useEffect, useState } from 'react';
import {
  createOpportunity,
  deleteOpportunity,
  fetchOpportunities,
  fetchStats,
  updateOpportunity,
  voteHelpful,
} from '../services/opportunitiesApi';
import { DEFAULT_FILTERS } from '../utils/constants';

export function useOpportunities(pushToast) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [opportunities, setOpportunities] = useState([]);
  const [allOpportunities, setAllOpportunities] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshStats = useCallback(async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch {
      // keep UI responsive if stats fetch fails
    }
  }, []);

  const refreshAll = useCallback(async () => {
    try {
      const items = await fetchOpportunities({ hideExpired: false });
      setAllOpportunities(items);
    } catch {
      // ignore background list failure
    }
  }, []);

  useEffect(() => {
    refreshStats();
    refreshAll();
  }, [refreshStats, refreshAll]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = window.setTimeout(() => {
      fetchOpportunities(filters)
        .then((items) => {
          if (active) setOpportunities(items);
        })
        .catch((err) => {
          if (active) pushToast(err.message || 'Unable to load roles', 'error');
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 120);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [filters, pushToast]);

  const updateFilter = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const addOpportunity = useCallback(
    async (payload) => {
      const created = await createOpportunity(payload);
      setOpportunities((prev) => [created, ...prev]);
      setAllOpportunities((prev) => [created, ...prev]);
      refreshStats();
      pushToast('Opportunity published to NextRole!');
      return created;
    },
    [pushToast, refreshStats]
  );

  const editOpportunity = useCallback(
    async (id, payload) => {
      const updated = await updateOpportunity(id, payload);
      setOpportunities((prev) => prev.map((item) => (item.id === id ? updated : item)));
      setAllOpportunities((prev) => prev.map((item) => (item.id === id ? updated : item)));
      refreshStats();
      pushToast('Opportunity updated.');
      return updated;
    },
    [pushToast, refreshStats]
  );

  const removeOpportunity = useCallback(
    async (id) => {
      await deleteOpportunity(id);
      setOpportunities((prev) => prev.filter((item) => item.id !== id));
      setAllOpportunities((prev) => prev.filter((item) => item.id !== id));
      refreshStats();
      pushToast('Opportunity removed.', 'info');
    },
    [pushToast, refreshStats]
  );

  const upvoteOpportunity = useCallback(
    async (id) => {
      try {
        const updated = await voteHelpful(id);
        setOpportunities((prev) => prev.map((item) => (item.id === id ? updated : item)));
        setAllOpportunities((prev) => prev.map((item) => (item.id === id ? updated : item)));
        pushToast('Marked helpful!', 'info');
        return updated;
      } catch (err) {
        pushToast(err.message || 'Could not record vote', 'error');
        return null;
      }
    },
    [pushToast]
  );

  return {
    filters,
    updateFilter,
    resetFilters,
    opportunities,
    allOpportunities,
    stats,
    loading,
    refreshStats,
    addOpportunity,
    editOpportunity,
    removeOpportunity,
    upvoteOpportunity,
  };
}

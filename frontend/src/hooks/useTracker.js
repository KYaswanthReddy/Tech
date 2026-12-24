import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchTracks, removeTrack, saveTrack } from '../services/trackerApi';

export function useTracker(pushToast, onStatsChanged) {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    fetchTracks()
      .then(setTracks)
      .catch(() => {});
  }, []);

  const trackMap = useMemo(() => {
    const map = {};
    tracks.forEach((entry) => {
      map[entry.opportunityId] = entry;
    });
    return map;
  }, [tracks]);

  const setOpportunityTrack = useCallback(
    async (opportunityId, stage = 'Saved', notes) => {
      try {
        const payload = { stage };
        if (notes !== undefined) payload.notes = notes;
        const saved = await saveTrack(opportunityId, payload);
        setTracks((prev) => {
          const exists = prev.some((item) => item.opportunityId === opportunityId);
          if (!exists) return [saved, ...prev];
          return prev.map((item) =>
            item.opportunityId === opportunityId ? saved : item
          );
        });
        onStatsChanged?.();
        pushToast(`Saved to "${stage}"`);
        return saved;
      } catch (err) {
        pushToast(err.message || 'Could not update tracker', 'error');
        return null;
      }
    },
    [onStatsChanged, pushToast]
  );

  const deleteOpportunityTrack = useCallback(
    async (opportunityId) => {
      try {
        await removeTrack(opportunityId);
        setTracks((prev) => prev.filter((item) => item.opportunityId !== opportunityId));
        onStatsChanged?.();
        pushToast('Removed from tracker.', 'info');
      } catch (err) {
        pushToast(err.message || 'Could not remove from tracker', 'error');
      }
    },
    [onStatsChanged, pushToast]
  );

  const toggleSave = useCallback(
    async (opportunityId) => {
      if (trackMap[opportunityId]) {
        await deleteOpportunityTrack(opportunityId);
      } else {
        await setOpportunityTrack(opportunityId, 'Saved');
      }
    },
    [deleteOpportunityTrack, setOpportunityTrack, trackMap]
  );

  const dropLocalTrack = useCallback((opportunityId) => {
    setTracks((prev) => prev.filter((item) => item.opportunityId !== opportunityId));
  }, []);

  return {
    tracks,
    trackMap,
    setOpportunityTrack,
    deleteOpportunityTrack,
    toggleSave,
    dropLocalTrack,
  };
}
